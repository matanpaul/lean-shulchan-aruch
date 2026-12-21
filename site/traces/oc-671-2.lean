-- OC 671:2, gloss. Exclude auxiliary lights. Every lighter displays
-- exactly one group of size night. An observer does not know how many light.
def possibleNights (total : Nat) : List Nat :=
  [1,2,3,4,5,6,7,8].filter fun n => total % n == 0

def uniqueNight (total : Nat) : Bool := (possibleNights total).length == 1

-- Every valid display after night one has a first-night double.
theorem sameTotal (night people : Nat) (hn : 1 < night) (hp : 0 < people) :
    ∃ others : Nat, 0 < others ∧ others ≠ people ∧ 1 * others = night * people := by
  have h : 1 * people < night * people := Nat.mul_lt_mul_of_pos_right hn hp
  exact ⟨night * people, by omega, by omega, by simp⟩

example : possibleNights 6 = [1,2,3,6] := by decide
example : possibleNights 11 = [1] := by decide

-- Seeing the true number of groups removes this ambiguity.
theorem sameGroups (night other groups : Nat) (h : 0 < groups)
    (equal : night * groups = other * groups) : night = other :=
  Nat.eq_of_mul_eq_mul_right h equal

-- If correct group boundaries are visible, the group size is the night.
-- These are two hypothetical ways to recognize boundaries on one stand.
inductive Cue where | none | divider | wide
  deriving DecidableEq

def clear (trustDivider : Bool) (cue : Cue) (total : Nat) : Bool :=
  cue == .wide || (trustDivider && cue == .divider) || uniqueNight total

theorem disagreement (cue : Cue) (total : Nat) :
    clear false cue total ≠ clear true cue total ↔
    cue = .divider ∧ uniqueNight total = false := by
  unfold clear
  cases cue <;> cases uniqueNight total <;> decide

def compareCue (cue : Cue) (total : Nat) :=
  (clear false cue total, clear true cue total)

def results := [compareCue .none 6, compareCue .wide 6,
                compareCue .divider 6, compareCue .none 11]
#eval results
