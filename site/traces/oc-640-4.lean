-- OC 640:4. Community question and ordinary standard proposed in
-- https://github.com/matanpaul/lean-shulchan-aruch/issues/2 by @cohenaba770.
-- A person who would otherwise be obligated, outside the first-night rule.
-- "incidental" means that the distress arose unexpectedly after construction.
-- "relief" means that leaving removes it. Both are required in both models.
-- "ordinary" means usual for people generally, without a numerical threshold.
-- "sensitive" means the person belongs to the group described in MB 640:29.
-- "peers" means that all other members of that group would suffer here.
def comparison (distress ordinary sensitive peers incidental relief : Bool) : Bool × Bool :=
  let common := distress && incidental && relief
  (common && ordinary, common && (ordinary || (sensitive && peers)))

theorem ordinaryImpliesExtended (d o s p i r : Bool)
    (h : (comparison d o s p i r).1 = true) :
    (comparison d o s p i r).2 = true := by
  simp [comparison] at h
  simp [comparison, h.1.1.1, h.1.1.2, h.1.2, h.2]

-- A unique separating assignment among the 64 formal yes/no inputs.
theorem onlyDifference (d o s p i r : Bool) :
    (comparison d o s p i r).1 ≠ (comparison d o s p i r).2 ↔
    d = true ∧ o = false ∧ s = true ∧ p = true ∧ i = true ∧ r = true := by
  cases d <;> cases o <;> cases s <;> cases p <;> cases i <;> cases r <;> decide

-- Even knowing the person's own sensitivity, actual distress, the general
-- standard, the timing and the effect of leaving cannot replace the peer test.
theorem peersIndispensable :
    ¬ ∃ decideWithoutPeers : Bool → Bool → Bool → Bool → Bool → Bool,
      ∀ d o s p i r, decideWithoutPeers d o s i r = (comparison d o s p i r).2 := by
  rintro ⟨_, h⟩
  have impossible := (h true false true false true true).symm.trans
    (h true false true true true true)
  contradiction

-- Each example other than the second flips just one of its six answers.
def results := [
  comparison true true true true true true,
  comparison true false true true true true,
  comparison true false true false true true,
  comparison true false false true true true,
  comparison true false true true true false,
  comparison true false true true false true,
  comparison false false true true true true]
#eval results
