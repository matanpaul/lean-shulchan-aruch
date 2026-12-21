-- No rule on an observation can distinguish two identical observations.
theorem insufficient {X Y : Type} (observe : X → Y) (ask : X → Bool) (a b : X)
    (same : observe a = observe b) (different : ask a ≠ ask b) :
    ¬ ∃ f : Y → Bool, ∀ x, f (observe x) = ask x := by
  rintro ⟨f,h⟩
  exact different ((h a).symm.trans ((congrArg f same).trans (h b)))

-- A lamp display records night and number of people. The example uses
-- two legitimate displays, so even a rule required only on them fails.
def lights (x : Bool) := if x then (2,3) else (3,2)
theorem admittedByLightModel :
    (lights true).1 ∈ Lights.possibleNights 6 ∧
    (lights false).1 ∈ Lights.possibleNights 6 ∧ Lights.uniqueNight 6 = false := by decide

theorem cannotRecoverNight :
    ¬ ∃ f : Nat → Bool, ∀ x, f ((lights x).1 * (lights x).2) =
      decide ((lights x).1 = 2) := by
  apply insufficient (fun x => (lights x).1 * (lights x).2)
    (fun x => decide ((lights x).1 = 2)) true false <;> decide

-- In contrast, reliable group boundaries restore identifiability.
theorem groupCountRestores (n m g : Nat) (hg : 0 < g) :
    n * g = m * g ↔ n = m :=
  ⟨Lights.sameGroups n m g hg, fun h => by rw [h]⟩

-- At every positive resolution, equal total open space is insufficient.
theorem cannotPoolGaps (q : Nat) (hq : 0 < q) :
    ¬ ∃ f : Nat → Bool, ∀ x : Nat × Nat, f (x.1 + x.2) = Wall.gaps q x.1 x.2 := by
  apply insufficient (fun x : Nat × Nat => x.1+x.2) (fun x => Wall.gaps q x.1 x.2)
    (2*q,2*q) (q,3*q) <;> simp [Wall.gaps] <;> omega

-- Even the pair of answers "some market has value" and "some market
-- is reachable" loses the identity of the market satisfying each test.
def summary (m : Markets.Market × Markets.Market) :=
  (Markets.visitor m.1 m.2, Markets.reachable m.1 4 || Markets.reachable m.2 4)
def feasible (m : Markets.Market × Markets.Market) := Markets.transport m.1 m.2 4
theorem cannotPoolMarkets :
    ¬ ∃ f : Bool × Bool → Bool, ∀ m, f (summary m) = feasible m := by
  apply insufficient summary feasible (⟨true,2⟩,⟨false,5⟩) (⟨false,2⟩,⟨true,5⟩) <;> decide

#eval [[decide ((lights true).1 = 2), decide ((lights false).1 = 2)],
       [Wall.gaps 1 2 2, Wall.gaps 1 1 3],
       [feasible (⟨true,2⟩,⟨false,5⟩), feasible (⟨false,2⟩,⟨true,5⟩)]]
