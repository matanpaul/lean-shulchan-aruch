import ShulchanAruch.Consistency.Registry

/-! Parallel view of a volume. Retain the question, original outcome and
    provenance when comparing determinate answers. -/
namespace ShulchanAruch.Consistency.Dimensions
open ShulchanAruch.Orach ShulchanAruch.Orach.Detail

inductive Ground where
  | doubt | precaution | education | torah | rabbinic | custom | preference | freeSide
  deriving DecidableEq, Repr

structure Annotation where
  row : Nat
  outcome : String
  grounds : List Ground
  additional : List String

structure Result where
  source : Tag
  outcome : String
  grounds : List Ground
  additional : List String

def Result.decided (r : Result) : Bool := r.outcome != "uncertain"

/-- Keep force distinct from authority and from the local issue. In
    particular, exemption from liability does not authorize an act. -/
inductive Force where
  | duty | prohibition | permission | exemption | liability | preference
  | practice | openQuestion | determination
  deriving DecidableEq, Repr

def Result.force (r : Result) : Force :=
  match r.outcome with
  | "required" => .duty
  | "forbidden" => .prohibition
  | "permitted" => .permission
  | "exempt" => .exemption
  | "liable" => .liability
  | "preferred" => .preference
  | "practiced" | "avoided" => .practice
  | "uncertain" => .openQuestion
  | _ => .determination

def interpret (t : Tag) (role : Role) (notes : List Annotation) : Result :=
  let a := (notes.find? (·.row == t.row)).getD ⟨t.row, t.result, [], []⟩
  let custom := role == .custom || ["practiced", "avoided"].contains t.result
  let preference := role == .preference || a.outcome == "preferred"
  let doubt := role == .doubt || t.result == "uncertain"
  let gs := (a.grounds ++ (if custom then [Ground.custom] else []) ++
    (if preference then [Ground.preference] else []) ++ (if doubt then [Ground.doubt] else [])).eraseDups
  ⟨t, a.outcome, gs, a.additional⟩

theorem unchanged (t : Tag) (role : Role) :
    (interpret t role []).outcome = t.result := by rfl

structure Model where
  clauses : List Clause
  profile : Profile
  results : List Result

def project (cs : List Clause) (p : Profile) (notes : List Annotation) : Model :=
  let rs := p.tags.map fun t =>
    interpret t (((cs[t.row-1]?).map Clause.role).getD .rule) notes
  let ts := rs.map fun r => { r.source with result := r.outcome }
  ⟨cs, {p with tags := ts}, rs⟩

/-- A reason for removing one exemption never removes the other grounds. -/
structure Priority where
  exempt : Nat
  duties : List Nat
  absolute : List String
  defeasible : String
  exception : String
  label : String

private def yes (labels : List String) := Group.anyOf (labels.map Test.fact)
private def no (labels : List String) := Group.noneOf (labels.map Test.fact)

/-- E iff A or (S and not H). Require both directions so the solver cannot
    choose a new exemption independently. -/
def Priority.constraints (p : Priority) : Exclusions :=
  [[yes [p.label], no (p.defeasible :: p.absolute)],
   [yes [p.label], no p.absolute, yes [p.exception]],
   [no [p.label], yes p.absolute],
   [no [p.label], yes [p.defeasible], no [p.exception]]]

def applyPriority (m : Model) (p : Priority) : Model :=
  let cs := (m.clauses.zipIdx 1).map fun (c, j) =>
    if j == p.exempt then {c with guards := c.guards ++ [yes [p.label]]}
    else if p.duties.contains j then {c with guards := c.guards ++ [no [p.label]]}
    else c
  {m with clauses := cs, profile := {m.profile with avoid := m.profile.avoid ++ p.constraints}}

def sukkah : Priority :=
  ⟨1, [2, 3], ["נשים", "קטנים"], "עבדים", "וכן מי שחציו עבד וחציו בן חורין",
   "פטור עצמאי מישיבה בסוכה"⟩

def refineSukkah (m : Model) : Model :=
  let m := applyPriority m sukkah
  let q : Question := ⟨"sukkah", "main", [yes ["נשים", "קטנים", "עבדים",
    "טומטום ואנדרוגינוס", "וכן מי שחציו עבד וחציו בן חורין"]]⟩
  let bad := [[yes ["נשים"], yes ["טומטום ואנדרוגינוס"]]]
  let prof := {m.profile with questions := m.profile.questions ++ [q], avoid := m.profile.avoid ++ bad}
  {m with profile := prof}

/-- Questions are visible, but a conflict requires two answers. -/
def openPair (m : Model) (f : Finding) : Bool :=
  ["conflict", "context_conflict", "divergence", "context_divergence"].contains f.kind &&
    m.results.any fun r => !r.decided && f.rows.contains r.source.row

def guarded (cs : List Clause) (ts : List Tag) (reading issue : String) :
    List (Nat × List Group) :=
  ts.filterMap fun t => do
    guard (t.issue == issue && t.reading == reading)
    let c ← cs[t.row-1]?
    guard (!c.guards.isEmpty && c.role.operational)
    return (t.row, c.guards)

def answers (m : Model) (reading issue : String) :=
  guarded m.clauses (m.profile.tags.filter (·.result != "uncertain")) reading issue

deriving instance DecidableEq for Test
deriving instance DecidableEq for Group

theorem unchanged_arm (gs : List Group) (arms : Exclusions) (bad : Exclusions)
    (h : gs ∈ arms) : solve gs (bad ++ arms) = none := by
  rw [solve_none_iff]
  rintro ⟨fs, hh, hv⟩
  exact no_forbidden_witness _ fs ((valid_iff _ _).mpr hv) (List.mem_append_right _ h) hh

/-- For every originally guarded question ask whether an input that elicited
    a response now has no determinate answer. This is relative coverage. -/
def losses (cs : List Clause) (p : Profile) (m : Model) : List Finding := Id.run do
  let mut out := []
  for (reading, issue) in (p.tags.map (fun t => (t.reading, t.issue))).eraseDups do
    let before := guarded cs p.tags reading issue
    let after := (answers m reading issue).map Prod.snd
    for (j, gs) in before do
      if gs ∈ after then continue
      if let some fs := solve gs (m.profile.avoid ++ after) then
        out := Finding.mk "no_answer" [j] (some fs) issue reading :: out
        break
  return out.reverse

/-- Standard pair scan, with a separate test for coverage by determinate
    answers. Context-only rows are not eligible in either coverage test. -/
def audit (book : String) (s k : Nat) (m : Model) : Audit := Id.run do
  let report := scan book s k m.clauses {m.profile with questions := []}
  let mut fs := report.findings.map fun f =>
    if openPair m f then { f with kind := "open_" ++ f.kind } else f
  for q in m.profile.questions do
    let arms := answers m q.reading q.issue
    let ids := arms.map Prod.fst
    if (solve q.domain m.profile.avoid).isNone then
      fs := fs ++ [⟨"invalid_domain", ids, none, q.issue, q.reading⟩]
    else if let some witness := solve q.domain (m.profile.avoid ++ arms.map Prod.snd) then
      fs := fs ++ [⟨"gap", ids, some witness, q.issue, q.reading⟩]
  return {report with findings := fs}

end ShulchanAruch.Consistency.Dimensions
