-- Compare a daughter’s entitlement with acquisition by payment.
-- Hold two conditions fixed: no living son, and a fully paid ordinary
-- sale in a place where deeds are customary. The shortcuts then say yes.
-- Full answers agree just when the son's branch is empty iff the
-- customary deed is complete. This is an analogy between our tests.
theorem sameConditionalPattern (depth paid : Nat) (deed : Bool)
    (sonNotAlive : depth ≠ 1) (settled : 0 < paid) :
    Heirs.compareHeirs depth = Field.compareField paid true deed ↔
    (depth = 0 ↔ deed = true) := by
  cases deed <;> simp [Heirs.compareHeirs, Heirs.daughterByProximity,
    Heirs.daughterByLine, Field.compareField, Field.paymentWithCustom,
    Field.paymentOnly, sonNotAlive, settled]

-- The two limits have unrelated units and may be chosen independently.
-- There is no generation or price threshold above which the omissions
-- cease to matter. Both counterexamples exist beyond any proposed bounds.
theorem noMagnitudeSubstitute (generationLimit priceLimit : Nat) :
    ∃ depth paid, generationLimit < depth ∧ priceLimit < paid ∧
      Heirs.compareHeirs depth = (true,false) ∧
      Field.compareField paid true false = (true,false) := by
  refine ⟨generationLimit + 2, priceLimit + 1, by omega, by omega, ?_, ?_⟩
  · simp [Heirs.compareHeirs, Heirs.daughterByProximity, Heirs.daughterByLine]
  · simp [Field.compareField, Field.paymentOnly, Field.paymentWithCustom]

-- Outside the stated assumptions, the match can fail even if both
-- underlying qualifications (empty branch, completed deed) hold.
theorem unpaidSale :
    Heirs.compareHeirs 0 ≠ Field.compareField 0 true true := by decide

def inheritanceRow (depth : Nat) :=
  [Heirs.daughterByProximity depth, Heirs.daughterByLine depth]
def purchaseRow (paid : Nat) (deed : Bool) :=
  [Field.paymentOnly paid, Field.paymentWithCustom paid true deed]

#eval [inheritanceRow 2, inheritanceRow 8, purchaseRow 1 false,
  purchaseRow 400 false, inheritanceRow 0, purchaseRow 400 true]
