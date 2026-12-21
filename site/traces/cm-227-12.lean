-- Timely claim, acquired goods, original value 5 and payment 6.
-- 'later' is a market value before inspection, not a second sale.
inductive Remedy where
  | refund (amount : Nat)
  | unwind
  | outside
  deriving DecidableEq

def remedy (value paid later : Nat) (buyerHasChoice asksToUnwind : Bool) : Remedy :=
  if value < paid ∧ 6 * (paid - value) = paid ∧ value ≤ later then
    if buyerHasChoice && asksToUnwind then .unwind
    else .refund (paid - value)
  else .outside

def getsOne (later : Nat) (choice request : Bool) : Bool :=
  decide (remedy 5 6 later choice request = .refund 1)

theorem different_iff_request (later : Nat) (h : 5 ≤ later) (request : Bool) :
    getsOne later true request ≠ getsOne later false request ↔ request = true := by
  cases request <;> simp [getsOne, remedy, h]

-- The only later whole-number value for which a NEW sale at six would
-- reverse the one-sixth-of-payment discrepancy is seven.
theorem mirror (later : Nat) : 6 * (later - 6) = 6 ↔ later = 7 := by
  omega

def trial (later : Nat) (request : Bool) :=
  (getsOne later true request, getsOne later false request)
example : trial 7 false = trial 8 false ∧ trial 7 true = (false, true) := by decide

def results := [trial 8 false, trial 7 false, trial 7 true, trial 8 true]
#eval results
