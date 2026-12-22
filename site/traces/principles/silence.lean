-- Ohav Ben Yanai (@ohavben), issue #1 and his follow-up on OC 55:6.
-- n people in the small court vs n people who cannot answer. In the
-- prayer model all n are silent for the same reason. No mixed cases.
theorem sameBoundaries (n : Nat) (lo : 0 < n) (hi : n < 10) :
    (Court.majority (10-n), Court.exactlyOne (10-n)) =
      (SilentCase.minority n, SilentCase.exactOne n) := by
  apply Prod.ext <;> simp only [Court.majority, Court.exactlyOne, SilentCase.minority,
    SilentCase.exactOne, decide_eq_decide] <;> omega

-- Compare Arukh HaShulchan's two readings in the modeled settings.
-- Switching from courtyard to prayer changes the answer exactly here.
theorem whenPlaceDiffers (asleep : Bool) (n : Nat) (lo : 0 < n) (hi : n < 10) :
    Court.majority (10-n) ≠ SilentCase.byReason asleep n ↔
      asleep = true ∧ 2 ≤ n ∧ n ≤ 4 := by
  have same := congrArg Prod.fst (sameBoundaries n lo hi)
  change Court.majority (10-n) = SilentCase.minority n at same
  rw [same, SilentCase.minorityGap]

def across (n : Nat) := [Court.majority (10-n), SilentCase.exactOne n,
  SilentCase.byReason false n, SilentCase.byReason true n]

-- The first five are displayed together. The controls use all nine.
#eval ([1,2,3,4,5] ++ List.range' 1 9).map across
