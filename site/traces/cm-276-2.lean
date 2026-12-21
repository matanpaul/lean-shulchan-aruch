-- CM 276:2. A daughter survives. The only potential competing branch
-- starts at one son. At depth zero his branch has no surviving heir.
-- Depth one means the son survives, two his child, and so on.
-- The proximity shortcut still gives a living son priority at equal depth.
def daughterByProximity (depth : Nat) : Bool := decide (depth ≠ 1)
def daughterByLine (depth : Nat) : Bool := decide (depth = 0)

def compareHeirs (depth : Nat) :=
  (daughterByProximity depth, daughterByLine depth)

theorem exactDisagreement (depth : Nat) :
    daughterByProximity depth ≠ daughterByLine depth ↔ 2 ≤ depth := by
  simp [daughterByProximity, daughterByLine]
  omega

-- A shortcut checking only k generations reports an empty branch
-- both for a truly empty branch and for a first survivor beyond k.
def firstSeen (k depth : Nat) : Nat := if depth ≤ k then depth else 0

theorem finiteSearchFails (k : Nat) :
    ¬ ∃ rule : Nat → Bool, ∀ depth, rule (firstSeen k depth) = daughterByLine depth := by
  rintro ⟨rule,h⟩
  have empty := h 0
  simp [firstSeen, daughterByLine] at empty
  have later : ¬ k + 1 ≤ k := by omega
  have hidden : rule 0 = false := by simpa [firstSeen, daughterByLine, later] using h (k + 1)
  exact Bool.false_ne_true (hidden.symm.trans empty)

-- To distinguish all three outcome pairs two facts suffice.
def branchFlags (depth : Nat) := (decide (depth = 1), decide (0 < depth))
theorem sameCases (a b : Nat) :
    compareHeirs a = compareHeirs b ↔ branchFlags a = branchFlags b := by
  simp [compareHeirs, daughterByProximity, daughterByLine, branchFlags]
  omega

def results := [0, 1, 2, 3, 8].map compareHeirs
#eval results
