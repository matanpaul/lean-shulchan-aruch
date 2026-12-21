-- Hold the total at ten, with both groups represented. The courtyard
-- cutoff uses the additional six-four premise, not the bare examples.
theorem sameCountDifferentScope (c t n : Nat)
    (court : Court.fits c ∧ Court.joins c 6 = true) (meal : Table.fits t)
    (lo : 0 < n) (hi : n < 10) :
    Court.joins c n = Shops.majorityApplies .found n (10 - n) ∧
    (Court.joins c n ≠ Table.threshold t n ↔ n = 6) ∧
    (Shops.majorityApplies .found n (10 - n) ≠
      Shops.majorityApplies .bought n (10 - n) ↔ 6 ≤ n) := by
  rw [(Court.withSix c).mp court, (Table.uniqueCut t).mp meal]
  simp [Court.joins, Table.threshold, Shops.majorityApplies]
  omega

-- Keeping the count but forgetting the origin cannot work even with
-- an arbitrary decision function, including nonmonotone ones.
theorem originEssential : ¬ ∃ f : Nat → Bool, ∀ (o : Shops.Origin) (n : Nat),
    0 < n → n < 10 → f n = Shops.majorityApplies o n (10 - n) := by
  rintro ⟨f, h⟩
  have eq := (h .found 6 (by decide) (by decide)).symm.trans (h .bought 6 (by decide) (by decide))
  contradiction

#eval [5,6,7,8].map fun n => [Court.joins 6 n, Shops.majorityApplies .found n (10-n),
  Table.threshold 7 n, Shops.majorityApplies .bought n (10-n)]
