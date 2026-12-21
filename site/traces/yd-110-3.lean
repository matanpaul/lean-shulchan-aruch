-- YD 110:3. Known, fixed shops of both types. Only the initial
-- majority argument is tested, before the separate rabbinic restriction.
inductive Origin where
  | bought | found | seenLeaving

def majorityApplies (origin : Origin) (good bad : Nat) : Bool :=
  match origin with
  | .bought => false
  | .seenLeaving => false  -- Tur and Rema, a separate qualification
  | .found => decide (bad < good)

def compareShops (good bad : Nat) :=
  (majorityApplies .bought good bad, majorityApplies .found good bad)

-- For any mixed set of shops, the two settings give different answers
-- exactly when more than half the shops sell the permitted kind.
theorem split (total good : Nat) (h : good < total) :
    compareShops good (total - good) = (false, true) ↔ total < 2 * good := by
  simp [compareShops, majorityApplies]
  omega

-- Start with seven and three. Convert shops of the first kind into shops
-- of the second kind. A single conversion preserves the split, two erase it.
theorem sensitivity (changed : Nat) (h : changed ≤ 7) :
    compareShops (7 - changed) (3 + changed) = (false, true) ↔ changed ≤ 1 := by
  simp [compareShops, majorityApplies]
  omega

example : compareShops 7 3 = (false, true) := by decide

theorem seen (good bad : Nat) :
    majorityApplies .seenLeaving good bad = majorityApplies .bought good bad := rfl

def results := [9, 7, 6, 5, 4].map fun n => compareShops n (10 - n)
#eval results
