-- Is every possible direction of disagreement already witnessed in
-- the original examples? These proofs quantify over the model inputs.
abbrev Answers := Bool × Bool
abbrev covered (examples : List Answers) (pair : Answers) : Prop :=
  pair.1 = pair.2 ∨ pair ∈ examples

theorem courtCoverage (n : Nat) :
    covered Court.results (Court.majority n, Court.exactlyOne n) := by
  simp [covered, Court.results, Court.majority, Court.exactlyOne]
  omega

theorem mealCoverage (n : Nat) :
    covered Table.results (Table.ordinary n, Table.threshold 7 n) := by
  simp [covered, Table.results, Table.ordinary, Table.threshold]
  omega

theorem lightsCoverage (c : Lights.Cue) (n : Nat) :
    covered Lights.results (Lights.compareCue c n) := by
  unfold Lights.compareCue
  cases c <;> cases h : Lights.uniqueNight n <;>
    simp [Lights.clear,h] <;> decide

theorem wallCoverage (q lo hi : Nat) :
    covered Wall.results (Wall.gaps q lo hi, Wall.midpoint q lo hi) := by
  unfold Wall.midpoint
  cases Wall.gaps q lo hi <;> cases (lo == hi) <;> decide

theorem shopsCoverage (g b : Nat) :
    covered Shops.results (Shops.compareShops g b) := by
  unfold Shops.compareShops Shops.majorityApplies
  cases decide (b < g) <;> decide

theorem postsCoverage (p : Posts.Portico) :
    covered Posts.results (Posts.comparePosts p) := by
  rcases p with ⟨w,d,f⟩
  cases w <;> cases d <;> cases f <;> decide

theorem marketCoverage (a b : Markets.Market) (life : Nat) :
    covered Markets.results (Markets.transport a b life, Markets.visitor a b) := by
  unfold Markets.transport Markets.visitor Markets.qualifies
  cases a.possibleValue <;> cases b.possibleValue <;>
    cases Markets.reachable a life <;> cases Markets.reachable b life <;> decide

theorem countCoverage (s : Count.Sale) (p d : Nat) :
    covered Count.results (Count.quantityOnly p d, Count.termsMatter s p d) := by
  unfold Count.termsMatter
  cases Count.quantityOnly p d <;> cases s <;> decide

theorem priceCoverage (n : Nat) (request : Bool) :
    covered Price.results (Price.trial n request) := by
  by_cases h : 5 ≤ n <;> cases request <;>
    simp [Price.trial, Price.getsOne, Price.remedy, h] <;> decide

theorem lodgingCoverage (s : Lodging.Stay) :
    covered Lodging.results (Lodging.compareStay s) := by
  unfold Lodging.compareStay Lodging.byHabit Lodging.bySavings
  cases s.loss <;> cases s.habitual <;> cases Lodging.savedRent s <;> decide

theorem benchCoverage (p k f : Bool) :
    covered Bench.results (Bench.comparison p k f) := by
  cases p <;> cases k <;> cases f <;> decide

theorem quorumCoverage (both a b : Nat) :
    covered Quorum.results (Quorum.quorum both a b) := by
  simp [covered, Quorum.results, Quorum.quorum, Quorum.separate, Quorum.together]
  omega

theorem heirsCoverage (n : Nat) :
    covered Heirs.results (Heirs.compareHeirs n) := by
  simp [covered, Heirs.results, Heirs.compareHeirs, Heirs.daughterByProximity, Heirs.daughterByLine]
  omega

theorem fieldCoverage (n : Nat) (w d : Bool) :
    covered Field.results (Field.compareField n w d) := by
  unfold Field.compareField Field.paymentWithCustom
  cases Field.paymentOnly n <;> cases w <;> cases d <;> decide

theorem silenceCoverage (s : Bool) (n : Nat) :
    covered SilentCase.results (SilentCase.comparison s n) := by
  cases s <;> simp [covered, SilentCase.results, SilentCase.comparison, SilentCase.byReason,
    SilentCase.minority, SilentCase.exactOne] <;> omega

theorem hutCoverage (d o s p i r : Bool) :
    covered Hut.results (Hut.comparison d o s p i r) := by
  cases d <;> cases o <;> cases s <;> cases p <;> cases i <;> cases r <;> decide

theorem mournerCoverage (c k l s h : Bool) :
    covered Mourner.results (Mourner.comparison c k l s h) := by
  cases c <;> cases k <;> cases l <;> cases s <;> cases h <;> decide

theorem blessingCoverage (l s : Bool) :
    covered Blessing.results (Blessing.comparison l s) := by
  cases l <;> cases s <;> decide

def directions (xs : List Answers) := [xs.contains (true,false), xs.contains (false,true)]
def census := [Court.results, Table.results, Lights.results, Wall.results, Shops.results,
  Posts.results, Markets.results, Count.results, Price.results, Lodging.results,
  Bench.results, Quorum.results, Heirs.results, Field.results,
  SilentCase.results, Hut.results, Mourner.results, Blessing.results].map directions
theorem reversible : (census.filter (· == [true,true])).length = 2 := by decide
#eval census
