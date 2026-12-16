import ShulchanAruch.Orach.Detail

/-! Consistency of annotated readings under supplied facts.

    The source adapter binds a one-based row to its original clause. A book
    may supply any stable code and use its own inventory. Tags are explicit
    editorial input. Each issue denotes one single-valued question. Readings
    identify positions independently of the typographical layer or role.
    Check one seif at a time, with its own vocabulary and exclusions. -/
namespace ShulchanAruch.Consistency

open ShulchanAruch.Orach ShulchanAruch.Orach.Detail

structure Entry where
  book : String
  siman : Nat
  seif : Nat
  row : Nat
  reading : String
  issue : String
  result : String
  clause : Clause
  deriving Repr

/-- Each inner list is a forbidden conjunction of condition groups. -/
abbrev Exclusions := List (List Group)

def opposite : Group → Group
  | .anyOf ts => .noneOf ts
  | .noneOf ts => .anyOf ts

/-- Positive evidence for the opposite is stronger than a missing match. -/
theorem refutes_iff (g : Group) (fs : Facts) :
    g.eval fs = some false ↔ (opposite g).Holds fs := by
  rw [← Group.eval_iff]
  cases g <;> simp [opposite, Group.eval, Group.positive, Group.tests] <;>
    split <;> simp_all

/-- A witness must explicitly disprove at least one group per forbidden
    combination. Duplicate labels would make lookup order-dependent. -/
def valid (xs : Exclusions) (fs : Facts) : Bool :=
  decide (fs.map Prod.fst).Nodup &&
    xs.all fun gs => gs.any fun g => decide (g.eval fs = some false)

def Valid (xs : Exclusions) (fs : Facts) : Prop :=
  (fs.map Prod.fst).Nodup ∧ ∀ gs ∈ xs, ∃ g ∈ gs, (opposite g).Holds fs

theorem valid_iff (xs : Exclusions) (fs : Facts) :
    valid xs fs = true ↔ Valid xs fs := by
  simp [valid, Valid, refutes_iff]

theorem no_forbidden_witness (xs : Exclusions) (fs : Facts) (ok : valid xs fs = true)
    {gs : List Group} (hx : gs ∈ xs) : ¬ ∀ g ∈ gs, g.Holds fs := by
  intro h
  obtain ⟨g, hg, refuted⟩ := ((valid_iff ..).mp ok).2 gs hx
  have yes := (Group.eval_iff ..).mpr (h g hg)
  have no := (refutes_iff ..).mpr refuted
  rw [yes] at no
  contradiction

def comparable (a b : Entry) : Prop :=
  a.book = b.book ∧ a.siman = b.siman ∧ a.seif = b.seif ∧ a.row ≠ b.row

instance (a b : Entry) : Decidable (comparable a b) := by
  unfold comparable
  infer_instance

def Matches (a : Entry) (fs : Facts) : Prop :=
  a.clause.role.operational = true ∧ a.clause.applies fs

def Overlap (a b : Entry) (xs : Exclusions) (fs : Facts) : Prop :=
  comparable a b ∧ Valid xs fs ∧ Matches a fs ∧ Matches b fs

def overlap (a b : Entry) (xs : Exclusions) (fs : Facts) : Bool :=
  decide (comparable a b) && valid xs fs &&
    decide (a.clause.assess fs = .supported) && decide (b.clause.assess fs = .supported)

theorem overlap_iff (a b : Entry) (xs : Exclusions) (fs : Facts) :
    overlap a b xs fs = true ↔ Overlap a b xs fs := by
  simp [overlap, Overlap, Matches, valid_iff, Clause.match_iff, and_assoc]

def Conflict (a b : Entry) (xs : Exclusions) (fs : Facts) : Prop :=
  Overlap a b xs fs ∧ a.issue = b.issue ∧ a.result ≠ b.result ∧ a.reading = b.reading

def Divergence (a b : Entry) (xs : Exclusions) (fs : Facts) : Prop :=
  Overlap a b xs fs ∧ a.issue = b.issue ∧ a.result ≠ b.result ∧ a.reading ≠ b.reading

def conflict (a b : Entry) (xs : Exclusions) (fs : Facts) : Bool :=
  decide (a.issue = b.issue ∧ a.result ≠ b.result ∧ a.reading = b.reading) &&
    overlap a b xs fs

def divergence (a b : Entry) (xs : Exclusions) (fs : Facts) : Bool :=
  decide (a.issue = b.issue ∧ a.result ≠ b.result ∧ a.reading ≠ b.reading) &&
    overlap a b xs fs

theorem conflict_iff (a b : Entry) (xs : Exclusions) (fs : Facts) :
    conflict a b xs fs = true ↔ Conflict a b xs fs := by
  simp only [conflict, Bool.and_eq_true, decide_eq_true_eq, overlap_iff, Conflict, and_comm]

theorem divergence_iff (a b : Entry) (xs : Exclusions) (fs : Facts) :
    divergence a b xs fs = true ↔ Divergence a b xs fs := by
  simp only [divergence, Bool.and_eq_true, decide_eq_true_eq, overlap_iff, Divergence, and_comm]

theorem distinct_findings (a b : Entry) (xs : Exclusions) (fs : Facts)
    (h : conflict a b xs fs = true) : divergence a b xs fs = false := by
  have same := ((conflict_iff ..).mp h).2.2.2
  simp [divergence, same]

/-- An exhaustive check over an explicitly supplied finite domain. Run on one
    issue in one seif to avoid comparing unrelated rows of a volume. -/
def consistentOn (rows : List Entry) (xs : Exclusions) (domain : List Facts) : Bool :=
  domain.all fun fs => rows.all fun a => rows.all fun b => !conflict a b xs fs

theorem consistentOn_iff (rows : List Entry) (xs : Exclusions) (domain : List Facts) :
    consistentOn rows xs domain = true ↔
      ∀ fs ∈ domain, ∀ a ∈ rows, ∀ b ∈ rows, ¬ Conflict a b xs fs := by
  simp [consistentOn, ← conflict_iff]

end ShulchanAruch.Consistency
