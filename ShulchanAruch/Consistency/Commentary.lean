import ShulchanAruch.Consistency.Registry

/-! Optional reading experiments. Only the named copies below are changed.
    Each added distinction is an editorial interpretation of a cited comment.
    `scan` checks the consequence. The registry always uses the base text. -/
namespace ShulchanAruch.Consistency.Commentary
open ShulchanAruch.Orach ShulchanAruch.Orach.Detail

set_option maxRecDepth 8192
set_option maxHeartbeats 6000000

private def whenFact (label : String) : Group := .anyOf [.fact label]
private def unlessFact (label : String) : Group := .noneOf [.fact label]

def restrictRows (cs : List Clause) (changes : List (List Nat × Group)) : List Clause :=
  (cs.zipIdx 1).map fun (c, j) =>
    { c with guards := c.guards ++ (changes.filter (·.1.contains j)).map Prod.snd }

private def problems (s k : Nat) (cs : List Clause) :=
  ((scan "oc" s k cs (ocProfile s k)).findings.filter fun f =>
    ["conflict", "unreachable", "gap", "invalid_domain"].contains f.kind).map Finding.kind

-- Mishnah Berurah 90:43. Test only the explicit study-house example.
def studyExit := restrictRows oc090_12 [([3], unlessFact "הולך לבית המדרש ללמוד")]
private def studyFacts : Facts :=
  [("כשיוצא מבית הכנסת", .yes), ("לדבר מצווה", .yes), ("הולך לבית המדרש ללמוד", .yes)]
example : oc090_12[0].assess studyFacts = .supported := by decide
example : oc090_12[2].assess studyFacts = .supported := by decide
example : studyExit[0].assess studyFacts = .supported := by decide
example : studyExit[2].assess studyFacts = .excluded := by decide
-- Other destinations are still open.
example : problems 90 12 studyExit = ["conflict"] := by decide

-- MB 204:40,42. Hypothesis: enjoyment distinguishes the two purposes.
def water := restrictRows oc204_7
  [([1,2], whenFact "החיך נהנה מהמים"), ([3,4], unlessFact "החיך נהנה מהמים")]
example : problems 204 7 oc204_7 = ["conflict", "conflict"] := by decide
example : problems 204 7 water = [] := by decide

-- Magen Avraham 624:7 applied across sections to OC 298:8.
def newFlame := restrictRows oc298_8 [([1], unlessFact "במוצאי יוה\"כ")]
example : problems 298 8 oc298_8 = ["conflict"] := by decide
example : problems 298 8 newFlame = [] := by decide
example : (select newFlame none [("מוצאי שבת", .yes), ("במוצאי יוה\"כ", .yes),
    ("אור היוצא מהעצים והאבנים", .yes)]).map Clause.outcome = ["אין מברכין עליו"] := by decide

-- MB 301:51 explicitly covers a secondary benefit of avoiding stains.
def discomfort := restrictRows oc301_13
  [([2], unlessFact "קושרתו כדי שלא יכאב לה הדם ולא תצטער")]
example : problems 301 13 oc301_13 = ["conflict"] := by decide
example : problems 301 13 discomfort = [] := by decide

-- MB 316:7. A proposed functional distinction, not a resolution of every illness.
def deer := restrictRows oc316_2
  [([1], whenFact "יכול להישמט"), ([2], unlessFact "יכול להישמט")]
example : problems 316 2 oc316_2 = ["conflict"] := by decide
example : problems 316 2 deer = [] := by decide

-- MB 345:42. Extend only the narrow-pit exception past depth ten.
def pit := (oc345_11.zipIdx 1).map fun (c, j) =>
  if j == 3 then
    { c with guards := [.anyOf [.fact "גומא ברה\"ר"], .anyOf [.number "עומק" .ge 3],
                         .noneOf [.number "ריבוע" .ge 4]] }
  else c
example : problems 345 11 oc345_11 = ["gap"] := by decide
example : problems 345 11 pit = [] := by decide
example : (select pit none [("גומא ברה\"ר", .yes), ("עומק", .amount 10),
    ("ריבוע", .amount 1)]).map Clause.outcome = ["מקום פטור"] := by decide

-- MB 671:22–23. Distinguish an accessible courtyard from one without a doorway.
def courtyard := restrictRows oc671_5
  [([3], whenFact "פתח לחצר"), ([4], unlessFact "פתח לחצר")]
example : problems 671 5 oc671_5 = ["conflict"] := by decide
example : problems 671 5 courtyard = [] := by decide

end ShulchanAruch.Consistency.Commentary
