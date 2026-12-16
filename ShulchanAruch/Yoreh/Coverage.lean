import ShulchanAruch.Yoreh.Details
import ShulchanAruch.Library

namespace ShulchanAruch.Yoreh.Detail
open Orach Orach.Detail

set_option maxRecDepth 16000
set_option maxHeartbeats 8000000

/-- Try the first alternative of each affirmative group and disprove
    all alternatives of each negative group. We check the actual result
    of lookup, including any repeated labels. -/
private def sample (c : Clause) : Facts :=
  c.guards.flatMap fun g =>
    if g.positive then (g.tests.take 1).map fun t => (t.label, t.witness.1)
    else g.tests.map fun t => (t.label, t.witness.2)

private def hasMatch (cs : List Clause) : Bool :=
  cs.any fun c => decide (c.assess (sample c) = .supported)

theorem indexed : volume.map List.length = Counts.yd := by decide +kernel

/-- 321.23 directs the reader to siman 315 without giving its own ruling. -/
theorem reference_only : (atSeif 321 23).map Clause.role = [.reference] := by decide +kernel

private theorem checked : volume.zipIdx.all (fun (ch, i) =>
    ch.zipIdx.all fun (cs, j) => decide ((i+1, j+1) = (321, 23)) || hasMatch cs) =
    true := by decide +kernel

/-- Coverage is about the encoded readings, including local statements.
    An assignment need not describe a real event or resolve competing opinions. -/
theorem every_seif_has_rule (s k : Nat) (valid : resolves .yd s k = true)
    (substantive : (s, k) ≠ (321, 23)) :
    ∃ c ∈ atSeif s k, ∃ fs, c.role.operational = true ∧ c.applies fs ∧
      c ∈ select (atSeif s k) none fs := by
  cases s with
  | zero => simp [resolves] at valid
  | succ i =>
    cases k with
    | zero => simp [resolves] at valid
    | succ j =>
      have hj : j < (Counts.yd[i]?).getD 0 := of_decide_eq_true valid
      rw [← indexed, List.getElem?_map] at hj
      cases hi : volume[i]? with
      | none => simp [hi] at hj
      | some ch =>
        simp only [hi, Option.map_some, Option.getD_some] at hj
        have m := List.all_eq_true.mp checked (ch, i) (List.mem_zipIdx_iff_getElem?.mpr hi)
        have hit := List.all_eq_true.mp m (ch[j], j)
          (List.mem_zipIdx_iff_getElem?.mpr (List.getElem?_eq_getElem hj))
        change (decide ((i+1, j+1) = (321, 23)) || hasMatch ch[j]) = true at hit
        rw [decide_eq_false substantive, Bool.false_or] at hit
        obtain ⟨c, hc, ha⟩ := List.any_eq_true.mp hit
        obtain ⟨op, holds⟩ := (Clause.match_iff ..).mp (of_decide_eq_true ha)
        simp only [atSeif, Nat.succ_ne_zero, Bool.or_eq_true, or_self,
          Nat.add_sub_cancel, hi, Option.getD_some, List.getElem?_eq_getElem hj]
        exact ⟨c, hc, sample c, op, holds, (mem_select ..).mpr ⟨hc, .inl rfl, op, holds⟩⟩

/-- Every valid address has an annotated passage, including the cross-reference. -/
theorem every_seif_has_reading (s k : Nat) (valid : resolves .yd s k = true) :
    atSeif s k ≠ [] := by
  by_cases h : (s, k) = (321, 23)
  · obtain ⟨rfl, rfl⟩ := Prod.mk.inj h
    intro empty
    have roles := reference_only
    rw [empty] at roles
    contradiction
  · obtain ⟨c, hc, _⟩ := every_seif_has_rule s k valid h
    exact List.ne_nil_of_mem hc

end ShulchanAruch.Yoreh.Detail
