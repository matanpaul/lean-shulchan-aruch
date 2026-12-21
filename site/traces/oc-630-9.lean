-- Sukkah 16b and OC 630:9. Only the double-lavud test is in scope.
-- q is the number of ticks per handbreadth. No rounding of strict inequalities.
def gaps (q lo hi : Nat) : Bool := decide (lo < 3*q ∧ hi < 3*q)
-- A deliberately stronger reading of "in the middle", not attributed to an authority.
def midpoint (q lo hi : Nat) : Bool := gaps q lo hi && lo == hi

-- Exactly which placements of a fixed panel pass, at any integral resolution?
theorem placement (q panel lo hi : Nat) (height : lo + panel + hi = 10*q) :
    gaps q lo hi = true ↔ 7*q < lo + panel ∧ lo < 3*q := by
  simp only [gaps, decide_eq_true_eq]
  omega

-- The two open gaps impose a strict lower bound even without symmetry.
theorem panelBound (q panel lo hi : Nat) (height : lo + panel + hi = 10*q)
    (both : gaps q lo hi = true) : 4*q < panel := by
  rw [placement q panel lo hi height] at both
  omega

-- At quarter-handbreadth resolution a 5½ panel has five placements,
-- of which only one is perfectly centered.
def positions (test : Nat → Nat → Nat → Bool) : List Nat :=
  (List.range 19).filter fun lo => test 4 lo (18-lo)
theorem fiveAgainstOne :
    positions gaps = [7,8,9,10,11] ∧ positions midpoint = [9] := by decide

def results : List (Bool × Bool) :=
  [(9,9), (8,10), (7,11), (6,12), (12,6)].map fun (lo,hi) =>
    (gaps 4 lo hi, midpoint 4 lo hi)
#eval results
