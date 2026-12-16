import Lean.Data.Json
import ShulchanAruch.Consistency.Registry

open Lean ShulchanAruch.Consistency ShulchanAruch.Orach

private def factJson (fact : String × Value) : String × Json :=
  (fact.1, match fact.2 with
    | .yes => toJson true | .no => toJson false | .amount n => toJson n | .missing => .null)

private def findingJson (f : Finding) : Json :=
  Json.mkObj [("kind", toJson f.kind), ("rows", toJson f.rows),
    ("issue", toJson f.issue), ("reading", toJson f.reading),
    ("facts", match f.facts with
      | none => .null
      | some fs => Json.mkObj (fs.map factJson))]

private def emit (v : Volume) (s k : Nat) (cs : List Detail.Clause) : IO Unit := do
  let p := v.profile s k
  let r := scan v.code s k cs p
  IO.println (Json.mkObj [
    ("book", toJson v.code), ("siman", toJson s), ("seif", toJson k),
    ("operational", toJson r.operational), ("guarded", toJson r.guarded),
    ("tagged", toJson r.tagged), ("pairs", toJson r.pairs), ("overlaps", toJson r.overlaps),
    ("comparable", toJson r.comparablePairs), ("questions", toJson p.questions.length),
    ("findings", toJson (r.findings.map findingJson))]).compress

def main (args : List String) : IO Unit := do
  let code :: rest := args | throw <| IO.userError "Expected BOOK [SIMAN SEIF]"
  let some v := registry.find? (·.code == code) | throw <| IO.userError "No rules for this book"
  if rest.isEmpty then
    for (chapter, s) in v.chapters.zipIdx 1 do
      for (cs, k) in chapter.zipIdx 1 do emit v s k cs
  else
    let [s+1, k+1] := rest.map (fun a => a.toNat?.getD 0)
      | throw <| IO.userError "Expected a positive siman and seif"
    let some cs := v.chapters[s]?.bind (·[k]?) | throw <| IO.userError "Unknown address"
    emit v (s+1) (k+1) cs
