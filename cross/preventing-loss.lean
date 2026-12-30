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

namespace CrossBook.preventing_loss
-- Who can save the crop?
-- מי רשאי להציל את היבול?
-- May the proposed worker irrigate this field now?
-- האם מותר לעובד המוצע להשקות עכשיו את השדה?
-- Test whether the permission to prevent loss travels with the work, whoever does it.
-- האם ההיתר למנוע הפסד חל על המלאכה בלי קשר לזהות העושה?
-- The owner’s status changes the answer even when the work prevents the same loss. Rema records a further leniency when nobody else can help. That situation is outside this test.
-- מעמדו של הבעלים משנה את התשובה גם כשהמלאכה מונעת אותו הפסד. הרמ״א מביא קולא נוספת כשאין מי שיוכל לעזור. מקרה זה מחוץ להשוואה.
-- f0 · An irrigated field already being watered will deteriorate without water. Otherwise watering a rain-fed field would only improve the yield. / זהו בית השלחין שהחלו להשקותו והוא ייפסד בלי מים. אחרת מדובר בבית הבעל שההשקיה רק תשביח אותו.
-- f1 · An independent helper will do the work instead of the owner. / אדם אחר שאינו תלוי בבעל השדה יעשה את המלאכה במקומו.
-- oc-537-1 · בית השלחין (פי' הארץ הצמאה) שהתחיל להשקותה קודם המועד מותר להשקותה
-- oc-537-1 · אבל שדה הבעל שאין משקין אותו אלא להשביחה יותר אסור
-- Main text
-- גוף הסעיף
-- During Chol HaMoed the owner is not in mourning. Assume a permitted water supply, no excessive effort and no independent issue of wages.
-- בחול המועד הבעלים אינו אבל. מניחים שמקור המים מותר, שאין טרחה יתרה ושאין שאלה נפרדת של שכר.
-- The seif distinguishes preventing deterioration from improving yield. We apply that distinction to either worker.
-- הסעיף מבחין בין מניעת הפסד להשבחה בלבד. אנו מחילים את ההבחנה על שני העובדים.
def oc (f0 _f1 : Bool) : Answer := (if f0 then .yes else .no)
-- yd-380-4 · אפי' דבר האבד אסור האבל לעשות בין הוא בין עבדיו ושפחותיו ובניו ובנותיו שמעשה ידיהם שלו
-- yd-380-5 · אלא אם כן הוא דבר האבד שדבר האבד מותר לאבל לעשות ע"י אחרים
-- Main text, §§4–5
-- גוף הסעיפים ד–ה
-- The owner is in the first three days of mourning outside a festival. An independent helper is available throughout.
-- בעל השדה בשלושת הימים הראשונים לאבלו שלא בזמן המועד. בכל המקרים זמין אדם אחר שיכול להשקות.
-- The owner may not do the work personally. Section 5 allows another person to do it to prevent loss.
-- האבל אינו רשאי לעשות את המלאכה בעצמו. סעיף ה מתיר לעשותה על ידי אחרים למניעת הפסד.
def yd (f0 f1 : Bool) : Answer := (if f0 then (if f1 then .yes else .no) else .no)
def evaluate (mask : Nat) := [oc (mask.testBit 0) (mask.testBit 1), yd (mask.testBit 0) (mask.testBit 1)]
theorem published : check 2 evaluate [[.no, .no], [.yes, .no], [.no, .no], [.yes, .yes]] [some 1, some 0, some 1, some 1] = true := by decide
theorem counterexample : compareAnswers (evaluate 1) = .split := by decide
end CrossBook.preventing_loss
