import ShulchanAruch.Consistency.OCOutcomes
import ShulchanAruch.Consistency.Competition

/-! This optional layer imports the source model in one direction. No
    external view is a Clause, a source Tag or an override in the registry. -/
namespace ShulchanAruch.External
open ShulchanAruch.Orach ShulchanAruch.Orach.Detail
open ShulchanAruch.Consistency ShulchanAruch.Consistency.Dimensions
open ShulchanAruch.Consistency.Competition

inductive Status where
  | answer | advice | scope | unresolved
  deriving DecidableEq, Repr

inductive Attribution where
  | direct | reported | inference
  deriving DecidableEq, Repr

structure View where
  authority : String
  citations : List String
  attribution : Attribution
  target : String
  status : Status
  conclusion : String
  conditions : Formula

/-- A parallel passage is evidence for investigation, never an automatic rule. -/
structure CrossReference where
  siman : Nat
  seif : Nat
  note : String

structure Study where
  siman : Nat
  seif : Nat
  reading : String
  issue : String
  parallels : List CrossReference
  views : List View

structure Region where
  triggers : Formula
  excluded : Exclusions

/-- Restrict every view to a *guarded*, unanswered input in this precise
    reading. Include all trigger rows, not just the first witness in a scan. -/
def region (m : Model) (reading issue : String) : Region :=
  let questions := m.profile.tags.filter (·.result == "uncertain")
  ⟨(guarded m.clauses questions reading issue).map Prod.snd,
   m.profile.avoid ++ (answers m reading issue).map Prod.snd⟩

def ocRegion (q : Study) (cs : List Clause) : Region :=
  let m := project cs (ocProfile q.siman q.seif) (annotations q.siman q.seif)
  region m q.reading q.issue

def asserted (v : View) : Bool := decide (v.status = .answer ∧ v.target = "question")

def accepts (fs : Facts) (f : Formula) : Bool :=
  f.any fun gs => gs.all fun g => decide (g.eval fs = some true)

def lookupViews (d : Region) (vs : List View) (fs : Facts) : List View :=
  if accepts fs d.triggers && valid d.excluded fs then
    vs.filter (fun v => asserted v && accepts fs v.conditions)
  else []

theorem external_only (m : Model) (r i : String) (vs : List View) (fs : Facts)
    (v : View) (h : v ∈ lookupViews (region m r i) vs fs) :
    v ∈ vs ∧ (v.status = .answer ∧ v.target = "question") ∧ accepts fs v.conditions = true ∧
    accepts fs (region m r i).triggers = true ∧
    ∀ a ∈ answers m r i, ¬∀ g ∈ a.2, g.Holds fs := by
  unfold lookupViews at h
  split at h
  · rename_i ok
    have validInput := (Bool.and_eq_true _ _).mp ok
    simp only [List.mem_filter, Bool.and_eq_true, asserted, decide_eq_true_eq] at h
    refine ⟨h.1, h.2.1, h.2.2, validInput.1, ?_⟩
    intro a ha
    apply no_forbidden_witness _ fs validInput.2
    exact List.mem_append_right _ (List.mem_map.mpr ⟨a, ha, rfl⟩)
  · simp at h

def feasible (d : Region) (extra reject : Formula) : Bool :=
  possible ⟨[], d.excluded, []⟩ d.triggers extra reject

theorem feasible_iff (d : Region) (extra reject : Formula) :
    feasible d extra reject = true ↔
      ∃ q ∈ d.triggers, ∃ a ∈ extra, ∃ fs,
        (∀ g ∈ q ++ a, g.Holds fs) ∧ Valid (d.excluded ++ reject) fs := by
  simp only [feasible, possible_iff, List.nil_append]

def combine (x y : Formula) : Formula :=
  x.flatMap fun a => y.map (a ++ ·)

/-- Simultaneous answers with opposite outcomes require a shared witness. -/
def opposed (d : Region) (v w : View) : Bool :=
  decide (v.status = .answer ∧ w.status = .answer) && v.target == w.target &&
    v.conclusion != w.conclusion &&
    feasible d (combine v.conditions w.conditions) []

def residual (d : Region) (vs : List View) : Bool :=
  feasible d [[]] ((vs.filter asserted).flatMap View.conditions)

/-- The index is one-based in both the TSV report and the Lean examples. -/
def oppositions (d : Region) : List View → Nat → List (Nat × Nat)
  | [], _ => []
  | v :: vs, n =>
    ((vs.zipIdx (n+1)).filterMap fun (w, j) =>
      if opposed d v w then some (n, j) else none) ++ oppositions d vs (n+1)

structure Findings where
  nonempty : Bool
  reachable : List Bool
  uncovered : Bool
  opposedPairs : List (Nat × Nat)
  singleAuthorCoverage : List String
  deriving DecidableEq, Repr

def audit (d : Region) (vs : List View) : Findings :=
  let active := feasible d [[]] []
  let authors := (vs.map View.authority).eraseDups
  let full := authors.filter fun a =>
    let own := vs.filter (fun v => v.authority == a && asserted v)
    active && !residual d own && (oppositions d own 1).isEmpty
  ⟨active, vs.map (fun v => feasible d v.conditions []), residual d vs,
    oppositions d vs 1, full⟩

theorem uncovered_iff (d : Region) (vs : List View) :
    (audit d vs).uncovered = true ↔
      ∃ q ∈ d.triggers, ∃ fs, (∀ g ∈ q, g.Holds fs) ∧
        Valid (d.excluded ++ (vs.filter asserted).flatMap View.conditions) fs := by
  simp [audit, residual, feasible_iff]

end ShulchanAruch.External
