-- A correctable shortfall, with a fixed count promised at one price.
-- A specific sack is a separate experiment inspired by the Tur's se'ah case.
inductive Sale where
  | byCount
  | thisSack
  deriving DecidableEq

def missing (promised delivered : Nat) := promised - delivered

-- Two screens for whether supplying the missing units alone suffices.
def quantityOnly (promised delivered : Nat) : Bool :=
  decide (0 < missing promised delivered)

def termsMatter (sale : Sale) (promised delivered : Nat) : Bool :=
  quantityOnly promised delivered && decide (sale = .byCount)

theorem separating_condition (s : Sale) (p d : Nat) :
    quantityOnly p d ≠ termsMatter s p d ↔ s = .thisSack ∧ d < p := by
  cases s <;> simp [termsMatter, quantityOnly, missing] <;> omega

theorem shortfall_size_irrelevant (s : Sale) (p a b : Nat) (ha : a < p) (hb : b < p) :
    (quantityOnly p a, termsMatter s p a) =
    (quantityOnly p b, termsMatter s p b) := by
  have h1 : 0 < missing p a := Nat.sub_pos_of_lt ha
  have h2 : 0 < missing p b := Nat.sub_pos_of_lt hb
  simp [termsMatter, quantityOnly, h1, h2]

theorem restoration (p d : Nat) (h : d ≤ p) :
    d + missing p d = p := by
  unfold missing
  omega

def checkSale (s : Sale) (d : Nat) :=
  (quantityOnly 100 d, termsMatter s 100 d)

example : checkSale .byCount 98 = (true, true) ∧
          checkSale .thisSack 98 = (true, false) := by decide

def results := [checkSale .byCount 99, checkSale .byCount 98,
                checkSale .thisSack 98, checkSale .thisSack 99,
                checkSale .byCount 100]
#eval results
