-- CM 190:7. Ordinary sale, no contrary stipulation. Each positive
-- amount represents full payment of the agreed price. Zero means unpaid.
-- "writes" means deeds are customary. "deed" means that step is complete.
-- We test the payment route alone, not other methods of acquisition.
def paymentOnly (paid : Nat) : Bool := decide (0 < paid)
def paymentWithCustom (paid : Nat) (writes deed : Bool) : Bool :=
  paymentOnly paid && (!writes || deed)

def compareField (paid : Nat) (writes deed : Bool) :=
  (paymentOnly paid, paymentWithCustom paid writes deed)

theorem customGap (paid : Nat) (writes deed : Bool) :
    paymentOnly paid ≠ paymentWithCustom paid writes deed ↔
      0 < paid ∧ writes = true ∧ deed = false := by
  cases writes <;> cases deed <;> simp [paymentWithCustom, paymentOnly] <;> omega

theorem priceInvariance (a b : Nat) (ha : 0 < a) (hb : 0 < b) (writes deed : Bool) :
    compareField a writes deed = compareField b writes deed := by
  simp [compareField, paymentWithCustom, paymentOnly, ha, hb]

-- Even knowing BOTH the price paid and whether the deed is complete
-- cannot replace local custom. Find the exact boundary of that claim.
theorem customRecoverableFromOutcome (paid : Nat) (deed : Bool) :
    (∀ a b, paymentWithCustom paid a deed = paymentWithCustom paid b deed → a = b) ↔
       0 < paid ∧ deed = false := by
  constructor
  · intro inj
    have diff : paymentWithCustom paid false deed ≠ paymentWithCustom paid true deed :=
      fun eq => Bool.false_ne_true (inj false true eq)
    cases deed <;> simp [paymentWithCustom, paymentOnly] at diff ⊢
    omega
  · rintro ⟨h,rfl⟩ a b eq
    simpa [paymentWithCustom, paymentOnly, h] using eq

def results := [compareField 1 false false, compareField 1 true false,
  compareField 400 true false, compareField 1 true true, compareField 0 false false]
#eval results
