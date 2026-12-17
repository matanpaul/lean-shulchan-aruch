import ShulchanAruch.Orach.Details
import ShulchanAruch.Orach.Omer
import ShulchanAruch.Yoreh.Details
import ShulchanAruch.Consistency.Registry
import ShulchanAruch.Library
import ShulchanAruch.Research.Adjudicated

open ShulchanAruch.Orach ShulchanAruch.Orach.Detail

private def renderTest : Test → String
  | .fact label => label
  | .number label op bound =>
    let sign := match op with
      | .lt => "<" | .ge => "≥" | .le => "≤" | .eq => "="
    s!"{label}{sign}{bound}"

private def renderGuards (c : Clause) : String :=
  String.intercalate "+" (c.guards.map fun g =>
    (if g.positive then "" else "!") ++ String.intercalate "~" (g.tests.map renderTest))

private def roleName : Role → String
  | .rule => "דין" | .opinion => "דעה" | .custom => "מנהג"
  | .decision => "הכרעה" | .exception => "חריג" | .doubt => "ספק"
  | .preference => "עדיפות" | .reason => "טעם" | .definition => "הגדרה"
  | .illustration => "דוגמה" | .reference => "הפניה"
  | .classification => "סיווג"

/-- Intersect bounds on a shared label, including disjunctions such as
    "two or three". Use boundary values and zero as test candidates. -/
private def witnesses (tests : List (Test × Bool)) : Option Facts := do
  let mut fs : Facts := []
  for name in (tests.map (·.1.label)).eraseDups do
    let same := tests.filter (·.1.label == name)
    let candidates := Value.amount 0 :: same.flatMap fun (t, _) => [t.witness.1, t.witness.2]
    let v ← candidates.find? (fun v => same.all fun (t, b) => t.eval v == some b)
    fs := (name, v) :: fs
  return fs

private def requireGroup (g : Group) (b : Bool) : List (Test × Bool) :=
  if b == g.positive then (g.tests.take 1).map (·, true)
  else g.tests.map (·, false)

/-- Probe each alternative alone, then a full set of negative answers, then
    each of those answers missing. The sign belongs to the whole group. -/
private def checkGroup (g : Group) : Bool := Id.run do
  let some negative := witnesses (g.tests.map (·, false)) | return false
  return !g.tests.isEmpty && g.eval [] == none && g.eval negative == some (!g.positive) &&
    g.tests.all fun t =>
      g.eval [(t.label, t.witness.1)] == some g.positive &&
      g.eval (negative.filter (·.1 != t.label)) == none

/-- Probe a whole clause with one value per label. Intersect the bounds
    when a quantity is tested twice. Fail if the witnesses are incompatible. -/
private def checkClause (c : Clause) : Bool := Id.run do
  if !c.guards.all checkGroup then return false
  let some fs := witnesses (c.guards.flatMap (requireGroup · true)) | return false
  if !c.role.operational then
    return c.assess [] == .needsReading && c.assess fs == .needsReading
  if c.assess fs != .supported then return false
  for g in c.guards do
    let rest := fs.filter fun (name, _) => !g.tests.any (·.label == name)
    let some blocked := witnesses (requireGroup g false) | return false
    if c.assess rest != .pending || c.assess (blocked ++ rest) != .excluded then
      return false
  return true

private def sourceAt (code : String) (s k : Nat) : Option String :=
  match code with
  | "oc" => ShulchanAruch.read? .oc s k
  | "yd" => ShulchanAruch.read? .yd s k
  | "eh" => ShulchanAruch.read? .eh s k
  | "cm" => ShulchanAruch.read? .cm s k
  | "get" => if s == 1 then ShulchanAruch.Books.get.read k else none
  | "halitzah" => if s == 1 then ShulchanAruch.Books.halitzah.read k else none
  | _ => none

private def dump (part : String) (chapters : List (List (List Clause))) : IO Unit := do
  for (seifim, s) in chapters.zipIdx do
    for (cs, k) in seifim.zipIdx do
      let some source := sourceAt part (s+1) (k+1)
        | throw (IO.userError s!"Missing {repr part} {s+1}.{k+1}")
      for (c, j) in cs.zipIdx do
        if !checkClause c then
          throw (IO.userError s!"Failed {repr part} {s+1}.{k+1}.{j+1} {renderGuards c}")
        let layer := if c.layer == .body then "M" else "G"
        let role := ((reprStr c.role).splitOn ".").getLast?.getD ""
        IO.println (String.intercalate "\t" [toString (s+1), toString (k+1), toString (j+1),
          toString c.first, toString c.last, layer, role, renderGuards c, c.outcome, c.quote source])

