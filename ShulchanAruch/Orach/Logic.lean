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

def Rule.exampleValues (r : Rule) := r.tests.map (·.witness.1)

def Rule.checked (r : Rule) : Bool :=
  let values := r.exampleValues
  decide (r.conclusion? values = some r.effect) &&
  !r.tests.isEmpty && !r.effect.isEmpty &&
  r.tests.zipIdx.all fun (t, i) =>
    r.assess (values.set i t.witness.2) == .excluded &&
    r.assess (values.set i .missing) == .pending

theorem Rule.checked_concludes (r : Rule) (h : r.checked = true) :
    r.conclusion? r.exampleValues = some r.effect := by
  simp only [Rule.checked, Bool.and_eq_true, decide_eq_true_eq] at h
  exact h.1.1.1

/-- One consecutive run per seif. A second reading may share an address. -/
def checkSiman (s : Nat) (rs : List Rule) : Bool :=
  let n := (Counts.oc[s-1]?).getD 0
  s != 0 && n != 0 &&
    ((List.range n).all fun j => rs.any (·.seif == j+1)) &&
    (rs.all fun r => r.siman == s && r.seif != 0 && decide (r.seif ≤ n) && r.checked) &&
    (rs.zip (rs.drop 1)).all (fun (a, b) => decide (a.seif ≤ b.seif))

/-- Batches compose by supplying a checked tail to each generated proof. -/
def CheckedFrom (s : Nat) : List (List Rule) → Prop
  | [] => True
  | rs :: rest => checkSiman s rs = true ∧ CheckedFrom (s+1) rest

theorem checked_at (s i : Nat) (bs : List (List Rule)) (h : CheckedFrom s bs)
    (hi : i < bs.length) : checkSiman (s+i) bs[i] = true := by
  induction i generalizing s bs with
  | zero =>
    cases bs with
    | nil => simp at hi
    | cons rs rest => exact (show checkSiman s rs = true ∧ CheckedFrom (s+1) rest from h).1
  | succ i ih =>
    cases bs with
    | nil => simp at hi
    | cons rs rest =>
      rw [CheckedFrom] at h
      have hi' : i < rest.length := Nat.lt_of_succ_lt_succ hi
      simpa [Nat.add_assoc, Nat.add_comm, Nat.add_left_comm] using ih (s+1) rest h.2 hi'

theorem seif_covered (s i : Nat) (rs : List Rule) (h : checkSiman s rs = true)
    (hi : i < (Counts.oc[s-1]?).getD 0) :
    ∃ r ∈ rs, r.seif = i+1 ∧ r.siman = s ∧ r.conclusion? r.exampleValues = some r.effect := by
  simp only [checkSiman, Bool.and_eq_true, List.all_eq_true, List.any_eq_true,
    beq_iff_eq] at h
  obtain ⟨r, hr, hk⟩ := h.1.1.2 i (List.mem_range.mpr hi)
  have valid := h.1.2 r hr
  exact ⟨r, hr, hk, valid.1.1.1, r.checked_concludes valid.2⟩

end ShulchanAruch.Orach
