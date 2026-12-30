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

namespace CrossBook.spoken_reservation
-- A reservation kept private
-- הסתייגות שנשארה בלב
-- Does the reservation change what the stated terms would produce?
-- האם ההסתייגות משנה את התוצאה העולה מן הדברים שנאמרו?
-- Compare a private reservation with one clearly expressed at the relevant time.
-- נשווה בין הסתייגות שבלב להסתייגות שנאמרה במפורש במועד הקובע.
-- A Yes means the reservation changes the outcome. It prevents the vow but preserves the betrothal. The timing and the other party’s response are specific to each case.
-- תשובת כן פירושה שההסתייגות משנה את התוצאה. היא מונעת את הנדר ומקיימת את הקידושין. לכל מקרה דרישות משלו לגבי המועד ותגובת הצד השני.
-- f0 · The reservation was stated aloud in time. / ההסתייגות נאמרה בקול במועד הקובע.
-- yd-211-1 · שהוציא תחילה בשפתיו לומר שלא יהא נדר אבל אם חשב כך בלבו הוי דברים שבלב ואינם מבטלים הנדר שהוציא בשפתיו
-- Main text
-- גוף הסעיף
-- Before making a particular vow, a person decides that this vow should have no force. Does that person say so before making the vow?
-- לפני נדר מסוים אדם מתכוון שנדר זה לא יחול. נבדוק אם אמר זאת בפירוש לפני שנדר.
-- A clear prior declaration blocks this vow. A silent reservation leaves the spoken vow in force.
-- אמירה מפורשת מראש מונעת את חלות הנדר הזה. מחשבה בלבד משאירה את הנדר שביטא בשפתיו בתוקפו.
def yd (f0 : Bool) : Answer := (if f0 then .yes else .no)
-- eh-38-24 · אפילו אמרה בלבי היה להתקדש לו אפילו לא יתקיים התנאי אינה מקודשת
-- eh-38-24 · הגה אא"כ אמרה כן בפירוש בשעת הקדושין ושמע הבעל ושתק
-- Main text and Rema’s gloss
-- גוף הסעיף והגהת הרמ״א
-- He makes betrothal conditional on being wealthy and turns out to be poor. She would accept him either way. If she says so at betrothal, he hears and remains silent.
-- הוא מקדש אותה על מנת שהוא עשיר ונמצא עני. היא מוכנה להתקדש בכל מקרה. אם היא אומרת זאת בשעת הקידושין, הוא שומע ושותק.
-- His condition failed. Her private willingness cannot save the betrothal. Rema allows it to stand when she spoke expressly and he heard and remained silent.
-- התנאי שלו לא התקיים. רצונה שבלב אינו מועיל לקידושין. לפי הרמ״א הם חלים כשאמרה בפירוש והוא שמע ושתק.
def eh (f0 : Bool) : Answer := (if f0 then .yes else .no)
def evaluate (mask : Nat) := [yd (mask.testBit 0), eh (mask.testBit 0)]
theorem published : check 1 evaluate [[.no, .no], [.yes, .yes]] [none, none] = true := by decide
theorem restrictedAgreement (f0 : Bool) : yd f0 = eh f0 := by
  cases f0 <;> decide
end CrossBook.spoken_reservation
