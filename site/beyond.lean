import ShulchanAruch.Orach.Details
import ShulchanAruch.Yoreh.Details
import ShulchanAruch.EvenHaEzer.Details
import ShulchanAruch.ChoshenMishpat.Details

/-!
Run from the full local repository with lake env lean site/beyond.lean
Each check compares two inputs to the original clause evaluator, without adding
a new rule. A missing match does not imply a negative answer. Some constraints
assumed in the question are not parameters to the model. For OC 197:2 the
count-specific wording also changes, so both associated Boolean facts change.
-/
namespace ReasonSurvey
open ShulchanAruch.Orach ShulchanAruch.Orach.Detail ShulchanAruch.Yoreh.Detail
open ShulchanAruch.EvenHaEzer.Detail ShulchanAruch.ChoshenMishpat.Detail
def answer (cs : List Clause) (fs : Facts) :=
  ((triggered cs none fs).filter (fun c => c.role != .classification)).map Clause.outcome
structure Probe where
  ref : String
  clauses : List Clause
  facts : Nat → Facts
  exampleN : Nat
  newN : Nat

def probes : List Probe := [
  ⟨"OC 55:16", oc055_16, fun n => [("חצר קטנה שנפרצה במילואה לגדולה",.yes),("פסים בגדולה",.yes),("מניין בגדולה",.amount n),("מניין בקטנה",.amount (10-n))],9,6⟩,
  ⟨"OC 193:6", oc193_6, fun n => [("שלש חבורות שאכלו",.yes),("גודל כל חבורה",.amount n)],4,5⟩,
  ⟨"OC 197:2", oc197_2, fun n => [("אוכלי דגן",.amount n),("שבעה אכלו דגן",if n=7 then .yes else .no),("ושלשה ירק",if n=7 then .yes else .no)],7,8⟩,
  ⟨"OC 275:2", oc275_2, fun n => [("מספר קוראים",.amount n),("קוראים בעניין אחד",.yes)],2,3⟩,
  ⟨"OC 333:2", oc333_2, fun n => [("קופות שמפנה",.amount n)],4,3⟩,
  ⟨"OC 360:2", oc360_2, fun n => [("שובתים בתחילה",.amount n),("והקיפו יותר מסאתים",.yes),("ונתוספו עליהם בשבת",.yes)],2,1⟩,
  ⟨"OC 372:12", oc372_12, fun n => [("גובה הכותל",.amount n)],20,21⟩,
  ⟨"OC 397:5", oc397_5, fun n => [("מספר רועים",.amount n)],2,3⟩,
  ⟨"OC 439:3", oc439_3, fun n => [("כיכרות שהונחו",.amount n),("כיכרות שנמצאו",.amount (n-1)),("אינם קשורי' יחד",.no)],10,8⟩,
  ⟨"YD 279:3", yd279_3, fun n => [("טעויות",.amount n)],3,4⟩,
  -- Two experts are no longer a lone expert. Leave court membership unknown.
  ⟨"EH 12:2", eh012_2, fun n => [("אסר אותה בנדר",.yes),("יחיד מומחה",if n=1 then .yes else .no)],1,2⟩,
  -- Probe the fair-specific opinion, without imputing war or road conditions.
  ⟨"CM 143:1", cm143_1, fun n => [("שהה בשוק בסוף שלוש השנים בימים",.amount n),("היה לו בית אחר לדור",.yes)],30,60⟩,
  ⟨"CM 227:10", cm227_10, fun n => [("שווי",.amount 4),("מחיר",.amount 5),("שווי לאחר עלייה",.amount n),("טרם הספיק להראות לתגר או לקרובו",.yes)],7,6⟩,
  ⟨"CM 227:12", cm227_12, fun n => [("שווי",.amount 5),("מחיר",.amount 6),("שווי לאחר עלייה",.amount n),("טרם הספיק להראות",.yes)],8,7⟩,
  ⟨"CM 232:1", cm232_1, fun n => [("אגוזים מוסכמים",.amount 100),("אגוזים שנמסרו",.amount n),("דינרים",.amount 1)],99,98⟩,
  -- The contract and the actual load keep equal weight.
  ⟨"CM 308:4", cm308_4, fun n => [("שכרה לחטים",.yes),("ליטרין מוסכמים",.amount n),("ליטרין של שעורים",.amount n),("מתה",.yes)],200,180⟩
]
def run (p : Probe) (n : Nat) := answer p.clauses (p.facts n)
#eval show IO Unit from do
  for p in probes do
    IO.println (reprStr (p.ref, p.exampleN,run p p.exampleN,p.newN,run p p.newN))
set_option maxRecDepth 8192
set_option maxHeartbeats 2000000
example : probes.all (fun p => !(run p p.exampleN).isEmpty && (run p p.newN).isEmpty) = true := by decide
-- Confirm that each previously matching rule has a failed condition,
-- not just an unknown field, after the change.
def changedGuard (p : Probe) : Bool :=
  let earlier := (triggered p.clauses none (p.facts p.exampleN)).filter (·.role != .classification)
  earlier.all fun c => c.assess (p.facts p.newN) == .excluded
example : probes.all changedGuard = true := by decide
end ReasonSurvey
