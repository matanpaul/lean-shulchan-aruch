-- With a panel of three, knowing that the least-supported quality has
-- three supporters is sufficient. With a quorum, separate counts of ten
-- only guarantee ten joint witnesses if the population cannot exceed ten.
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

-- In these two examples, if one missing person is allowed on each check,
-- the two counts can look good while the joint set has shrunk.
theorem oneMissing :
    Bench.compareBench 2 = Quorum.quorum 9 1 1 ∧
    Bench.compareBench 3 = Quorum.quorum 10 0 0 := by decide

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

def cells (p : Bool × Bool) := [p.1,p.2]
#eval [cells (Bench.compareBench 3), cells (Bench.compareBench 2),
  cells (Quorum.quorum 10 0 0), cells (Quorum.quorum 9 1 1),
  cells (compareDestinations ⟨true,2⟩ ⟨false,5⟩ 4),
  cells (compareDestinations ⟨false,2⟩ ⟨true,5⟩ 4)]
