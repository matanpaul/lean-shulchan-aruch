-- OC 55:6. Three tests proposed by Ohav Ben Yanai (@ohavben).
-- https://github.com/matanpaul/lean-shulchan-aruch/issues/1#issuecomment-7786982048
-- Ten otherwise eligible people in one place. The same reason for
-- silence holds for all n nonrespondents, with 1 ≤ n ≤ 9.
-- False outside that domain is a coding convention, never a ruling.

def minority (n : Nat) := decide (0 < n ∧ n < 10 - n)
def exactOne (n : Nat) := decide (n = 1)
def byReason (asleep : Bool) (n : Nat) :=
  if asleep then exactOne n else minority n
def comparison (asleep : Bool) (n : Nat) :=
  (minority n, byReason asleep n)

theorem sameTest (n : Nat) : minority n = exactOne n ↔ n ≤ 1 ∨ 5 ≤ n := by
  simp only [minority, exactOne, decide_eq_decide]
  omega

theorem sameTestRev (n : Nat) : exactOne n = minority n ↔ n ≤ 1 ∨ 5 ≤ n :=
  eq_comm.trans (sameTest n)

theorem minorityGap (asleep : Bool) (n : Nat) :
    minority n ≠ byReason asleep n ↔ asleep = true ∧ 2 ≤ n ∧ n ≤ 4 := by
  cases asleep <;> simp [byReason, sameTest] <;> omega

theorem strictGap (asleep : Bool) (n : Nat) :
    exactOne n ≠ byReason asleep n ↔ asleep = false ∧ 2 ≤ n ∧ n ≤ 4 := by
  cases asleep <;> simp [byReason, sameTestRev] <;> omega

-- One observation always agrees with at least one of the other tests.
theorem oneCannotSeparate (asleep : Bool) (n : Nat) :
    byReason asleep n = minority n ∨ byReason asleep n = exactOne n := by
  cases asleep <;> simp [byReason]

-- Record how each proposed test answers the same two examples.
abbrev Test := Bool → Nat → Bool
def answers (test : Test) (s : Bool) (n : Nat) (t : Bool) (m : Nat) :=
  (test s n, test t m)

def distinguishes (s : Bool) (n : Nat) (t : Bool) (m : Nat) : Prop :=
  let broad := answers (fun _ => minority) s n t m
  let strict := answers (fun _ => exactOne) s n t m
  let mixed := answers byReason s n t m
  broad ≠ strict ∧ broad ≠ mixed ∧ strict ≠ mixed

-- Every successful pair must vary the reason. The numbers may agree.
theorem exactlyWhichTwo (s t : Bool) (n m : Nat) :
    distinguishes s n t m ↔
      s ≠ t ∧ 2 ≤ n ∧ n ≤ 4 ∧ 2 ≤ m ∧ m ≤ 4 := by
  cases s <;> cases t <;>
    simp [distinguishes, answers, byReason, sameTest, sameTestRev] <;> omega

theorem twoSuffice : distinguishes true 2 false 2 :=
  (exactlyWhichTwo true false 2 2).mpr (by decide)

def results := [1, 2, 3, 4, 5].flatMap fun n =>
  [comparison true n, comparison false n]
#eval results
