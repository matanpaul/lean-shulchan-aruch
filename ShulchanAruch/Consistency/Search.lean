import ShulchanAruch.Consistency
import ShulchanAruch.Consistency.Bounds

/-! Search the labels of the query and its explicit exclusions only.
    Numeric candidates include the beginning of every interval on which
    a label's tests have constant truth values. -/
namespace ShulchanAruch.Consistency

open ShulchanAruch.Orach ShulchanAruch.Orach.Detail

private def unique [DecidableEq α] : List α → List α
  | [] => []
  | x :: xs => if x ∈ xs then unique xs else x :: unique xs

private theorem mem_unique [DecidableEq α] (x : α) (xs : List α) :
    x ∈ unique xs ↔ x ∈ xs := by
  induction xs with
  | nil => simp [unique]
  | cons y ys ih =>
    rw [unique]
    split
    · next h => simp [ih]; exact fun he => he ▸ h
    · simp [ih]

private theorem unique_nodup [DecidableEq α] (xs : List α) : (unique xs).Nodup := by
  induction xs with
  | nil => simp [unique]
  | cons y ys ih => rw [unique]; split <;> simp_all [mem_unique]

private def numeric : Test → Bool
  | .number .. => true
  | .fact _ => false

-- These lists are short. Structural recursion lets the kernel reduce concrete
-- arithmetic test cases directly with the ordinary decide tactic.
private def insertCut (n : Nat) : List Nat → List Nat
  | [] => [n]
  | m :: ms => if n < m then n :: m :: ms else
      if n = m then m :: ms else m :: insertCut n ms

private theorem mem_insertCut (x n : Nat) (ns : List Nat) :
    x ∈ insertCut n ns ↔ x = n ∨ x ∈ ns := by
  induction ns with
  | nil => simp [insertCut]
  | cons m ms ih =>
    rw [insertCut]
    split
    · simp
    · split
      · next h => simp [h]
      · simp [ih, or_left_comm]

private def ordered (ns : List Nat) := ns.foldr insertCut []

private theorem mem_ordered (x : Nat) (ns : List Nat) :
    x ∈ ordered ns ↔ x ∈ ns := by
  unfold ordered
  induction ns <;> simp_all [mem_insertCut]

private def domain (ts : List Test) : List Value :=
  (if ts.any (fun t => !numeric t) then [.yes, .no] else []) ++
  (if ts.any numeric then (ordered (cuts ts)).map Value.amount else [])

private def relevant (ts : List Test) (k : String) : List Test :=
  ts.filter fun t => t.label == k

private def search (ts : List Test) : List String → (Facts → Option Facts) → Option Facts
  | [], accept => accept []
  | k :: ks, accept => (domain (relevant ts k)).findSome? fun v =>
      search ts ks (fun rest => accept ((k, v) :: rest))

private def tests (need : List Group) (avoid : Exclusions) : List Test :=
  (need ++ avoid.flatten).flatMap Group.tests

private def accept (need : List Group) (avoid : Exclusions) (fs : Facts) : Option Facts :=
  if (need.all fun g => decide (g.eval fs = some true)) && valid avoid fs then some fs
  else none

def solve (need : List Group) (avoid : Exclusions) : Option Facts :=
  let ts := tests need avoid
  search ts (unique (ts.map Test.label)) (accept need avoid)

private theorem search_some (ts : List Test) (ks : List String) (f : Facts → Option Facts)
    (fs : Facts) (h : search ts ks f = some fs) : ∃ vs, f vs = some fs := by
  induction ks generalizing f with
  | nil => exact ⟨[], h⟩
  | cons k ks ih =>
    rw [search] at h
    obtain ⟨_, v, _, _, hv, _⟩ := List.findSome?_eq_some_iff.mp h
    obtain ⟨vs, he⟩ := ih _ hv
    exact ⟨(k, v) :: vs, he⟩

