import ShulchanAruch.Index

/-! Each effect belongs to one reading of one passage. A failed test
    rules out that inference only. It never establishes its opposite. -/

namespace ShulchanAruch.Orach

inductive Op where | lt | le | eq | ge
  deriving Repr, DecidableEq

def Op.eval : Op → Nat → Nat → Bool
  | .lt, x, n => decide (x < n)
  | .le, x, n => decide (x ≤ n)
  | .eq, x, n => decide (x = n)
  | .ge, x, n => decide (x ≥ n)

inductive Test where
  | fact (label : String)
  | number (label : String) (op : Op) (threshold : Nat)
  deriving Repr

inductive Value where | yes | no | amount (n : Nat) | missing
  deriving Repr, DecidableEq

def Test.eval : Test → Value → Option Bool
  | .fact _, .yes => some true
  | .fact _, .no => some false
  | .number _ op n, .amount x => some (op.eval x n)
  | _, _ => none

inductive Kind where
  | selected        -- authored from the text, pending domain review
  | conditional     -- machine-proposed boundary in the original wording
  | directive       -- machine-proposed action and its normative marker
  | reading         -- no sound automatic decomposition
  deriving Repr, DecidableEq, BEq

structure Rule where
  siman : Nat
  seif : Nat
  kind : Kind
  tests : List Test
  effect : String
  deriving Repr

inductive Status where | supported | excluded | pending | needsReading
  deriving DecidableEq, Repr, BEq

def combine (answers : List (Option Bool)) : Status :=
  if some false ∈ answers then .excluded
  else if none ∈ answers then .pending
  else .supported

def Rule.assess (r : Rule) (values : List Value) : Status :=
  if decide (r.kind = .reading) || r.tests.isEmpty then .needsReading
  else if r.tests.length != values.length then .pending
  else combine (r.tests.zipWith Test.eval values)

/-- A match on a machine-proposed split is only useful for testing the split. -/
def Rule.conclusion? (r : Rule) (xs : List Value) : Option String :=
  if r.kind = .selected ∧ r.assess xs = .supported then some r.effect else none

theorem conclusion_iff (r : Rule) (xs : List Value) (result : String) :
    r.conclusion? xs = some result ↔
      r.kind = .selected ∧ r.assess xs = .supported ∧ r.effect = result := by
  simp [Rule.conclusion?, and_assoc]

theorem draft_no_conclusion (r : Rule) (h : r.kind ≠ .selected) (xs : List Value) :
    r.conclusion? xs = none := by simp [Rule.conclusion?, h]

def Test.label : Test → String
  | .fact name | .number name .. => name

/-- Bind the same fact once across the alternatives in a seif. A missing label
    stays unknown. The caller supplies facts compatible with a single reading. -/
def infer (rs : List Rule) (k : Nat) (facts : List (String × Value)) : List String :=
  rs.filterMap fun r =>
    if r.seif != k then none
    else r.conclusion? (r.tests.map fun t => (facts.lookup t.label).getD .missing)

/-- Numeric inputs cannot substitute for facts, and missing inputs never pass. -/
theorem all_answered (r : Rule) (xs : List Value)
    (h : r.assess xs = .supported) :
    r.tests.length = xs.length ∧ r.kind ≠ .reading ∧ r.tests ≠ [] ∧
    ∀ x ∈ r.tests.zipWith Test.eval xs, x = some true := by
  simp [Rule.assess, combine] at h
  split at h <;> simp_all
  split at h <;> simp_all
  split at h <;> simp_all
  intro x hx
  cases x with
  | none => contradiction
  | some b => cases b <;> simp_all

/-- Boundary inputs for regression checks, not claims about real events. -/
def Test.witness : Test → Value × Value
  | .fact _ => (.yes, .no)
  | .number _ .lt n => (.amount (n-1), .amount n)
  | .number _ .ge n => (.amount n, .amount (n-1))
  | .number _ .le n | .number _ .eq n => (.amount n, .amount (n+1))

def Rule.checked (r : Rule) : Bool :=
  if r.kind == .reading then r.tests.isEmpty && r.effect.isEmpty &&
      r.assess [] == .needsReading
  else
    let values := r.tests.map (·.witness.1)
    !r.tests.isEmpty && !r.effect.isEmpty &&
    r.assess values == .supported && ((r.conclusion? values).isSome == (r.kind == .selected)) &&
    r.tests.zipIdx.all fun (t, i) =>
      r.assess (values.set i t.witness.2) == .excluded &&
      r.assess (values.set i .missing) == .pending

/-- One consecutive run per seif. A second reading may share an address. -/
def checkSiman (s : Nat) (rs : List Rule) : Bool :=
  let n := (Counts.oc[s-1]?).getD 0
  let (last, ok) := rs.foldl (fun (prev, valid) r =>
    (r.seif, valid && r.siman == s && r.seif != 0 && r.kind != .reading &&
     (r.seif == prev || r.seif == prev+1) && r.checked)) (0, true)
  s != 0 && last == n && ok && rs.any (·.kind == .selected)

end ShulchanAruch.Orach
