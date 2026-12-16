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

/-! Research only. Preserve the original row numbers and omit editorial
    exclusions and coverage assumptions in this sensitivity test. -/
private def emit (v : Volume) (s k : Nat) (cs : List Detail.Clause) (keep : List Nat) : IO Unit := do
  let pairs := ((cs.zipIdx 1).filter fun (_, j) => keep.contains j)
  let original := (pairs.map Prod.snd).toArray
  let tags := (v.profile s k).tags.filterMap fun t => do
    let i ← original.idxOf? t.row
    return { t with row := i+1 }
  if tags.length != keep.length then throw <| IO.userError s!"Invalid selected rows at {s}.{k}"
  let r := scan v.code s k (pairs.map Prod.fst) {tags}
  let findings := r.findings.map fun f =>
    findingJson {f with rows := f.rows.map fun j => original[j-1]!}
  IO.println (Json.mkObj [
    ("book", toJson v.code), ("siman", toJson s), ("seif", toJson k),
    ("operational", toJson r.operational), ("guarded", toJson r.guarded),
    ("tagged", toJson r.tagged), ("pairs", toJson r.pairs), ("overlaps", toJson r.overlaps),
    ("comparable", toJson r.comparablePairs), ("questions", toJson 0),
    ("findings", toJson findings)]).compress

def main (args : List String) : IO Unit := do
  let [file] := args | throw <| IO.userError "Expected a TSV of selected OC row addresses"
  let some v := registry.find? (·.code == "oc") | throw <| IO.userError "Missing OC"
  let mut keep : Std.HashMap (Nat × Nat) (List Nat) := {}
  for line in (← IO.FS.lines file) do
    let [s+1, k+1, j+1] := (line.splitOn "\t").map (fun t => t.toNat?.getD 0)
      | throw <| IO.userError s!"Bad row {line}"
    let key := (s+1, k+1)
    keep := keep.insert key ((j+1) :: keep.getD key [])
  for (chapter, s) in v.chapters.zipIdx 1 do
    for (cs, k) in chapter.zipIdx 1 do
      emit v s k cs (keep.getD (s,k) [])
      keep := keep.erase (s,k)
  unless keep.isEmpty do throw <| IO.userError "Unrecognized OC addresses"
