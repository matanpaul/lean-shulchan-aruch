import ShulchanAruch.Consistency.Search

/-! Book-independent scan. A section owns its labels and mutually exclusive
    results. Never interpret a different Hebrew string as a logical negation. -/
namespace ShulchanAruch.Consistency
open ShulchanAruch.Orach ShulchanAruch.Orach.Detail

structure Tag where
  row : Nat
  reading : String
  issue : String
  result : String

structure Question where
  issue : String
  reading : String
  domain : List Group

structure Profile where
  tags : List Tag := []
  avoid : Exclusions := []
  questions : List Question := []
  deriving Inhabited

structure Volume where
  code : String
  chapters : List (List (List Clause))
  profile : Nat → Nat → Profile

/-- Unlike a complete witness, an interactive partial input may leave an
    exclusion undecided. Only a fully established forbidden combination fails. -/
def violates (xs : Exclusions) (fs : Facts) : Bool :=
  xs.any fun gs => gs.all fun g => decide (g.eval fs = some true)

theorem violates_iff (xs : Exclusions) (fs : Facts) :
    violates xs fs = true ↔ ∃ gs ∈ xs, ∀ g ∈ gs, g.Holds fs := by
  simp [violates, Group.eval_iff]

structure Finding where
  kind : String
  rows : List Nat
  facts : Option Facts
  issue : String := ""
  reading : String := ""

structure Audit where
  operational : Nat := 0
  guarded : Nat := 0
  tagged : Nat := 0
  pairs : Nat := 0
  overlaps : Nat := 0
  comparablePairs : Nat := 0
  findings : List Finding := []

private def attach (book : String) (s k : Nat) (p : Profile) (c : Clause) (row : Nat) : Entry :=
  let t := (p.tags.find? (·.row == row)).getD ⟨row, "", "", ""⟩
  ⟨book, s, k, row, t.reading, t.issue, t.result, c⟩

private def Audit.record (r : Audit) (f : Finding) : Audit :=
  { r with findings := f :: r.findings }

def coactive (a b : Entry) (xs : Exclusions) : Option Facts :=
  solve (a.clause.guards ++ b.clause.guards) xs

/-- Matching effects alone are insufficient for redundancy. Check implication
    by searching for an input supporting one guard and refuting the other. -/
private def duplicateKind (a b : Entry) (xs : Exclusions) : Option (String × List Nat) := do
  guard (a.clause.outcome == b.clause.outcome && a.clause.layer == b.clause.layer &&
    a.clause.role == b.clause.role && a.reading == b.reading && a.issue == b.issue &&
    a.result == b.result)
  let ab := (solve a.clause.guards (b.clause.guards :: xs)).isNone
  let ba := (solve b.clause.guards (a.clause.guards :: xs)).isNone
  if ab && ba then return ("equivalent", [a.row, b.row])
  if ab then return ("subsumed", [a.row, b.row])
  if ba then return ("subsumed", [b.row, a.row])
  none

private def comparePair (a b : Entry) (xs : Exclusions) (r : Audit) : Audit := Id.run do
  let check := !a.issue.isEmpty && a.issue == b.issue && a.result != b.result
  let contextual := a.clause.guards.isEmpty || b.clause.guards.isEmpty
  let mut r := { r with pairs := r.pairs+1,
                        comparablePairs := r.comparablePairs + (if check then 1 else 0) }
  let rows := [a.row, b.row]
  match coactive a b xs with
  | some fs =>
    r := { r with overlaps := r.overlaps + 1 }
    if check then
      if conflict a b xs fs then
        let kind := if contextual then "context_conflict" else "conflict"
        return r.record ⟨kind, rows, some fs, a.issue, a.reading⟩
      if divergence a b xs fs then
        let kind := if contextual then "context_divergence" else "divergence"
        return r.record ⟨kind, rows, some fs, a.issue, ""⟩
    if contextual then return r
    if let some (kind, ids) := duplicateKind a b xs then
      return r.record ⟨kind, ids, some fs, a.issue, a.reading⟩
  | none =>
    if check && !xs.isEmpty then
      if let some fs := coactive a b [] then
        if overlap a b [] fs && violates xs fs then
          return r.record ⟨"excluded", rows, some fs, a.issue, ""⟩
  return r

def scan (book : String) (s k : Nat) (cs : List Clause) (p : Profile) : Audit := Id.run do
  let mut r : Audit := {}
  let mut prev : List Entry := []
  for (c, row) in cs.zipIdx 1 do
    if !c.role.operational then continue
    r := { r with operational := r.operational+1 }
    let a := attach book s k p c row
    if !a.issue.isEmpty then r := { r with tagged := r.tagged+1 }
    if (solve c.guards p.avoid).isNone then
      r := r.record ⟨"unreachable", [row], none, a.issue, a.reading⟩
    if c.guards.isEmpty && a.issue.isEmpty then continue
    if !c.guards.isEmpty then r := { r with guarded := r.guarded+1 }
    for b in prev do
      r := comparePair b a p.avoid r
    prev := a :: prev
  for q in p.questions do
    -- A context-only row must never discharge a coverage obligation.
    let arms := prev.reverse.filter fun e =>
      !e.clause.guards.isEmpty && e.issue == q.issue && e.reading == q.reading
    let ids := arms.map (·.row)
    if arms.isEmpty || (solve q.domain p.avoid).isNone then
      r := r.record ⟨"invalid_domain", ids, none, q.issue, q.reading⟩
    else if let some fs := solve q.domain (p.avoid ++ arms.map (·.clause.guards)) then
      r := r.record ⟨"gap", ids, some fs, q.issue, q.reading⟩
  return { r with findings := r.findings.reverse }

end ShulchanAruch.Consistency
