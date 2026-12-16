import ShulchanAruch.Research.Adjudicated
import ShulchanAruch.Consistency.OCOutcomes

/-! Explicit sensitivity test only. None of these proposed input constraints
    are imported by the edition or the default scan. -/
open ShulchanAruch.Consistency ShulchanAruch.Consistency.Dimensions
open ShulchanAruch.Orach.Detail ShulchanAruch.Research

structure Case where
  siman : Nat
  seif : Nat
  left : Nat
  right : Nat
  a : String
  b : String

private def cases : List Case := [
  ⟨253, 1, 3, 9, "מצטמק ורע לו", "מצטמק ויפה לו"⟩,
  ⟨425, 1, 12, 15, "ראש חדש אב שחל להיות בשבת", "אירע ראש חדש בד' פרשיות"⟩,
  ⟨515, 4, 4, 5, "ראש השנה", "בשני ימים טובים של גליות"⟩,
  ⟨610, 1, 1, 2, "מקום שנוהגים להדליק נר בליל יום הכפורים", "מקום שנהגו שלא להדליק"⟩]

/-- Check the change of coverage without imposing any extra exclusivity assumptions. -/
private def checkGap (v : Volume) : IO Unit := do
  let some raw := v.chapters[344]?.bind (·[9]?) | throw <| IO.userError "Missing OC 345:10"
  let (cs, p) := adjudicate (reviews 345 10) raw (v.profile 345 10)
  let m := project cs p (annotations 345 10)
  let [question] := p.questions | throw <| IO.userError "Unexpected coverage domain"
  let arms := (answers m question.reading question.issue).map Prod.snd
  let gaps : List (List Group) :=
    [[.anyOf [.number "גובה" .lt 3]],
     [.anyOf [.number "גובה" .eq 9], .noneOf [.fact "רבים מכתפים"]]]
  for gap in gaps do
    let withinGap := question.domain ++ gap
    unless (solve withinGap p.avoid).isSome &&
        arms.all (fun arm => (solve (withinGap ++ arm) p.avoid).isNone) do
      throw <| IO.userError "Gap not witnessed or partially covered"
  unless (solve question.domain (p.avoid ++ arms ++ gaps)).isNone do
    throw <| IO.userError "Unrecorded additional gap at OC 345:10"
  IO.println "OC 345:10 reviewed gap covers heights below three and nine without shoulder use."

def main : IO Unit := do
  let some v := registry.find? (·.code == "oc") | throw <| IO.userError "Missing OC"
  checkGap v
  for c in cases do
    let s := c.siman
    let k := c.seif
    let some rows := v.chapters[s-1]?.bind (·[k-1]?) | throw <| IO.userError "Missing section"
    let (cs, p) := adjudicate (reviews s k) rows (v.profile s k)
    let base := project cs p (annotations s k)
    let extra : List Group := [.anyOf [.fact c.a], .anyOf [.fact c.b]]
    let alt := {base with profile := {base.profile with avoid := p.avoid ++ [extra]}}
    let original := (Dimensions.audit "oc" s k base).findings
    let variant := (Dimensions.audit "oc" s k alt).findings
    let pair := [c.left, c.right]
    unless original.any (fun f => f.rows == pair && f.kind == "conflict") &&
           variant.any (fun f => f.rows == pair && f.kind == "excluded") &&
           !(variant.any fun f => f.rows == pair && f.kind == "conflict") do
      throw <| IO.userError s!"Recheck OC {s}:{k} {pair}"
    for n in pair do
      let some row := cs[n-1]? | throw <| IO.userError "Missing row"
      unless (solve row.guards alt.profile.avoid).isSome do
        throw <| IO.userError "Assumption suppressed an entire row"
    IO.println s!"OC {s}:{k} {pair} excluded only under the extra assumption. Each arm remains feasible."