theorem solve_sound (need : List Group) (avoid : Exclusions) (fs : Facts)
    (h : solve need avoid = some fs) : (∀ g ∈ need, g.Holds fs) ∧ Valid avoid fs := by
  unfold solve at h
  obtain ⟨vs, he⟩ := search_some _ _ _ _ h
  simp [accept, Group.eval_iff, valid_iff] at he
  obtain ⟨ok, rfl⟩ := he
  exact ok

private theorem search_none (ts : List Test) (ks : List String) (f : Facts → Option Facts)
    (h : search ts ks f = none) (choose : String → Value)
    (ok : ∀ k ∈ ks, choose k ∈ domain (relevant ts k)) :
    f (ks.map fun k => (k, choose k)) = none := by
  induction ks generalizing f with
  | nil => exact h
  | cons k ks ih =>
    rw [search, List.findSome?_eq_none_iff] at h
    exact ih _ (h _ (ok k (by simp))) (fun k hk => ok k (by simp [hk]))

private def Preserves (ts : List Test) (v w : Value) : Prop :=
  ∀ t ∈ ts, ∀ b, t.eval v = some b → t.eval w = some b

private theorem representative (ts : List Test) (v : Value) (ne : ts ≠ []) :
    ∃ w ∈ domain ts, Preserves ts v w := by
  have existsValue : ∃ w ∈ domain ts, True := by
    obtain ⟨t, ht⟩ := List.exists_mem_of_ne_nil ts ne
    cases t with
    | fact l =>
      have hf : ts.any (fun t => !numeric t) = true :=
        List.any_eq_true.mpr ⟨_, ht, rfl⟩
      exact ⟨.yes, by simp [domain, hf], trivial⟩
    | number l op n =>
      have hn : ts.any numeric = true := List.any_eq_true.mpr ⟨_, ht, rfl⟩
      exact ⟨.amount 0, by simp [domain, hn, mem_ordered, cuts], trivial⟩
  obtain ⟨w, hw, _⟩ := existsValue
  by_cases known : ∃ t ∈ ts, ∃ b, t.eval v = some b
  · obtain ⟨t, ht, b, hb⟩ := known
    cases t with
    | fact l =>
      have hf : ts.any (fun t => !numeric t) = true :=
        List.any_eq_true.mpr ⟨_, ht, rfl⟩
      refine ⟨v, ?_, fun _ _ _ h => h⟩
      cases v <;> simp_all [domain, Test.eval]
    | number l op n =>
      have hn : ts.any numeric = true := List.any_eq_true.mpr ⟨_, ht, rfl⟩
      cases v with
      | amount x =>
        obtain ⟨y, hy, preserves⟩ := cuts_complete ts x
        refine ⟨.amount y, ?_, fun s hs c h => (preserves s hs).symm.trans h⟩
        simp [domain, hn, mem_ordered, hy]
      | _ => contradiction
  · exact ⟨w, hw, fun t ht b hb => False.elim (known ⟨t, ht, b, hb⟩)⟩

private theorem lookup_assign (ks : List String) (choose : String → Value)
    (k : String) (hk : k ∈ ks) :
    ((ks.map fun n => (n, choose n)).lookup k).getD .missing = choose k := by
  induction ks with
  | nil => contradiction
  | cons a as ih =>
    by_cases h : k = a
    · simp [h]
    · have diff : (k == a) = false := by simp [h]
      simp [List.lookup_cons, diff, ih (by simpa [h] using hk)]

private theorem preserve_group (ts : List Test) (fs vs : Facts)
    (h : ∀ t ∈ ts, ∀ b, t.eval ((fs.lookup t.label).getD .missing) = some b →
      t.eval ((vs.lookup t.label).getD .missing) = some b)
    (g : Group) (ht : ∀ t ∈ g.tests, t ∈ ts) (hg : g.Holds fs) : g.Holds vs := by
  unfold Group.Holds at hg ⊢
  split at hg <;> rename_i hp <;> simp only [hp, ↓reduceIte] at *
  · obtain ⟨t, hm, yes⟩ := hg
    exact ⟨t, hm, (Test.eval_iff ..).mp (h t (ht t hm) true ((Test.eval_iff ..).mpr yes))⟩
  · exact fun t hm => h t (ht t hm) false (hg t hm)

