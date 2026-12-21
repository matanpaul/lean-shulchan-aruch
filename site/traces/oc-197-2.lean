-- OC 197:2. Ten otherwise eligible diners, including a bread-eating leader.
-- n counts grain eaters. The other 10 - n have eaten vegetables.
def ordinary (n : Nat) : Bool := decide (n > 10 - n)
def threshold (cut n : Nat) : Bool := decide (cut ≤ n)

-- Require the codified decisions at 9, 7 and 6. Eight is not an input.
def fits (cut : Nat) : Prop :=
  threshold cut 9 = true ∧ threshold cut 7 = true ∧ threshold cut 6 = false

theorem uniqueCut (cut : Nat) : fits cut ↔ cut = 7 := by
  simp [fits, threshold]
  omega

theorem eight (cut : Nat) (h : fits cut) : threshold cut 8 = true := by
  rw [(uniqueCut cut).mp h]
  decide

-- Even without committing to a threshold in advance, monotonicity suffices.
theorem eightByMonotonicity (accept : Nat → Prop)
    (mono : ∀ i j, i ≤ j → j ≤ 10 → accept i → accept j)
    (seven : accept 7) : accept 8 :=
  mono 7 8 (by decide) (by decide) seven

theorem onlySix (n : Nat) :
    ordinary n ≠ threshold 7 n ↔ n = 6 := by
  simp [ordinary, threshold]
  omega

def results := [9, 8, 7, 6, 5].map fun n => (ordinary n, threshold 7 n)
#eval results
