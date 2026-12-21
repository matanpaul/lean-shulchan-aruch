-- A home not offered for rent. Test the full-benefit claim only.
-- One interpretation uses habit, the other the actual counterfactual.
structure Stay where
  loss : Bool              -- a slight, identifiable loss to the owner
  habitual : Bool          -- the occupant ordinarily pays rent
  wouldPay : Bool          -- absent both this stay and any free substitute
  freeAvailable : Bool
  wouldUseFree : Bool

def savedRent (s : Stay) : Bool :=
  s.wouldPay && !(s.freeAvailable && s.wouldUseFree)

def byHabit (s : Stay) := s.loss && s.habitual
def bySavings (s : Stay) := s.loss && savedRent s

theorem when_different (s : Stay) :
    byHabit s ≠ bySavings s ↔ s.loss = true ∧ s.habitual ≠ savedRent s := by
  unfold byHabit bySavings
  cases s.loss <;> simp

-- For the ordinary renter who would otherwise pay, availability alone
-- never separates the tests. They differ exactly if the room would be used.
theorem free_alternative (a u : Bool) :
    let s : Stay := ⟨true, true, true, a, u⟩
    byHabit s ≠ bySavings s ↔ a = true ∧ u = true := by
  cases a <;> cases u <;> decide

def compareStay (s : Stay) := (byHabit s, bySavings s)
example : compareStay ⟨true, true, true, true, true⟩ = (true, false) := by decide

def results := [
  compareStay ⟨true, true, true, false, false⟩,
  compareStay ⟨true, true, true, true, true⟩,
  compareStay ⟨true, true, true, true, false⟩,
  compareStay ⟨true, false, true, false, false⟩,
  compareStay ⟨false, true, true, false, false⟩]
#eval results
