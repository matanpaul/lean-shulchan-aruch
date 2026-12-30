/- An optional comparison of bounded interpretations. The first fact is bit zero.
   A missing answer cannot show either agreement or a counterexample. -/
namespace CrossBook
inductive Answer where
  | yes | no | unknown
  deriving BEq, DecidableEq, Repr

inductive Result where
  | same | split | unresolved
  deriving BEq, DecidableEq, Repr

def compareAnswers (row : List Answer) : Result :=
  if row.contains .yes && row.contains .no then .split
  else if row.contains .unknown then .unresolved else .same

def distance (width i j : Nat) : Nat :=
  ((List.range width).filter fun b => i.testBit b != j.testBit b).length

/-- From a match seek a difference. From a difference seek a match.
    From an unresolved row prefer a counterexample if there is one. -/
def check (width : Nat) (evaluate : Nat → List Answer)
    (rows : List (List Answer)) (next : List (Option Nat)) : Bool :=
  let masks := List.range (2 ^ width)
  let kind := fun i => compareAnswers (evaluate i)
  rows == masks.map evaluate && next.length == masks.length &&
    masks.all fun i =>
      let target := if kind i == .split || !(masks.any fun j => kind j == .split)
                    then Result.same else Result.split
      let candidates := masks.filter fun j => j != i && kind j == target && kind i != target
      match next[i]? with
      | some none => candidates.isEmpty
      | some (some j) => candidates.contains j && candidates.all fun k =>
        distance width i j < distance width i k ||
          (distance width i j == distance width i k && j <= k)
      | none => false
end CrossBook

namespace CrossBook.washing_for_cleanliness
-- Washing away dirt
-- רחיצה להסרת לכלוך
-- May the person wash their hands with hot water?
-- האם מותר לרחוץ את הידיים בחמין?
-- Removing dirt can permit a wash that would otherwise be forbidden for pleasure.
-- הסרת לכלוך יכולה להתיר רחיצה שאסורה לשם תענוג.
-- The parallel depends on hot water. For clean hands the main text on mourning permits cold water, while Yom Kippur still bars washing for pleasure.
-- ההקבלה תלויה בחום המים. בידיים נקיות גוף הסעיף באבלות מתיר צונן, וביום הכיפורים גם רחיצה בצונן לתענוג אסורה.
-- f0 · The hands are soiled and the person washes only to remove the dirt. / הידיים מלוכלכות והרחיצה נועדה רק להסרת הלכלוך.
-- oc-613-1 · ואם היו ידיו או רגליו או שאר גופו מלוכלכי' בטיט או בצואה או שנטף דם מחוטמו מותר לרחצם שלא אסרו אלא רחיצה של תענוג
-- Main text
-- גוף הסעיף
-- On Yom Kippur a person wants to wash for pleasure unless there is mud and filth to remove.
-- ביום הכיפורים אדם רוצה לרחוץ לתענוג, אלא אם כן עליו להסיר טיט וצואה מידיו.
-- Even dipping a finger for pleasure is forbidden. The passage permits washing the soiled areas.
-- אפילו הושטת אצבע למים לשם תענוג אסורה. הסעיף מתיר לרחוץ את המקומות המלוכלכים.
def oc (f0 : Bool) : Answer := (if f0 then .yes else .no)
-- yd-381-1 · אבל פניו ידיו ורגליו בחמין אסור בצונן מותר ואם היה מלוכלך בטיט וצואה רוחץ כדרכו ואינו חושש
-- Main text
-- גוף הסעיף
-- During the first week of mourning the same choice arises between washing for pleasure and removing mud and filth.
-- בימי השבעה עולה אותה בחירה בין רחיצה לתענוג ובין הסרת טיט וצואה.
-- The main text bars washing clean hands in hot water for pleasure and allows ordinary washing to remove the dirt.
-- גוף הסעיף אוסר לרחוץ ידיים נקיות בחמין לתענוג ומתיר רחיצה כרגיל להסרת הלכלוך.
def yd (f0 : Bool) : Answer := (if f0 then .yes else .no)
def evaluate (mask : Nat) := [oc (mask.testBit 0), yd (mask.testBit 0)]
theorem published : check 1 evaluate [[.no, .no], [.yes, .yes]] [none, none] = true := by decide
theorem restrictedAgreement (f0 : Bool) : oc f0 = yd f0 := by
  cases f0 <;> decide
end CrossBook.washing_for_cleanliness