/-- Any witness, including one with unknown inputs or arbitrary natural numbers,
    induces a complete assignment in the finite search space. Only definite
    test answers used by the witness have to survive that completion. -/
theorem solve_complete (need : List Group) (avoid : Exclusions) (fs : Facts)
    (hg : ∀ g ∈ need, g.Holds fs) (hv : Valid avoid fs) :
    solve need avoid ≠ none := by
  classical
  let ts := tests need avoid
  let ks := unique (ts.map Test.label)
  have relevant_mem (t : Test) (ht : t ∈ ts) : t ∈ relevant ts t.label := by
    simp [relevant, ht]
  have label_mem (t : Test) (ht : t ∈ ts) : t.label ∈ ks :=
    (mem_unique ..).mpr (List.mem_map_of_mem ht)
  have pick (k : String) : ∃ v, k ∈ ks →
      v ∈ domain (relevant ts k) ∧ Preserves (relevant ts k) ((fs.lookup k).getD .missing) v := by
    by_cases hk : k ∈ ks
    · obtain ⟨t, ht, rfl⟩ := List.mem_map.mp ((mem_unique ..).mp hk)
      have ne : relevant ts t.label ≠ [] :=
        List.ne_nil_of_mem (relevant_mem t ht)
      obtain ⟨v, hm, hp⟩ := representative _ ((fs.lookup t.label).getD .missing) ne
      exact ⟨v, fun _ => ⟨hm, hp⟩⟩
    · exact ⟨.missing, fun h => False.elim (hk h)⟩
  let choose := fun k => Classical.choose (pick k)
  let vs : Facts := ks.map fun k => (k, choose k)
  have keep (t : Test) (ht : t ∈ ts) (b : Bool)
      (h : t.eval ((fs.lookup t.label).getD .missing) = some b) :
      t.eval ((vs.lookup t.label).getD .missing) = some b := by
    unfold vs
    rw [lookup_assign ks choose _ (label_mem t ht)]
    exact ((Classical.choose_spec (pick _) (label_mem t ht)).2) t (relevant_mem t ht) b h
  have sat : ∀ g ∈ need, g.Holds vs := by
    intro g hm
    apply preserve_group ts fs vs keep g _ (hg g hm)
    exact fun t ht => List.mem_flatMap.mpr ⟨g, List.mem_append_left _ hm, ht⟩
  have ok : Valid avoid vs := by
    constructor
    · simpa [vs, List.map_map, Function.comp_def] using unique_nodup (ts.map Test.label)
    · intro gs hm
      obtain ⟨g, hm', hh⟩ := hv.2 gs hm
      refine ⟨g, hm', preserve_group ts fs vs keep _ ?_ hh⟩
      intro t ht
      have mem : g ∈ avoid.flatten := List.mem_flatten.mpr ⟨gs, hm, hm'⟩
      refine List.mem_flatMap.mpr ⟨g, List.mem_append_right _ mem, ?_⟩
      cases g <;> exact ht
  intro hnone
  have bad : accept need avoid vs = none :=
    search_none ts ks (accept need avoid) hnone choose
      (fun k hk => (Classical.choose_spec (pick k) hk).1)
  simp [accept, Group.eval_iff, valid_iff, ok] at bad
  obtain ⟨g, hm, hn⟩ := bad
  exact hn (sat g hm)

theorem solve_none_iff (need : List Group) (avoid : Exclusions) :
    solve need avoid = none ↔ ¬ ∃ fs, (∀ g ∈ need, g.Holds fs) ∧ Valid avoid fs := by
  constructor
  · rintro h ⟨fs, hg, hv⟩
    exact solve_complete need avoid fs hg hv h
  · intro h
    cases hs : solve need avoid with
    | none => rfl
    | some fs => exact False.elim (h ⟨fs, solve_sound need avoid fs hs⟩)

end ShulchanAruch.Consistency
