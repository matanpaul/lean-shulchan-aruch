-- OC 55:1. Keep other conditions fixed. Count the people in both
-- categories, only A, and only B. People in neither count toward neither.
def separate (both a b : Nat) : Bool := decide (10 ≤ both+a ∧ 10 ≤ both+b)
def together (both : Nat) : Bool := decide (10 ≤ both)
def quorum (both a b : Nat) := (separate both a b, together both)

theorem split (both a b : Nat) :
    separate both a b ≠ together both ↔
      both < 10 ∧ 10 - both ≤ min a b := by
  simp only [separate,together, ne_eq, decide_eq_decide]
  omega

theorem leastRoom (both a b : Nat) (h : separate both a b ≠ together both) :
    11 ≤ both+a+b := by
  rw [split] at h
  omega

-- Two groups of eleven. In the first, one person meets neither condition.
-- In the second, two different people each miss one condition.
theorem totalsInsufficient :
    ¬ ∃ f : Nat → Nat → Nat → Bool, ∀ both a b neither,
      f (both+a+b+neither) (both+a) (both+b) = together both := by
  rintro ⟨f,h⟩
  have eq := (h 10 0 0 1).symm.trans (h 9 1 1 0)
  contradiction

-- Twenty minus the actual headcount is the best lower bound on
-- overlap when each subtotal is at least ten.
theorem lowerBound (both a b neither : Nat) (h : separate both a b = true) :
    20 - (both+a+b+neither) ≤ both := by
  simp [separate] at h
  omega

def results := [quorum 10 0 0, quorum 9 1 1, quorum 9 1 0, quorum 8 2 2, quorum 10 1 1]
#eval results
