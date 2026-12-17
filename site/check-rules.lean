import ShulchanAruch.Consistency.Registry

/-! Batch oracle for the browser evaluator. Each line from check-rules.cjs
contains the address followed by a single assignment of local inputs.
Only guarded operational rows appear, in source order. -/
open ShulchanAruch.Orach ShulchanAruch.Orach.Detail

private def readFacts (args : List String) : IO Facts := do
  let mut facts := []
  for item in args do
    let [name, raw] := item.splitOn "=" | throw (IO.userError "Invalid field")
    let v ← match raw with
      | "y" => pure Value.yes
      | "n" => pure Value.no
      | n => match n.toNat? with
        | some number => pure (.amount number)
        | none => throw (IO.userError "Invalid amount")
    facts := (name, v) :: facts
  return facts

def main : IO Unit := do
  let input ← IO.getStdin
  repeat
    let line ← input.getLine
    if line.isEmpty then break
    let part :: s :: k :: values := line.trim.splitOn "\t"
      | throw (IO.userError "Invalid input")
    let some i := s.toNat? | throw (IO.userError "Invalid siman")
    let some j := k.toNat? | throw (IO.userError "Invalid seif")
    let facts ← readFacts values
    let some volume := ShulchanAruch.Consistency.registry.find? (fun v => v.code == part)
      | throw (IO.userError "Invalid book")
    let rows := ((volume.chapters[i-1]?).bind (·[j-1]?)).getD []
    let active := rows.filter fun c => c.role.operational && !c.guards.isEmpty
    let codes := active.map fun c => match c.assess facts with
      | .supported => 's'
      | .excluded => 'f'
      | .pending => 'u'
      | .needsReading => '?'
    IO.println (String.mk codes)
