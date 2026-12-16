import ShulchanAruch.ReferenceAudit

open ShulchanAruch

def books : List (String × List Chapter) :=
  [("oc", volume .oc), ("yd", volume .yd), ("eh", volume .eh), ("cm", volume .cm),
   ("get", [Books.get]), ("halitzah", [Books.halitzah])]

def shortName : Part → String
  | .oc => "oc" | .yd => "yd" | .eh => "eh" | .cm => "cm"

def describe : Audit.Destination → String
  | .body p s k => s!"{shortName p} {s}.{k}"
  | .get k => s!"get {k}"
  | .perush64 => "פירוש סדר החליצה ס״ד (מקור חיצוני)"

def findChapter (code : String) (i : Nat) : Option Chapter := do
  let chapters ← books.lookup code
  guard (0 < i)
  chapters[i-1]?

def showOne (code : String) (s k : String) : IO UInt32 := do
  let some i := s.toNat? | IO.eprintln "מספר סימן לא תקין"; return 2
  let some j := k.toNat? | IO.eprintln "מספר סעיף לא תקין"; return 2
  let some c := findChapter code i | IO.eprintln "אין סימן כזה"; return 1
  let some text := c.read j | IO.eprintln "אין סעיף כזה במהדורה זו"; return 1
  IO.println text
  if c.refs.any (·.fromSeif == j) then IO.println "הפניות מפוענחות והצעות עיון · שכבת מחקר"
  for ref in c.refs do
    if ref.fromSeif == j then
      let dest := shortName ref.part
      let suffix := ref.seif.map (fun n => s!".{n}") |>.getD ""
      let status := if ref.targetExists then "✓" else "?"
      IO.println s!"{status} {dest} {ref.siman}{suffix}  {ref.phrase}"
      if let some p := [Part.oc, .yd, .eh, .cm].find? (fun p => shortName p == code) then
        if let some f := Audit.lookup p i ref then
          let details := String.intercalate ", " (f.alternatives.map describe)
          IO.println <| match f.status with
            | .variant => "  נוסח חלופי לבדיקה ← " ++ details
            | .layout => "  מיפוי לפי ההקשר ← " ++ details
            | .unresolved => "  אין תיקון מאומת"
  return 0

/-- Emit canonical one-based coordinates for either a text search or a full audit. -/
def listText (needle : String) : IO Unit := do
  for (code, chapters) in books do
    for (c, i) in chapters.zipIdx do
      for (text, j) in c.text.zipIdx do
        if needle.isEmpty || (text.splitOn needle).length > 1 then
          IO.println s!"{code}\t{i+1}\t{j+1}\t{text}"

def main (args : List String) : IO UInt32 := do
  match args with
  | ["dump-refs"] =>
    for (code, chapters) in books do
      for (c, i) in chapters.zipIdx 1 do
        if c.address != (code, i) || !c.badOrigins.isEmpty then
          throw <| IO.userError "Invalid research index"
        for ref in c.refs do
          IO.println <| String.intercalate "\t" [code, toString i, toString ref.fromSeif,
            shortName ref.part, toString ref.siman, (ref.seif.map toString).getD "",
            if ref.targetExists then "resolved" else "review", ref.phrase]
    return 0
  | ["dump"] => listText ""; return 0
  | ["search", needle] => listText needle; return 0
  | [code, siman, seif] => showOne code siman seif
  | [code, seif] =>
    if code == "get" || code == "halitzah" then
      return ← showOne code "1" seif
    IO.eprintln "יש לציין גם סימן וגם סעיף"
    return 2
  | _ =>
    IO.eprintln "Usage: lake env lean --run ReadWithRefs.lean (oc|yd|eh|cm) SIMAN SEIF | (get|halitzah) SEIF | search TEXT | dump"
    return 2
