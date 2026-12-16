import ShulchanAruch.Orach.Semantics

/-! Readings of clauses in their local textual context. A matching reported
    opinion is still a reported opinion. No vote or default precedence. -/
namespace ShulchanAruch.Orach.Detail

inductive Layer where | body | gloss
  deriving Repr, BEq, DecidableEq

inductive Role where
  | rule | opinion | custom | exception | preference | decision | doubt | classification
  | definition | reason | reference | illustration
  deriving Repr, BEq, DecidableEq

def Role.operational : Role → Bool
  | .reason | .reference | .illustration | .definition => false
  | _ => true

abbrev Facts := List (String × Value)

/-- Each group requires at least one match, or (for an exclusion)
    evidence against *every* alternative. Absent evidence stays unknown. -/
inductive Group where
  | anyOf (alternatives : List Test)
  | noneOf (alternatives : List Test)
  deriving Repr

def Group.tests : Group → List Test
  | .anyOf ts | .noneOf ts => ts

def Group.positive : Group → Bool
  | .anyOf _ => true
  | .noneOf _ => false

def answers (ts : List Test) (fs : Facts) : List (Option Bool) :=
  ts.map fun t => t.eval ((fs.lookup t.label).getD .missing)

def Group.eval (g : Group) (fs : Facts) : Option Bool :=
  let a := answers g.tests fs
  if some true ∈ a then some g.positive
  else if none ∈ a then none
  else some (!g.positive)

def Group.Holds (g : Group) (fs : Facts) : Prop :=
  if g.positive then ∃ t ∈ g.tests, t.Holds ((fs.lookup t.label).getD .missing)
  else ∀ t ∈ g.tests, t.eval ((fs.lookup t.label).getD .missing) = some false

theorem Group.eval_iff (g : Group) (fs : Facts) : g.eval fs = some true ↔ g.Holds fs := by
  have allFalse (xs : List (Option Bool)) :
      (some true ∉ xs ∧ none ∉ xs) ↔ ∀ x ∈ xs, x = some false := by
    constructor
    · rintro ⟨ht, hn⟩ x hx
      cases x with
      | none => contradiction
      | some v => cases v <;> simp_all
    · intro h
      exact ⟨(fun hx => by cases h _ hx), (fun hx => by cases h _ hx)⟩
  cases g with
  | anyOf ts =>
    simp [Group.eval, Group.positive, Group.tests, Group.Holds, answers, Test.eval_iff]
  | noneOf ts =>
    rw [Group.eval, Group.Holds]
    simp only [Group.tests, Group.positive, Bool.false_eq_true, ↓reduceIte, Bool.not_false]
    rw [show (∀ t ∈ ts, t.eval ((fs.lookup t.label).getD .missing) = some false) ↔
        ∀ x ∈ answers ts fs, x = some false from by simp [answers], ← allFalse]
    split <;> simp_all

/-- One-based inclusive word interval in the normalized seif. More than one
    implication may cite the same interval. Context includes the entire seif. -/
structure Clause where
  first : Nat
  last : Nat
  layer : Layer
  role : Role
  guards : List Group
  outcome : String
  deriving Repr

def Clause.applies (c : Clause) (fs : Facts) : Prop :=
  ∀ g ∈ c.guards, g.Holds fs

def Clause.assess (c : Clause) (fs : Facts) : Status :=
  if !c.role.operational then .needsReading
  else combine (c.guards.map (·.eval fs))

/-- A local match always retains provenance and role. In particular this
    function never promotes one side of a dispute to a final decision. -/
def select (cs : List Clause) (layer : Option Layer) (fs : Facts) : List Clause :=
  cs.filter fun c => decide ((layer = none ∨ layer = some c.layer) ∧ c.assess fs = .supported)

theorem Clause.match_iff (c : Clause) (fs : Facts) :
    c.assess fs = .supported ↔ c.role.operational = true ∧ c.applies fs := by
  rw [Clause.assess]
  cases he : c.role.operational with
  | false => simp
  | true =>
    simp only [Bool.not_true, Bool.false_eq_true, ↓reduceIte, true_and, applies, combine]
    constructor
    · intro h g hg
      rw [← Group.eval_iff]
      have mem : g.eval fs ∈ c.guards.map (·.eval fs) := List.mem_map_of_mem hg
      split at h
      · contradiction
      split at h
      · contradiction
      cases hq : g.eval fs with
      | none => simp_all
      | some b => cases b <;> simp_all
    · intro h
      have ok : ∀ x ∈ c.guards.map (·.eval fs), x = some true := by
        simpa [Group.eval_iff] using h
      split
      · next h => cases ok _ h
      split
      · next h => cases ok _ h
      rfl

theorem mem_select (cs : List Clause) (layer : Option Layer) (fs : Facts) (c : Clause) :
    c ∈ select cs layer fs ↔ c ∈ cs ∧ (layer = none ∨ layer = some c.layer) ∧
      c.role.operational = true ∧ c.applies fs := by
  simp only [select, List.mem_filter, decide_eq_true_eq, Clause.match_iff]

/-- Restrict a query to implications activated by explicit inputs. -/
def triggered (cs : List Clause) (layer : Option Layer) (fs : Facts) : List Clause :=
  (select cs layer fs).filter (fun c => !c.guards.isEmpty)

theorem no_trigger_without_facts (cs : List Clause) (layer : Option Layer)
    (h : ∀ c ∈ cs, ∀ g ∈ c.guards, g.tests ≠ []) :
    triggered cs layer [] = [] := by
  apply List.eq_nil_iff_forall_not_mem.mpr
  intro c hc
  obtain ⟨hm, hg⟩ := List.mem_filter.mp hc
  obtain ⟨hm, _, _, ha⟩ := (mem_select ..).mp hm
  cases eg : c.guards with
  | nil => simp [eg] at hg
  | cons g rest =>
    have mem : g ∈ c.guards := by simp [eg]
    have ok := (Group.eval_iff g []).mpr (ha g mem)
    have ne := h c hm g mem
    cases et : g.tests with
    | nil => contradiction
    | cons t ts =>
      have absent : ∀ u : Test, u.eval .missing = none := by
        intro u
        cases u <;> rfl
      simp [Group.eval, answers, et, absent] at ok

def Clause.quote (c : Clause) (text : String) : String :=
  String.intercalate " " (((text.splitOn " ").take c.last).drop (c.first-1))

end ShulchanAruch.Orach.Detail
