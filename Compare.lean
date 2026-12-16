import ShulchanAruch.Consistency.Experiments

open ShulchanAruch.Orach ShulchanAruch.Orach.Detail
open ShulchanAruch.Consistency ShulchanAruch.Consistency.Commentary

private def parseValue (t : Test) (v : String) : Option Value :=
  match t, v with
  | _, "?" => some .missing
  | .fact _, "yes" | .fact _, "כן" => some .yes
  | .fact _, "no" | .fact _, "לא" => some .no
  | .number .., n => n.toNat?.map Value.amount
  | _, _ => none

private def display (c : Clause) (fs : Facts) : String :=
  match c.assess fs with
  | .supported => "חל"
  | .excluded => "לא חל"
  | .pending => "חסר נתון"
  | .needsReading => "לעיון"

def main (args : List String) : IO Unit := do
  let s :: k :: rest := args | throw <| IO.userError "Expected SIMAN SEIF [NAME=yes|no|N|? ...]"
  let some i := s.toNat? | throw <| IO.userError "Invalid siman"
  let some j := k.toNat? | throw <| IO.userError "Invalid seif"
  let some exp := experiment? i j | throw <| IO.userError "No paired commentary experiment at this address"
  let cs := atSeif i j
  let tests := exp.clauses.flatMap fun c => c.guards.flatMap Group.tests
  let mut fs : Facts := []
  for arg in rest do
    let [label, value] := arg.splitOn "=" | throw <| IO.userError s!"Expected NAME=VALUE for {arg}"
    if (fs.lookup label).isSome then throw <| IO.userError s!"Duplicate fact {label}"
    let some t := tests.find? (·.label == label) | throw <| IO.userError s!"Unknown fact {label}"
    let some v := parseValue t value | throw <| IO.userError s!"Invalid value for {label}"
    fs := (label, v) :: fs
  if violates (ocProfile i j).avoid fs then throw <| IO.userError "Incompatible input"
  IO.println s!"אורח חיים {i}.{j} · ניסוי מחקרי בפירוש חיצוני · {exp.basis}"
  IO.println (String.intercalate " · " exp.refs)
  IO.println exp.note
  IO.println "השוואה לפי הנתונים שנמסרו בלבד. אין כאן פסק הלכה."
  for pair in exp.pairs do
    IO.println s!"זוג {pair}"
    for n in pair do
      let some original := cs[n-1]? | throw <| IO.userError "Unknown base row"
      let some variant := exp.clauses[n-1]? | throw <| IO.userError "Unknown variant row"
      IO.println s!"{n}. {original.outcome} · קידוד בסיס {display original fs} · ניסוי חיצוני {display variant fs}"
      IO.println ("  נתונים · " ++ String.intercalate " / "
        ((variant.guards.flatMap Group.tests).map Test.label).eraseDups)
