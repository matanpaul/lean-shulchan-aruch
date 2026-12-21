-- "Correction" means topping up a short delivery in one experiment,
-- refunding one coin on the original 5-for-6 transaction in the other.
-- Align the unconditional correction first in BOTH pairs.
theorem sameRemedyPattern (promised delivered later : Nat)
    (short : delivered < promised) (price : 5 ≤ later) (exception : Bool) :
    (Count.quantityOnly promised delivered,
      Count.termsMatter (if exception then .thisSack else .byCount) promised delivered) =
    (Price.getsOne later false exception, Price.getsOne later true exception) := by
  have positive : 0 < Count.missing promised delivered := Nat.sub_pos_of_lt short
  cases exception <;> simp [Count.quantityOnly, Count.termsMatter, positive,
    Price.getsOne, Price.remedy, price]

-- An attempted generalization to a full delivery fails.
theorem completeDeliveryBreaks (p later : Nat) (price : 5 ≤ later) :
    Count.quantityOnly p p ≠ Price.getsOne later false false := by
  simp [Count.quantityOnly, Count.missing, Price.getsOne, Price.remedy, price]

def countRow (s : Count.Sale) (d : Nat) :=
  [Count.quantityOnly 100 d, Count.termsMatter s 100 d]
def priceRow (request : Bool) :=
  [Price.getsOne 7 false request, Price.getsOne 7 true request]
#eval [countRow .byCount 98, priceRow false, countRow .thisSack 98, priceRow true,
       countRow .byCount 100]
