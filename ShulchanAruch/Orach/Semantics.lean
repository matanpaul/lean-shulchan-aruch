import ShulchanAruch.Orach.Logic

/-! A propositional specification for every reading, including tentative parses.
    All string labels are local to the passage. Comparisons use natural numbers. -/
namespace ShulchanAruch.Orach

def Test.Holds : Test → Value → Prop
  | .fact _, .yes => True
  | .number _ .lt n, .amount x => x < n
  | .number _ .le n, .amount x => x ≤ n
  | .number _ .eq n, .amount x => x = n
  | .number _ .ge n, .amount x => n ≤ x
  | _, _ => False

theorem Test.eval_iff (t : Test) (v : Value) : t.eval v = some true ↔ t.Holds v := by
  cases t with
  | fact => cases v <;> simp [Test.eval, Test.Holds]
  | number _ op => cases op <;> cases v <;> simp [Test.eval, Test.Holds, Op.eval]

def HoldsAll : List Test → List Value → Prop
  | [], [] => True
  | t :: ts, v :: vs => t.Holds v ∧ HoldsAll ts vs
  | _, _ => False

theorem holdsAll_iff (ts : List Test) (vs : List Value) :
    HoldsAll ts vs ↔ ts.length = vs.length ∧
      ∀ x ∈ ts.zipWith Test.eval vs, x = some true := by
  induction ts generalizing vs with
  | nil => cases vs <;> simp [HoldsAll]
  | cons t ts ih =>
    cases vs with
    | nil => simp [HoldsAll]
    | cons v vs => simp [HoldsAll, ih, Test.eval_iff, and_left_comm]

def Rule.Applies (r : Rule) (xs : List Value) : Prop :=
  r.kind ≠ .reading ∧ r.tests ≠ [] ∧ HoldsAll r.tests xs

/-- Soundness and completeness of the matcher relative to the encoded conditions.
    It cannot certify that the predicates capture the author's intent. -/
theorem assess_iff (r : Rule) (xs : List Value) :
    r.assess xs = .supported ↔ r.Applies xs := by
  rw [Rule.Applies, holdsAll_iff]
  constructor
  · intro h
    obtain ⟨hlen, hk, hne, hpass⟩ := all_answered r xs h
    exact ⟨hk, hne, hlen, hpass⟩
  · rintro ⟨hk, hne, hlen, hpass⟩
    have hf : some false ∉ r.tests.zipWith Test.eval xs := fun h => by
      have := hpass _ h
      contradiction
    have hn : none ∉ r.tests.zipWith Test.eval xs := fun h => by
      have := hpass _ h
      contradiction
    simp [Rule.assess, combine, hk, hne, hlen, hf, hn]

theorem conclusion_iff_holds (r : Rule) (xs : List Value) (effect : String) :
    r.conclusion? xs = some effect ↔
      r.kind = .selected ∧ r.Applies xs ∧ r.effect = effect := by
  rw [conclusion_iff, assess_iff]

end ShulchanAruch.Orach
