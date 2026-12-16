import ShulchanAruch.Orach.Book
import ShulchanAruch.Library

open ShulchanAruch.Orach

private def displayTest : Test → String
  | .fact label => label
  | .number label op bound =>
    let sign := match op with
      | .lt => "<" | .ge => "≥" | .le => "≤" | .eq => "="
    s!"{label}{sign}{bound}"

private def displayKind : Kind → String
  | .selected => "קריאה מחקרית"
  | .directive => "טיוטה אוטומטית של הוראה"
  | .conditional => "טיוטה אוטומטית של תנאי"
  | .reading => "טעון קריאה"

private def parse (t : Test) (arg : String) : Option Value :=
  match t, arg with
  | _, "?" => some .missing
  | .fact _, "yes" | .fact _, "כן" => some .yes
  | .fact _, "no" | .fact _, "לא" => some .no
  | .number .., n => n.toNat?.map Value.amount
  | _, _ => none

private def dump : IO Unit := do
  for (rs, i) in book.zipIdx do
    for r in rs do
      let kind := match r.kind with
        | .selected => "selected" | .conditional => "conditional"
        | .directive => "directive" | .reading => "reading"
      let inputs := String.intercalate "+" (r.tests.map displayTest)
      IO.println s!"{i+1}\t{r.siman}\t{r.seif}\t{kind}\t{inputs}\t{r.effect}"

private def display (r : Rule) (index : Nat) : IO Unit := do
  IO.println s!"\n{index}. {displayKind r.kind}"
  for (t, i) in r.tests.zipIdx do
    IO.println s!"  {i+1}. {displayTest t}"
  let label := if r.kind == .selected then "תוצאה במודל אם כל התנאים מתקיימים" else "נוסח מוצע"
  IO.println s!"  {label} ← {r.effect}"

private def invalid (msg : String) : IO UInt32 := do
  IO.eprintln msg
  return 2

def main (args : List String) : IO UInt32 := do
  if args == ["dump"] then
    dump
    return 0
  let s :: k :: rest := args
    | return ← invalid "Usage: lake env lean --run Orach.lean SIMAN SEIF [VARIANT (yes|no|NUMBER|?) ...]"
  let some i := s.toNat? | return ← invalid "מספר סימן לא תקין"
  let some j := k.toNat? | return ← invalid "מספר סעיף לא תקין"
  let some text := ShulchanAruch.read? .oc i j | return ← invalid "אין סעיף כזה"
  IO.println s!"אורח חיים {i}.{j} · נוסח המהדורה\n{text}"
  IO.println "קידוד מחקרי · התנאים, השיעורים והתוצאות הם הצעת קריאה חלקית של הסעיף. אין כאן פסק הלכה."
  let readings := atAddress i j
  let idx :: inputs := rest | do
    IO.println s!"לקריאות המפורטות עם החריגים והדעות · lake env lean --run Details.lean {i} {j}"
    for (r, n) in readings.zipIdx do
      display r (n+1)
    return 0
  let some (n+1) := idx.toNat? | return ← invalid "מספור הכללים מתחיל באחת"
  let some r := readings[n]? | return ← invalid "אין כלל כזה בסעיף"
  display r (n+1)
  if inputs.length != r.tests.length then
    return ← invalid s!"דרושים {r.tests.length} ערכים לפי הסדר. עבור נתון חסר יש להזין '?'"
  let some values := (r.tests.zip inputs).mapM (fun (t, arg) => parse t arg)
    | return ← invalid "יש להזין כן או לא לעובדה, מספר שלם אי־שלילי לכמות, או '?' לחוסר מידע"
  if let some effect := r.conclusion? values then
    IO.println s!"לפי תנאי המודל בלבד ← {effect}"
  else
    IO.println <| match r.assess values with
      | .supported => "נמצאה התאמה בטיוטה אוטומטית בלבד. אין מסקנה."
      | .excluded => "אחד התנאים אינו מתקיים. אין להסיק מכך את ההפך."
      | .pending => "חסר מידע לבדיקת התנאים."
      | .needsReading => "דרושה קריאה במקור."
  return 0
