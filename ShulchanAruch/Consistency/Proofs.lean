import ShulchanAruch.Consistency.Scan

/-! Semantic guarantees for the scan queries. The adapter determines which
    rows share a vocabulary, question and reading. These proofs concern the
    solver on those inputs and leave the editorial choices explicit. -/
namespace ShulchanAruch.Consistency

open ShulchanAruch.Orach ShulchanAruch.Orach.Detail

theorem coactive_sound (a b : Entry) (xs : Exclusions) (fs : Facts)
    (hc : comparable a b) (ha : a.clause.role.operational = true)
    (hb : b.clause.role.operational = true) (h : coactive a b xs = some fs) :
    Overlap a b xs fs := by
  obtain ⟨both, valid⟩ := solve_sound _ _ _ h
  obtain ⟨left, right⟩ := List.forall_mem_append.mp both
  exact ⟨hc, valid, ⟨ha, left⟩, hb, right⟩

theorem coactive_none_iff (a b : Entry) (xs : Exclusions)
    (hc : comparable a b) (ha : a.clause.role.operational = true)
    (hb : b.clause.role.operational = true) :
    coactive a b xs = none ↔ ¬ ∃ fs, Overlap a b xs fs := by
  rw [coactive, solve_none_iff]
  simp only [Overlap, Matches, Clause.applies, hc, ha, hb, true_and, List.forall_mem_append,
    and_comm]

/-- Once two rows match, their comparison depends only on the tags. A
    single common witness suffices for either type of finding. -/
private theorem common_witness_iff (a b : Entry) (xs : Exclusions) (p : Facts → Bool)
    (tags : Prop) (spec : ∀ fs, p fs = true ↔ Overlap a b xs fs ∧ tags) :
    (coactive a b xs).any p = true ↔ ∃ fs, Overlap a b xs fs ∧ tags := by
  rw [Option.any_eq_true]
  constructor
  · rintro ⟨fs, _, hit⟩
    exact ⟨fs, (spec fs).mp hit⟩
  · rintro ⟨fs, ov, ht⟩
    have hc := ov.1
    have ha := ov.2.2.1.1
    have hb := ov.2.2.2.1
    cases h : coactive a b xs with
    | none => exact False.elim ((coactive_none_iff a b xs hc ha hb).mp h ⟨fs, ov⟩)
    | some vs =>
      exact ⟨vs, rfl, (spec vs).mpr ⟨coactive_sound a b xs vs hc ha hb h, ht⟩⟩

theorem conflict_exists_iff (a b : Entry) (xs : Exclusions) :
    (coactive a b xs).any (conflict a b xs) = true ↔ ∃ fs, Conflict a b xs fs :=
  common_witness_iff a b xs _ (a.issue = b.issue ∧ a.result ≠ b.result ∧ a.reading = b.reading)
    (conflict_iff a b xs)

theorem divergence_exists_iff (a b : Entry) (xs : Exclusions) :
    (coactive a b xs).any (divergence a b xs) = true ↔ ∃ fs, Divergence a b xs fs :=
  common_witness_iff a b xs _ (a.issue = b.issue ∧ a.result ≠ b.result ∧ a.reading ≠ b.reading)
    (divergence_iff a b xs)

/-- An unanswered case requires a definite counterexample to a guard
    in every arm. Merely lacking a value is insufficient. -/
def Gap (q : Question) (arms : List Entry) (xs : Exclusions) (fs : Facts) : Prop :=
  Valid xs fs ∧ (∀ g ∈ q.domain, g.Holds fs) ∧
    ∀ arm ∈ arms, ∃ g ∈ arm.clause.guards, g.eval fs = some false

private theorem gap_conditions (q : Question) (arms : List Entry)
    (xs : Exclusions) (fs : Facts) :
    ((∀ g ∈ q.domain, g.Holds fs) ∧ Valid (xs ++ arms.map (·.clause.guards)) fs) ↔
    Gap q arms xs fs := by
  simp only [Gap, Valid, List.forall_mem_append, List.forall_mem_map, refutes_iff,
    and_assoc, and_left_comm, and_comm]

theorem gap_sound (q : Question) (arms : List Entry) (xs : Exclusions) (fs : Facts)
    (h : solve q.domain (xs ++ arms.map (·.clause.guards)) = some fs) :
    Gap q arms xs fs :=
  (gap_conditions q arms xs fs).mp (solve_sound _ _ _ h)

/-- Coverage is measured within the stated domain and over the supplied
    arms. The scan checks for an empty arm list or infeasible domain separately. -/
theorem gap_iff (q : Question) (arms : List Entry) (xs : Exclusions) :
    (solve q.domain (xs ++ arms.map (·.clause.guards))).isSome = true ↔
    ∃ fs, Gap q arms xs fs := by
  rw [Option.isSome_iff_ne_none]
  constructor
  · intro h
    cases hs : solve q.domain (xs ++ arms.map (·.clause.guards)) with
    | none => exact False.elim (h hs)
    | some fs => exact ⟨fs, gap_sound q arms xs fs hs⟩
  · rintro ⟨fs, hg⟩
    obtain ⟨domain, admissible⟩ := (gap_conditions q arms xs fs).mpr hg
    exact solve_complete _ _ fs domain admissible

end ShulchanAruch.Consistency
