import ShulchanAruch.Orach.Semantics
import ShulchanAruch.Orach.Book

namespace ShulchanAruch.Orach

/-- Every one-based address in the OC edition has an explicit, satisfiable
    implication in the compiled lookup. The witness is a synthetic assignment,
    not a claim that the described situation occurred. -/
theorem every_seif_has_rule (s k : Nat) (valid : resolves .oc s k = true) :
    ∃ r ∈ atAddress s k, r.siman = s ∧ r.seif = k ∧ r.kind = .selected ∧
      ∃ values, r.Applies values ∧ r.conclusion? values = some r.effect := by
  cases s with
  | zero => simp [resolves] at valid
  | succ i =>
    cases k with
    | zero => simp [resolves] at valid
    | succ j =>
      have hj : j < (Counts.oc[i]?).getD 0 := of_decide_eq_true valid
      have hi : i < Counts.oc.length := by
        apply Nat.lt_of_not_ge
        intro h
        rw [List.getElem?_eq_none h] at hj
        exact Nat.not_lt_zero j hj
      have ib : i < book.length := by rw [book_length]; exact hi
      have hc := checked_at 1 i book book_checked ib
      rw [Nat.add_comm 1 i] at hc
      obtain ⟨r, mem, hk, hs, hresult⟩ := seif_covered (i+1) j book[i] hc hj
      obtain ⟨kind, holds, _⟩ := (conclusion_iff_holds r _ _).mp hresult
      refine ⟨r, ?_, hs, hk, kind, r.exampleValues, holds, hresult⟩
      simp [atAddress, List.getElem?_eq_getElem ib, mem, hk]

end ShulchanAruch.Orach
