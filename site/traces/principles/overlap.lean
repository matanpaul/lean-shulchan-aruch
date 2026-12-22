-- Separate counts of ten only guarantee ten joint witnesses
-- if the population cannot exceed ten.
theorem sameTestAtCapacity (both a b : Nat) (size : both + a + b ≤ 10) :
    Quorum.separate both a b = Quorum.together both := by
  apply Classical.byContradiction
  intro diff
  have := Quorum.leastRoom both a b diff
  omega

-- If both subtotals are exactly ten, a surplus of k people above ten
-- permits up to k of the ten to be missing from the intersection.
-- Here is a family attaining the bound at each possible surplus.
theorem sharp (k : Nat) (hk : k ≤ 10) :
    10-k+k+k = 10+k ∧ Quorum.separate (10-k) k k = true ∧
    (Quorum.together (10-k) = true ↔ k = 0) := by
  simp [Quorum.separate, Quorum.together]
  omega

-- Sema on CM 8:1 checks both qualities in the SAME candidate.
-- The first component is a deliberately weak experiment, never a ruling.
def candidates (a b c d : Bool) :=
  ((a || c) && (b || d), Bench.passesSma a b || Bench.passesSma c d)

-- Give nine fixed participants both qualifications. For two more,
-- use the two markets' flags for possible value and timely arrival.
-- The two market tests now agree exactly with the two quorum tests,
-- for every price flag, travel time and shelf life.
def extra (x y : Bool) : Nat := x.toNat + y.toNat
def extendNine (v₁ v₂ r₁ r₂ : Bool) :=
  Quorum.quorum (9 + extra (v₁ && r₁) (v₂ && r₂))
    (extra (v₁ && !r₁) (v₂ && !r₂)) (extra (!v₁ && r₁) (!v₂ && r₂))

def compareDestinations (a b : Markets.Market) (life : Nat) :=
  (Markets.shortcut a b life, Markets.transport a b life)

theorem twoDestinations (a b : Markets.Market) (life : Nat) :
    compareDestinations a b life = extendNine a.possibleValue b.possibleValue
      (Markets.reachable a life) (Markets.reachable b life) := by
  unfold compareDestinations Markets.shortcut Markets.transport
    Markets.visitor Markets.qualifies
  cases a.possibleValue <;> cases b.possibleValue <;>
    cases Markets.reachable a life <;> cases Markets.reachable b life <;> decide

-- Two candidates with conduct and learning substituted for the
-- corresponding flags at two markets reproduce both tests exactly.
theorem sameWitness (a b : Markets.Market) (life : Nat) :
    candidates a.possibleValue (Markets.reachable a life)
      b.possibleValue (Markets.reachable b life) = compareDestinations a b life := by
  rfl

def cells (p : Bool × Bool) := [p.1,p.2]
#eval [cells (candidates true true false false), cells (candidates true false false true),
  cells (Quorum.quorum 10 0 0), cells (Quorum.quorum 9 1 1),
  cells (compareDestinations ⟨true,2⟩ ⟨false,5⟩ 4),
  cells (compareDestinations ⟨false,2⟩ ⟨true,5⟩ 4)]
