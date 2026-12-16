import ShulchanAruch.Orach.Logic

/-! Finite representatives for natural-number comparisons.
    Every interval induced by the tests has a least natural number. -/
namespace ShulchanAruch.Consistency

open ShulchanAruch.Orach

/-- Include the first possible value, each comparison point, and its successor.
    Equality can change truth value both at the point and immediately after it. -/
def cuts (ts : List Test) : List Nat :=
  0 :: ts.flatMap fun t => match t with
    | .number _ _ n => [n, n+1]
    | _ => []

private theorem floor_exists (ns : List Nat) (x : Nat) :
    ∃ y ∈ 0 :: ns, y ≤ x ∧ ∀ n ∈ ns, n ≤ x → n ≤ y := by
  induction ns with
  | nil => exact ⟨0, by simp, Nat.zero_le x, by simp⟩
  | cons m ns ih =>
    obtain ⟨y, hy, hyx, hmax⟩ := ih
    by_cases h : y < m ∧ m ≤ x
    · refine ⟨m, by simp, h.2, ?_⟩
      intro n hn hnx
      rcases List.mem_cons.mp hn with rfl | hmem
      · exact Nat.le_refl _
      · exact Nat.le_trans (hmax n hmem hnx) (Nat.le_of_lt h.1)
    · refine ⟨y, by simp only [List.mem_cons] at hy ⊢; exact hy.imp_right Or.inr, hyx, ?_⟩
      intro n hn hnx
      rcases List.mem_cons.mp hn with rfl | hmem
      · omega
      · exact hmax n hmem hnx

/-- One representative simultaneously preserves the answers of every test,
    even with mixed strict, inclusive and equality comparisons. -/
theorem cuts_complete (ts : List Test) (x : Nat) :
    ∃ y ∈ cuts ts, ∀ t ∈ ts, t.eval (.amount x) = t.eval (.amount y) := by
  unfold cuts
  obtain ⟨y, hy, hyx, hmax⟩ := floor_exists
    (ts.flatMap fun t => match t with
      | .number _ _ n => [n, n+1]
      | _ => []) x
  refine ⟨y, hy, ?_⟩
  intro t ht
  cases t with
  | fact _ => rfl
  | number label op n =>
    have lower := hmax n (List.mem_flatMap.mpr ⟨_, ht, by simp⟩)
    have upper := hmax (n+1) (List.mem_flatMap.mpr ⟨_, ht, by simp⟩)
    cases op <;> simp [Test.eval, Op.eval] <;> omega

end ShulchanAruch.Consistency
