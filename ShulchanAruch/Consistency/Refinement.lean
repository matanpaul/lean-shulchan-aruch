import ShulchanAruch.Consistency.ComparisonCases

/-! Revisit specific intersections without changing the baseline or the first readings. -/
namespace ShulchanAruch.Consistency.Refinement
open ShulchanAruch.Orach ShulchanAruch.Orach.Detail
open ShulchanAruch.Consistency.Competition

inductive Kind where
  | answer | inference | referral | disputed | pending
  deriving DecidableEq, Repr

structure Path where
  whenTrue : Formula
  kind : Kind
  result : String

/-- Restrict the supplemental table to precisely the old hole. -/
def onGap (d : Domain) (r : Reading) : Domain :=
  { d with avoid := d.avoid ++ (r.left ++ r.right ++ d.other) }

theorem hasGap_iff (d : Domain) (r : Reading) :
    possible (onGap d r) [[]] [[]] [] = (audit d r).gap := by
  simp [onGap, possible, audit]

def separate (d : Domain) : List Path → Bool
  | [] => true
  | p :: ps => !(possible d p.whenTrue (ps.flatMap Path.whenTrue) []) && separate d ps

/-- Disjoint, exhaustive classification. Reachability is checked separately. -/
def partitioned (d : Domain) (ps : List Path) : Bool :=
  separate d ps && !(possible d [[]] [[]] (ps.flatMap Path.whenTrue))

def live (d : Domain) (ps : List Path) : List Bool :=
  ps.map fun p => possible d p.whenTrue [[]] []

def decisions (ps : List Path) (mask : List Bool) : Bool :=
  mask.any id && (ps.zip mask).all fun (p, on) =>
    !on || decide (p.kind = .answer ∨ p.kind = .inference)

def decisive (d : Domain) (ps : List Path) : Bool :=
  partitioned d ps && decisions ps (live d ps)

theorem exhaustive (d : Domain) (ps : List Path) (h : partitioned d ps = true) :
    ¬∃ fs, (∀ g ∈ d.need, g.Holds fs) ∧ Valid (d.avoid ++ ps.flatMap Path.whenTrue) fs := by
  have e := (Bool.and_eq_true _ _).mp h |>.2
  simpa [possible, solve_none_iff] using e

def accepts (fs : Facts) (f : Formula) : Bool :=
  f.any fun gs => gs.all fun g => decide (g.eval fs = some true)

/-- Return an annotated finding only inside the requested domain. A partial
    valuation has to establish the positive guards and refute exclusions. -/
def lookupPath (d : Domain) (ps : List Path) (fs : Facts) : Option Path := do
  guard (valid d.avoid fs && accepts fs [d.need])
  let [p] := ps.filter (fun p => accepts fs p.whenTrue) | none
  return p

/-- Never substitute a referral or an open question for a substantive answer. -/
def supplement (d : Domain) (r : Reading) (ps : List Path) (fs : Facts) : Option String := do
  let p ← lookupPath (onGap d r) ps fs
  guard (p.kind = .answer ∨ p.kind = .inference)
  return p.result

theorem only_in_gap (d : Domain) (r : Reading) (ps : List Path) (fs : Facts)
    (h : (supplement d r ps fs).isSome = true) :
    Valid (d.avoid ++ (r.left ++ r.right ++ d.other)) fs ∧
      ∀ g ∈ d.need, g.Holds fs := by
  by_cases ok : (valid (onGap d r).avoid fs && accepts fs [(onGap d r).need]) = true
  · simpa [onGap, valid_iff, accepts, Group.eval_iff] using ok
  · have no : lookupPath (onGap d r) ps fs = none := by simp [lookupPath, guard, ok]
    simp [supplement, no] at h

/-- Drop irrelevant *requirements* for negative proofs only. Any witness for
    the original query would also witness the weaker one. -/
def relax (d : Domain) (keep : List String) : Domain :=
  { d with need := d.need.filter (fun g => g.tests.any fun t => keep.contains t.label) }

theorem impossible (d : Domain) (keep : List String) (x y z : Formula)
    (h : possible (relax d keep) x y z = false) : possible d x y z = false := by
  rw [Bool.eq_false_iff, ne_eq, possible_iff] at h ⊢
  rintro ⟨a, ha, b, hb, fs, hg, hv⟩
  apply h
  refine ⟨a, ha, b, hb, fs, ?_, hv⟩
  intro g hm
  apply hg
  simp only [relax, List.mem_append, List.mem_filter] at hm ⊢
  rcases hm with ((⟨h₁, _⟩ | h₂) | h₃)
  · exact .inl (.inl h₁)
  · exact .inl (.inr h₂)
  · exact .inr h₃

