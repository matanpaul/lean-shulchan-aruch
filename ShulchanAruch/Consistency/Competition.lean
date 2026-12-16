import ShulchanAruch.Consistency.Proofs

/-! Comparisons on the intersection of two source guards. Each reading
    qualifies the answers locally and leaves other cases unchanged. -/
namespace ShulchanAruch.Consistency.Competition
open ShulchanAruch.Orach ShulchanAruch.Orach.Detail

/-- Disjunction of conjunctions. The empty disjunction is false. -/
abbrev Formula := List (List Group)

structure Reading where
  author : String
  sources : List String
  basis : String
  left : Formula
  right : Formula

structure Domain where
  need : List Group
  avoid : Exclusions
  other : Formula
  deriving Inhabited

/-- Only distinct answers are additional alternatives. A duplicate row
    expressing the same answer is subject to the same local qualification. -/
def domain? (cs : List Clause) (p : Profile) (a b : Nat) (extra : List Group)
    (invalid : Exclusions) : Option Domain := do
  guard (0 < a && a < b)
  let l ← cs[a-1]?
  let r ← cs[b-1]?
  let x ← p.tags.find? (·.row == a)
  let y ← p.tags.find? (·.row == b)
  guard (l.role.operational && r.role.operational && !l.guards.isEmpty && !r.guards.isEmpty)
  guard (x.issue == y.issue && x.reading == y.reading && x.result != y.result)
  let rest := p.tags.filterMap fun t => do
    guard (t.issue == x.issue && t.reading == x.reading &&
      t.result != x.result && t.result != y.result)
    let c ← cs[t.row-1]?
    guard (c.role.operational && !c.guards.isEmpty)
    return c.guards
  return ⟨l.guards ++ r.guards ++ extra, p.avoid ++ invalid, rest⟩

/-- Each rejected conjunction requires an explicitly false group. -/
def possible (d : Domain) (x y : Formula) (reject : Formula) : Bool :=
  x.any fun a => y.any fun b =>
    (solve (d.need ++ a ++ b) (d.avoid ++ reject)).isSome

theorem possible_iff (d : Domain) (x y reject : Formula) :
    possible d x y reject = true ↔
    ∃ a ∈ x, ∃ b ∈ y, ∃ fs, (∀ g ∈ d.need ++ a ++ b, g.Holds fs) ∧
      Valid (d.avoid ++ reject) fs := by
  simp only [possible, List.any_eq_true, Option.isSome_iff_ne_none, ne_eq,
    solve_none_iff, Classical.not_not]

structure Findings where
  leftOnly : Bool
  rightOnly : Bool
  both : Bool
  neither : Bool
  gap : Bool
  withOther : Bool
  deriving DecidableEq, Repr

def audit (d : Domain) (r : Reading) : Findings :=
  ⟨possible d r.left [[]] (r.right ++ d.other),
   possible d r.right [[]] (r.left ++ d.other),
   possible d r.left r.right [],
   possible d [[]] [[]] (r.left ++ r.right),
   possible d [[]] [[]] (r.left ++ r.right ++ d.other),
   possible d (r.left ++ r.right) d.other []⟩

private def combine (x y : Formula) : Formula :=
  x.flatMap fun a => y.map (a ++ ·)

/-- On a triple intersection each answer must survive both local comparisons.
    The three inputs are AB, AC and BC in that order. -/
def joint (d : Domain) (ab ac bc : Reading) : Option Findings := do
  let [third] := d.other | none
  let allThree := { d with need := d.need ++ third, other := combine ac.right bc.right }
  guard (possible allThree [[]] [[]] [])
  return audit allThree { ab with left := combine ab.left ac.left, right := combine ab.right bc.left }

/-- The same valuation must select opposite, unique answers. -/
def opposed (d : Domain) (x y : Reading) : Bool :=
  possible d x.left y.right (x.right ++ y.left ++ d.other) ||
  possible d x.right y.left (x.left ++ y.right ++ d.other)

/-- Directed comparison on the scenario documented in the sources. -/
def distinguished (d : Domain) (x y : Reading) (scenario : List Group) : Bool :=
  possible { d with need := d.need ++ scenario } x.left y.right (x.right ++ y.left ++ d.other)

theorem noOverlap_iff (d : Domain) (r : Reading) :
    (audit d r).both = false ↔ ¬∃ a ∈ r.left, ∃ b ∈ r.right, ∃ fs,
      (∀ g ∈ d.need ++ a ++ b, g.Holds fs) ∧ Valid d.avoid fs := by
  simp only [audit, Bool.eq_false_iff, ne_eq, possible_iff, List.append_nil]

theorem noGap_iff (d : Domain) (r : Reading) :
    (audit d r).gap = false ↔ ¬∃ fs, (∀ g ∈ d.need, g.Holds fs) ∧
      Valid (d.avoid ++ (r.left ++ r.right ++ d.other)) fs := by
  simp [audit, possible, solve_none_iff]

private def flag : Formula := [[.anyOf [.fact "x"]]]
private def neg : Formula := [[.noneOf [.fact "x"]]]
private def demo : Domain := ⟨[], [], []⟩
private def splitCase : Reading := ⟨"test", [], "", flag, neg⟩
example : audit demo splitCase = ⟨true, true, false, false, false, false⟩ := by decide
example : opposed demo splitCase splitCase = false := by decide
example : opposed demo splitCase { splitCase with left := neg, right := flag } = true := by decide
example : (audit demo { splitCase with right := [] }).gap = true := by decide
example : (audit { demo with other := neg } { splitCase with right := [] }).gap = false := by decide

end ShulchanAruch.Consistency.Competition
