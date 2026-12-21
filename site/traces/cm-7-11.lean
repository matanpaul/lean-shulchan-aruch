-- CM 7:11. For each of the seven qualities, count how many of the three
-- possess it. The minimum of these seven counts suffices for both tests.
-- "Two" is an experimental relaxation, not a second ruling.
def two (least : Nat) := decide (2 ≤ least)
def every (least : Nat) := decide (3 ≤ least)
def compareBench (least : Nat) := (two least, every least)

theorem exactlyTwo (n : Nat) : two n ≠ every n ↔ n = 2 := by
  simp [two, every]
  omega

-- Index a panel by judge first and quality second. The editor displays
-- each judge as a column and each quality as a row.
abbrev Panel := Fin 3 → Fin 7 → Bool
def count (p : Panel) (t : Fin 7) : Nat :=
  (p 0 t).toNat + (p 1 t).toNat + (p 2 t).toNat

theorem allQualities (p : Panel) :
    (∀ t, every (count p t) = true) ↔ ∀ j t, p j t = true := by
  have point (t : Fin 7) : every (count p t) = true ↔
      p 0 t = true ∧ p 1 t = true ∧ p 2 t = true := by
    unfold count
    cases p 0 t <;> cases p 1 t <;> cases p 2 t <;> decide
  simp only [point]
  constructor
  · intro h j t
    have cases3 : j = 0 ∨ j = 1 ∨ j = 2 := by omega
    rcases cases3 with rfl | rfl | rfl
    · exact (h t).1
    · exact (h t).2.1
    · exact (h t).2.2
  · intro h t
    exact ⟨h 0 t, h 1 t, h 2 t⟩

-- Move the missing quality from judge to judge. A majority possesses
-- every quality, yet *no* individual possesses all seven.
def rotating (j : Fin 3) (t : Fin 7) := decide (j.val ≠ t.val % 3)
theorem nobodyComplete :
    (∀ t, two (count rotating t) = true) ∧
    (∀ j, ∃ t, rotating j t = false) := by decide

-- Count the checks in each judge's column. A judge who lacks even one
-- quality contributes at most six checks.
def checks (p : Panel) (j : Fin 3) :=
  (p j 0).toNat + (p j 1).toNat + (p j 2).toNat + (p j 3).toNat +
  (p j 4).toNat + (p j 5).toNat + (p j 6).toNat

def total (p : Panel) := checks p 0 + checks p 1 + checks p 2

theorem incomplete (p : Panel) (j : Fin 3) (h : ∃ t, p j t = false) :
    checks p j ≤ 6 := by
  obtain ⟨t,missing⟩ := h
  have bound (k : Fin 7) : (p j k).toNat ≤ 1 := by cases p j k <;> decide
  have cases7 : t = 0 ∨ t = 1 ∨ t = 2 ∨ t = 3 ∨ t = 4 ∨ t = 5 ∨ t = 6 := by omega
  have h0 := bound 0
  have h1 := bound 1
  have h2 := bound 2
  have h3 := bound 3
  have h4 := bound 4
  have h5 := bound 5
  have h6 := bound 6
  unfold checks
  rcases cases7 with rfl | rfl | rfl | rfl | rfl | rfl | rfl <;>
    rw [missing] <;> simp only [Bool.toNat_false] <;> omega

theorem nineteen (p : Panel) (h : 19 ≤ total p) : ∃ j, ∀ t, p j t = true := by
  apply Classical.byContradiction
  intro hn
  have miss (j : Fin 3) : ∃ t, p j t = false := by
    apply Classical.byContradiction
    intro all
    exact hn ⟨j, fun t => by
      cases ht : p j t
      · exact False.elim (all ⟨t,ht⟩)
      · rfl⟩
  have a := incomplete p 0 (miss 0)
  have b := incomplete p 1 (miss 1)
  have c := incomplete p 2 (miss 2)
  unfold total at h
  omega

def oneEach (j : Fin 3) (t : Fin 7) := decide (j.val ≠ t.val)

theorem eighteen : total oneEach = 18 ∧ (∀ t, two (count oneEach t) = true) ∧
    (∀ j, ∃ t, oneEach j t = false) := by decide

def results := [3,2,1,0].map compareBench
#eval results