theorem separated (d : Domain) (keep : List String) (ps : List Path)
    (h : separate (relax d keep) ps = true) : separate d ps = true := by
  induction ps with
  | nil => rfl
  | cons p ps ih =>
    simp only [separate, Bool.and_eq_true, Bool.not_eq_true'] at h ⊢
    exact ⟨impossible d keep _ _ _ h.1, ih h.2⟩

theorem partition_of_relax (d : Domain) (ps : List Path)
    (h : partitioned (relax d []) ps = true) : partitioned d ps = true := by
  simp only [partitioned, Bool.and_eq_true, Bool.not_eq_true'] at h ⊢
  exact ⟨separated d [] ps h.1, impossible d [] _ _ _ h.2⟩

def evidence (d : Domain) (p : Path) (fs : Facts) : Bool :=
  valid d.avoid fs && accepts fs [d.need] && accepts fs p.whenTrue

theorem reachable (d : Domain) (p : Path) (fs : Facts)
    (h : evidence d p fs = true) : possible d p.whenTrue [[]] [] = true := by
  simp [evidence, accepts, valid_iff, Group.eval_iff] at h
  obtain ⟨⟨hv, hn⟩, a, ha, hg⟩ := h
  rw [possible_iff]
  refine ⟨a, ha, [], by simp, fs, ?_, by simpa using hv⟩
  simp only [List.append_nil, List.mem_append]
  exact fun g hm => hm.elim (hn g) (hg g)

def verify (d : Domain) (keep : List String) : List Path → List (Option Facts) → Bool
  | [], [] => true
  | p :: ps, some fs :: ws => evidence d p fs && verify d keep ps ws
  | p :: ps, none :: ws =>
    !(possible (relax d keep) p.whenTrue [[]] []) && verify d keep ps ws
  | _, _ => false

theorem verified (d : Domain) (keep : List String) (ps : List Path) (ws : List (Option Facts))
    (h : verify d keep ps ws = true) : live d ps = ws.map Option.isSome := by
  induction ps generalizing ws with
  | nil => cases ws <;> simp_all [verify, live]
  | cons p ps ih =>
    cases ws with
    | nil => simp [verify] at h
    | cons w ws =>
      cases w with
      | none =>
        simp only [verify, Bool.and_eq_true, Bool.not_eq_true'] at h
        change possible d p.whenTrue [[]] [] :: live d ps = false :: ws.map Option.isSome
        rw [impossible d keep _ _ _ h.1, ih ws h.2]
      | some fs =>
        simp only [verify, Bool.and_eq_true] at h
        change possible d p.whenTrue [[]] [] :: live d ps = true :: ws.map Option.isSome
        rw [reachable d p fs h.1, ih ws h.2]

namespace Sukkah

structure Input where
  woman : Bool
  servant : Bool
  minor : Bool
  doubt : Bool
  half : Bool
  deriving Repr

def Input.facts (i : Input) : Facts :=
  let bit := fun (b : Bool) => if b then Value.yes else Value.no
  [("נשים", bit i.woman), ("עבדים", bit i.servant), ("קטנים", bit i.minor),
   ("טומטום ואנדרוגינוס", bit i.doubt), ("וכן מי שחציו עבד וחציו בן חורין", bit i.half),
   ("הדיון בישיבה בסוכה בלבד", .yes)]

inductive Action where
  | exempt | sit
  deriving DecidableEq, Repr

structure Conclusion where
  action : Action
  dueToDoubt : Bool
  freeSide : Bool
  deriving DecidableEq, Repr

/-- Only OC 640:1. No decision on blessing, education or persons outside the rows. -/
def interpret (i : Input) : Option Conclusion :=
  if i.woman && i.doubt then none
  else if i.woman || i.minor || (i.servant && !i.half) then some ⟨.exempt, false, false⟩
  else if i.doubt || i.half then some ⟨.sit, i.doubt, i.half⟩
  else none

/-- Check every applicable pair for each row, including the third row. -/
def survivors (cs : List Clause) (ab ac bc : Reading) (fs : Facts) :
    Bool × Bool × Bool :=
  let active := fun (j : Nat) => ((cs[j]?).map fun c => accepts fs [c.guards]).getD false
  let a := active 0
  let b := active 1
  let c := active 2
  (a && (!b || accepts fs ab.left) && (!c || accepts fs ac.left),
   b && (!a || accepts fs ab.right) && (!c || accepts fs bc.left),
   c && (!a || accepts fs ac.right) && (!b || accepts fs bc.right))

def allInputs : List Input :=
  [false, true].flatMap fun w => [false, true].flatMap fun s =>
  [false, true].flatMap fun m => [false, true].flatMap fun d =>
  [false, true].map fun h => ⟨w, s, m, d, h⟩

def check (cs : List Clause) (i : Input) : Bool :=
  let fs := i.facts
  let raw := cs.map fun c => accepts fs [c.guards]
  let (ka, kb, kc) := survivors cs p640_1_1_2_kaf p640_1_1_3_kaf p640_1_2_3_kaf fs
  let (sa, sb, sc) := survivors cs p640_1_1_2_sah p640_1_1_3_sah p640_1_2_3_sah fs
  -- HaRav projection retains the doubt row alone when both grounds apply.
  let agree := ka == sa && kb == sb && sc == (kc && !kb)
  raw == [i.woman || i.servant || i.minor, i.doubt, i.half] &&
    if i.woman && i.doubt then (interpret i).isNone
    else agree && match interpret i with
    | none => !(raw.contains true)
    | some ⟨.exempt, _, _⟩ => ka && !kb && !kc
    | some ⟨.sit, d, h⟩ => !ka && (kb || kc) && d == kb && h == kc && (sb || sc)

set_option maxHeartbeats 6000000
open ShulchanAruch.Consistency.Commentary

example : allInputs.length = 32 := by decide
example : allInputs.all (check oc640_1) = true := by decide
example : allInputs.all (check variant640_1) = true := by decide

theorem independentExemption (i : Input) (h : i.minor = true) (v : (i.woman && i.doubt) = false) :
    interpret i = some ⟨.exempt, false, false⟩ := by
  simp [interpret, h, v]

theorem mixedAdult (s : Bool) :
    interpret ⟨false, s, false, true, true⟩ = some ⟨.sit, true, true⟩ := by
  cases s <;> decide

end Sukkah
end ShulchanAruch.Consistency.Refinement
