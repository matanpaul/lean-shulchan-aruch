import ShulchanAruch.Research.Sukkah
import ShulchanAruch.Consistency.OCOutcomes
import ShulchanAruch.Consistency.Refinement

namespace ShulchanAruch.Consistency.Dimensions
open ShulchanAruch.Orach ShulchanAruch.Orach.Detail
open ShulchanAruch.Consistency.Refinement

set_option maxRecDepth 8192
set_option maxHeartbeats 8000000

private def model (s k : Nat) (cs : List Clause) :=
  project cs (ocProfile s k) (annotations s k)

private def kinds (s k : Nat) (m : Model) :=
  (audit "oc" s k m).findings.map Finding.kind

example : (kinds 15 5 (model 15 5 oc015_5)).contains "open_conflict" = true := by decide
example : (kinds 17 2 (model 17 2 oc017_2)).contains "conflict" = true := by decide
example : ((model 9 1 oc009_1).results.map Result.force) =
    [.duty, .duty, .duty, .duty] := by decide
example : ((model 9 1 oc009_1).results.map Result.grounds) =
    [[.torah], [.rabbinic], [.torah], [.torah]] := by decide
example : ((model 347 1 oc347_1).results.find? (·.source.row == 11)).map
    (fun r => (r.force, r.additional)) = some (.exemption, ["forbidden"]) := by decide

private def original := model 640 1 oc640_1
private def refined := refineSukkah original

example : (kinds 640 1 original).count "conflict" = 2 := by decide
example : kinds 640 1 refined = [] := by decide
example : (losses oc640_1 (ocProfile 640 1) refined).isEmpty = true := by decide

/-- Both assignments to the new fact are tested. An admissible original
    input has exactly one extension, including the three-way intersection. -/
private def agrees (i : Sukkah.Input) (e : Bool) : Bool :=
  let fs := (sukkah.label, if e then Value.yes else Value.no) :: i.facts
  let expected := i.woman || i.minor || (i.servant && !i.half)
  let ok := valid refined.profile.avoid fs
  let active := (refined.clauses.zip refined.results).filterMap fun (c, r) =>
    if accepts fs [c.guards] then some r.outcome else none
  ok == (!(i.woman && i.doubt) && e == expected) &&
    (!ok || match Sukkah.interpret i with
      | none => active.isEmpty
      | some result =>
        let target := if result.action == .sit then "required" else "exempt"
        active.eraseDups == [target])

example : Sukkah.allInputs.all (fun i => agrees i true && agrees i false) = true := by decide

/-- Check the exact boundary on each declared domain. No covered valuation
    may lie inside the hole, and no uncovered valuation may lie outside. -/
private def exactGap (m : Model) (hole : List Group) : Bool := Id.run do
  let [q] := m.profile.questions | return false
  let arms := (answers m q.reading q.issue).map Prod.snd
  let withinHole := q.domain ++ hole
  return (solve withinHole m.profile.avoid).isSome &&
    arms.all (fun arm => (solve (withinHole ++ arm) m.profile.avoid).isNone) &&
    (solve q.domain (m.profile.avoid ++ arms ++ [hole])).isNone

example : exactGap (model 55 22 oc055_22)
    [.anyOf [.number "חסרים למניין" .ge 5], .anyOf [.fact "מנהג קבוע ומפורסם לכוף"]] =
    true := by decide
example : exactGap (model 345 10 oc345_10)
    [.anyOf [.number "גובה" .eq 9], .noneOf [.fact "רבים מכתפים"]] = true := by decide
example : exactGap (model 345 11 oc345_11)
    [.anyOf [.number "עומק" .ge 10], .noneOf [.number "ריבוע" .ge 4]] = true := by decide

end ShulchanAruch.Consistency.Dimensions
