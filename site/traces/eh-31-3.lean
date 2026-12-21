-- EH 31:3. Local value is below one perutah. A market is a possible
-- destination, and the observer reading allows a visitor from either one.
structure Market where
  possibleValue : Bool
  travel : Nat

def reachable (m : Market) (life : Nat) := decide (m.travel < life)
def qualifies (m : Market) (life : Nat) := m.possibleValue && reachable m life
def transport (a b : Market) (life : Nat) := qualifies a life || qualifies b life
def visitor (a b : Market) := a.possibleValue || b.possibleValue

-- If only the second market might pay a perutah, the journey to the
-- first one drops out entirely. Even a nonzero shelf life need not help.
theorem gap (near far life : Nat) :
    transport ⟨false, near⟩ ⟨true, far⟩ life ≠ visitor ⟨false, near⟩ ⟨true, far⟩ ↔
    life ≤ far := by
  simp [transport, visitor, qualifies, reachable]

-- A tempting shortcut tests two independent existentials.
def shortcut (a b : Market) (life : Nat) :=
  visitor a b && (reachable a life || reachable b life)

theorem false_positive (near far life : Nat) (h : near < life) (k : life ≤ far) :
    let a : Market := ⟨false, near⟩
    let b : Market := ⟨true, far⟩
    shortcut a b life = true ∧ transport a b life = false := by
  simp [shortcut, visitor, transport, qualifies, reachable, h, Nat.not_lt.mpr k]

-- Two hypothetical journeys take 2 and 5 hours. Spoilage time varies.
def compareMarkets (a b : Bool) (life : Nat) :=
  (transport ⟨a, 2⟩ ⟨b, 5⟩ life, visitor ⟨a, 2⟩ ⟨b, 5⟩)

example : compareMarkets false true 4 = (false, true) := by decide

def results := [compareMarkets true false 4, compareMarkets false true 4,
                compareMarkets false true 6, compareMarkets false false 4]
#eval results
