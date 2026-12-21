-- OC 55:16. Ten people in the stated layout, both courts occupied.
-- Ohav Ben Yanai proposed comparing majority with a strict singleton
-- (GitHub issue 1). We also test every cutoff compatible with the examples.
def joins (cut large : Nat) : Bool := decide (cut ≤ large)

def fits (cut : Nat) : Prop :=
  joins cut 9 = true ∧ joins cut 1 = false ∧ joins cut 5 = false

-- The examples alone leave four possible cutoffs, including 7 and 8.
theorem possible (cut : Nat) : fits cut ↔ 6 ≤ cut ∧ cut ≤ 9 := by
  simp [fits, joins]
  omega

-- Add the explicit six-four case of Arukh HaShulchan 55:22.
theorem withSix (cut : Nat) : (fits cut ∧ joins cut 6 = true) ↔ cut = 6 := by
  rw [possible]
  simp [joins]
  omega

def majority (large : Nat) : Bool := decide (10 - large < large)
def exactlyOne (large : Nat) : Bool := decide (10 - large = 1)

theorem disagreement (large : Nat) (lo : 0 < large) (hi : large < 10) :
    majority large ≠ exactlyOne large ↔ 6 ≤ large ∧ large ≤ 8 := by
  simp [majority, exactlyOne]
  omega

def results := [9, 8, 7, 6, 5, 1].map fun n => (majority n, exactlyOne n)
#eval results