private def dumpReviews : IO Unit := do
  for (seifim, s) in volume.zipIdx 1 do
    for (cs, k) in seifim.zipIdx 1 do
      let rs := ShulchanAruch.Research.reviews s k
      if rs.isEmpty then continue
      let revised := ShulchanAruch.Research.corrected rs cs
      for r in rs do
        let some c := revised[r.row-1]? | throw <| IO.userError "Unknown review row"
        unless checkClause c do throw <| IO.userError s!"Invalid guards {s}.{k}.{r.row}"
        let layer := if c.layer == .body then "M" else "G"
        IO.println (String.intercalate "\t" [toString s, toString k, toString r.row,
          (reprStr r.status).splitOn "." |>.getLast! , toString c.first, toString c.last,
          layer, renderGuards c, c.outcome])

private def parseValue (t : Test) (v : String) : Option Value :=
  match t, v with
  | _, "?" => some .missing
  | .fact _, "yes" | .fact _, "כן" => some .yes
  | .fact _, "no" | .fact _, "לא" => some .no
  | .number .., n => n.toNat?.map Value.amount
  | _, _ => none

private def invalid (msg : String) : IO UInt32 := do
  IO.eprintln msg
  return 2

def main (args : List String) : IO UInt32 := do
  let titles := [("oc", "אורח חיים"), ("yd", "יורה דעה"), ("eh", "אבן העזר"),
                 ("cm", "חושן משפט"), ("get", "סדר הגט"), ("halitzah", "סדר חליצה")]
  let requested := args.head?.getD ""
  let explicitCode := (titles.lookup requested).isSome
  let code := if explicitCode then requested else "oc"
  let yd := code == "yd"
  let title := (titles.lookup code).getD code
  let some book := ShulchanAruch.Consistency.registry.find? (·.code == code)
    | return ← invalid s!"No research annotations registered for {code}"
  let args := if explicitCode then args.drop 1 else args
  if code == "oc" && args == ["dump-reviews"] then
    dumpReviews
    return 0
  if args == ["dump"] then
    dump code book.chapters
    return 0
  -- The appendix reader also accepts a single seif number.
  let args := if (code == "get" || code == "halitzah") &&
      (args[1]?.bind String.toNat?).isNone then "1" :: args else args
  let s :: k :: rest := args
    | return ← invalid "Usage: lake env lean --run Details.lean [oc|yd|eh|cm|get|halitzah] SIMAN SEIF [--body|--gloss] [--matches] [--include-quarantined] ['NAME=yes|no|N|?' ...]"
  let some i := s.toNat? | return ← invalid "מספר סימן לא תקין"
  let some j := k.toNat? | return ← invalid "מספר סעיף לא תקין"
  let some source := sourceAt code i j | return ← invalid "אין סעיף כזה"
  let reviews := if code == "oc" then ShulchanAruch.Research.reviews i j else []
  let some raw := book.chapters[i-1]?.bind (·[j-1]?)
    | return ← invalid "אין קידוד לסעיף זה"
  let cs := ShulchanAruch.Research.corrected reviews raw
  let matchesOnly := rest.contains "--matches"
  let held := (reviews.filter (·.held)).map (·.row)
  let includeHeld := rest.contains "--include-quarantined"
  let mut fs : Facts := []
  let mut layer : Option Layer := none
  for arg in rest do
    if arg == "--body" || arg == "--gloss" then
      if layer.isSome then return ← invalid "יש לבחור שכבה אחת בלבד"
      layer := if arg == "--body" then some .body else some .gloss
  let rows := cs.zipIdx.filter fun (c, _) => layer.isNone || layer == some c.layer
  let tests := rows.flatMap fun (c, _) => c.guards.flatMap Group.tests
  for arg in rest do
    if arg == "--body" || arg == "--gloss" || arg == "--matches" ||
        arg == "--include-quarantined" then continue
    let [name, val] := arg.splitOn "=" | return ← invalid s!"צפוי שם=ערך במקום {arg}"
    if (fs.lookup name).isSome then return ← invalid s!"קלט כפול עבור {name}"
    let some t := tests.find? (·.label == name) | return ← invalid s!"תנאי לא מוכר בסעיף עבור {name}"
    let some v := parseValue t val | return ← invalid s!"ערך לא מתאים עבור {name}"
    fs := (name, v) :: fs
  for gs in (book.profile i j).avoid do
    if ShulchanAruch.Consistency.violates [gs] fs then
      let labels := (gs.flatMap Group.tests).map Test.label
      let msg := if yd then "צירוף נתונים סותר באותו מקרה · " else "צירוף נתונים שנשלל בקידוד המחקרי · "
      return ← invalid (msg ++ String.intercalate " / " labels)
  if yd then
    IO.println s!"{title} {i}.{j}\n{source}"
    IO.println "הקריאות מתייחסות להקשר הסעיף. התאמה לדעה אינה פסק הלכה."
    IO.println "הקריאות נוסחו בסיוע בינה מלאכותית. יש לבדוק את גבולות התנאי ואת ההקשר במקור."
  else
    IO.println s!"{title} {i}.{j} · נוסח המהדורה\n{source}"
    IO.println "קידוד מחקרי · השיוך לגוף או להגהה, התנאים והתוצאות הם הצעת קריאה. התאמה לדעה אינה פסק הלכה."
  if code != "oc" && !yd then
    IO.println "טיוטה בסיוע בינה מלאכותית · הסימון מופה מציין קישור לשיטה, שאלה ותוצאה. יש לבדוק כל קריאה מול הסעיף השלם."
  if code == "oc" && i == 489 && j == 1 && layer != some .gloss then
    if let some (.amount day) := fs.lookup "יום לעומר" then
      if let some (weeks, extra) := omerParts day then
        IO.println s!"חישוב במודל · יום {day} · שבועות שלמים {weeks} · ימים נוספים {extra}"
      else
        IO.println "היום מחוץ לטווח הספירה במודל 1–49"
  -- Keep the original indices and the full set of recognized input labels.
  let withheld := rows.filter fun (_, idx) => held.contains (idx+1)
  if !withheld.isEmpty then
    if includeHeld then
      IO.println "תצוגת ביקורת · שורות שהושהו מסומנות במפורש ואינן הכרעה."
    else
      IO.println s!"הוסתרו {withheld.length} שורות מחקר שהושהו לבירור. להצגתן הוסיפו --include-quarantined."
  let visible := rows.filter fun (c, idx) =>
    (includeHeld || !held.contains (idx+1)) &&
    (!matchesOnly || (!c.guards.isEmpty && c.assess fs == .supported))
  if matchesOnly && visible.isEmpty then
    IO.println (if yd then "אין התאמה עם תנאים מפורשים. אפשר להסיר את --matches לעיון בכל השורות."
      else "אין התאמה בשורות המוצגות. אפשר להסיר את --matches לעיון בשאר השורות.")
  for (c, idx) in visible do
    let status := (reviews.find? (·.row == idx+1)).map (·.status)
    let tag := if status == some .uncertain then "הייחוס אינו ודאי"
               else if c.layer == .body then "גוף" else "הגהה"
    let state := match c.assess fs with
      | .needsReading => "לעיון"
      | .excluded => "תנאי נכשל"
      | .pending => "חסר נתון"
      | .supported => if c.guards.isEmpty then "בהקשר הסעיף" else "התאמה"
    let mark := match status with
      | some .uncertain => "הושהה לבירור · "
      | some .contextual => "תלוי בהקשר או בפרשנות · "
      | some .correct => "קידוד מתוקן · "
      | some .retain => "נבדק · "
      | none => ""
    let mark := if code == "oc" || yd || !c.role.operational then mark
      else if (book.profile i j).tags.any (·.row == idx+1) then "מופה · " else "טיוטה · "
    IO.println s!"\n{idx+1}. {mark}{tag} · {roleName c.role} · {state}"
    if code == "eh" || code == "cm" then
      if let some t := (book.profile i j).tags.find? (·.row == idx+1) then
        IO.println s!"  {t.reading} / {t.issue} = {t.result}"
    if yd then
      IO.println s!"  {renderGuards c} ← {c.outcome}"
      IO.println s!"  [{c.first}–{c.last}] {c.quote source}"
    else
      IO.println s!"  במודל · {renderGuards c} ← {c.outcome}"
      IO.println s!"  נוסח המהדורה [{c.first}–{c.last}] · {c.quote source}"
  return 0
