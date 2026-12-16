import ShulchanAruch.Research.Sukkah
import ShulchanAruch.Research.Quarantine
import ShulchanAruch.Research.Adjudicated
import Lean.Data.Json
import ShulchanAruch.Consistency.OCOutcomes

open Lean ShulchanAruch.Consistency ShulchanAruch.Orach
open ShulchanAruch.Consistency.Dimensions

private def factJson (fact : String × Value) : String × Json :=
  (fact.1, match fact.2 with
    | .yes => toJson true | .no => toJson false | .amount n => toJson n | .missing => .null)

private def findingJson (f : Finding) : Json :=
  Json.mkObj [("kind", toJson f.kind), ("rows", toJson f.rows),
    ("issue", toJson f.issue), ("reading", toJson f.reading),
    ("facts", match f.facts with
      | none => .null
      | some fs => Json.mkObj (fs.map factJson))]

private def groundName : Ground → String
  | .doubt => "doubt" | .precaution => "precaution" | .education => "education"
  | .torah => "torah" | .rabbinic => "rabbinic" | .custom => "custom"
  | .preference => "preference" | .freeSide => "freeSide"

private def forceName : Force → String
  | .duty => "duty" | .prohibition => "prohibition" | .permission => "permission"
  | .exemption => "exemption" | .liability => "liability" | .preference => "preference"
  | .practice => "practice" | .openQuestion => "open" | .determination => "determination"

private def resultJson (r : Dimensions.Result) : Json :=
  Json.arr #[toJson r.source.row, toJson r.outcome,
    toJson (r.grounds.map groundName), toJson r.additional, toJson (forceName r.force)]

private def emit (priority screened reviewed : Bool) (v : Volume) (s k : Nat) (cs : List Detail.Clause) : IO Unit := do
  let withheld := if screened then ShulchanAruch.Research.quarantinedRows s k else []
  let cs := (cs.zipIdx 1).map fun (c, j) =>
    if withheld.contains j then { c with role := .reference } else c
  let base := v.profile s k
  let p := { base with tags := base.tags.filter fun t => !withheld.contains t.row }
  let (cs, p) := if reviewed then
      ShulchanAruch.Research.adjudicate (ShulchanAruch.Research.reviews s k) cs p
    else (cs, p)
  let plain := project cs p (annotations s k)
  let enabled := priority && (s,k) == (640,1)
  let m := if enabled then refineSukkah plain else plain
  let r := Dimensions.audit v.code s k m
  let origin := if enabled then "editorial_inference:sukkah_priority"
    else if screened then "editorial:screened"
    else if reviewed then "editorial:adjudicated" else "editorial"
  IO.println (Json.mkObj [
    ("book", toJson v.code), ("siman", toJson s), ("seif", toJson k),
    ("operational", toJson r.operational), ("guarded", toJson r.guarded),
    ("tagged", toJson r.tagged), ("pairs", toJson r.pairs), ("overlaps", toJson r.overlaps),
    ("comparable", toJson r.comparablePairs), ("questions", toJson m.profile.questions.length),
    ("findings", toJson (r.findings.map findingJson)),
    ("origin", toJson origin), ("outcomes", toJson (m.results.map resultJson)),
    ("no_answer", toJson ((losses cs p m).map findingJson))]).compress

def main (args : List String) : IO Unit := do
  let priority := args.contains "--sukkah-priority"
  let screened := args.contains "--screened"
  let modes := args.filter fun a => ["--legacy", "--screened", "--sukkah-priority"].contains a
  if modes.length > 1 then throw <| IO.userError "Choose one experiment"
  let reviewed := modes.isEmpty
  let args := args.filter fun a => !modes.contains a
  let some v := registry.find? (·.code == "oc") | throw <| IO.userError "Missing OC volume"
  if args.isEmpty then
    for (chapter, s) in v.chapters.zipIdx 1 do
      for (cs, k) in chapter.zipIdx 1 do emit priority screened reviewed v s k cs
  else
    let [s+1, k+1] := args.map (fun a => a.toNat?.getD 0)
      | throw <| IO.userError "Expected SIMAN SEIF"
    let some cs := v.chapters[s]?.bind (·[k]?) | throw <| IO.userError "Unknown address"
    emit priority screened reviewed v (s+1) (k+1) cs
