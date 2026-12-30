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

namespace CrossBook.words_and_intent
-- When must intent be spoken?
-- מתי צריך לבטא את הכוונה?
-- Does the person’s intention take effect in this case?
-- האם כוונתו של האדם מועילה במקרה הזה?
-- Compare accepting a fast, making a vow, accepting betrothal despite a failed condition and undoing a sale. Start with a decision kept private.
-- השוו קבלת תענית, נדר, הסכמה לקידושין למרות תנאי שלא התקיים וביטול מכר. התחילו בכוונה שנשארה בלב.
-- A Yes means a different consequence in each column. The fast is accepted, the bread vow binds, the betrothal stands, or the seller recovers the field. The evidence switch applies only to this sale. In the betrothal case, the man must hear her express acceptance and remain silent.
-- התוצאה של ״כן״ שונה בכל טור. התענית התקבלה, הנדר על הפת חל, הקידושין חלו או השדה חוזר למוכר. האומדנא נבדקת רק במכר זה. בקידושין מדובר באיש ששמע את הסכמתה המפורשת ושתק.
-- f0 · In each case the person expresses the intention aloud at the relevant time. / בכל מקרה האדם מבטא את כוונתו בפיו בשעה הקובעת.
-- f1 · In the land sale alone, compelling circumstances establish the seller’s purpose. / במכירת הקרקע בלבד יש אומדנא דמוכח לכוונת המוכר.
-- oc-562-6 · ואם לא הוציא בפיו אם הרהר בלבו שהוא מקבל תעני' למחר הוי קבלה והוא שיהרהר כן בשעת תפלת המנחה
-- Main text
-- גוף הסעיף
-- At Mincha the person firmly accepts a private fast for tomorrow. If spoken, the acceptance uses the stated formula in the prayer’s designated place.
-- בשעת תפילת מנחה אדם גומר בלבו לקבל תענית יחיד למחר. אם הוא מבטא זאת בפיו, הוא אומר את הנוסח במקום שנקבע בתפילה.
-- The passage recognizes both spoken acceptance and a firm decision in the heart at this particular time.
-- הסעיף מכיר הן בקבלה בפה הן בקבלה בלב בזמן זה.
def oc (_f0 _f1 : Bool) : Answer := .yes
-- yd-210-1 · אין הנדר חל עד שיוציא בשפתיו ויהיו פיו ולבו שוים
-- Main text
-- גוף הסעיף
-- A person intends an ordinary vow against eating wheat bread. If spoken, the vow uses valid wording that matches the intention.
-- אדם מתכוון לאסור על עצמו פת חיטים בנדר רגיל. אם הוא נודר בפיו, הלשון תקפה ומתאימה לכוונתו.
-- The vow requires words and agreement between speech and intention. Intention alone leaves the bread permitted under this proposed vow.
-- הנדר טעון ביטוי בשפתיים והתאמה בין הפה ללב. כשהייתה מחשבה בלבד, פת החיטים נשארת מותרת מצד נדר זה.
def yd (f0 _f1 : Bool) : Answer := (if f0 then .yes else .no)
-- eh-38-24 · אפילו אמרה בלבי היה להתקדש לו אפילו לא יתקיים התנאי אינה מקודשת
-- eh-38-24 · הגה אא"כ אמרה כן בפירוש בשעת הקדושין ושמע הבעל ושתק
-- Main text and Rema’s gloss
-- גוף הסעיף והגהת הרמ״א
-- He makes betrothal conditional on being wealthy and turns out to be poor. She would accept him either way. If she says so at betrothal, he hears and remains silent.
-- הוא מקדש אותה על מנת שהוא עשיר ונמצא עני. היא מוכנה להתקדש בכל מקרה. אם היא אומרת זאת בשעת הקידושין, הוא שומע ושותק.
-- His condition failed. Her private willingness cannot save the betrothal. Rema allows it to stand when she spoke expressly and he heard and remained silent.
-- התנאי שלו לא התקיים. רצונה שבלב אינו מועיל לקידושין. לפי הרמ״א הם חלים כשאמרה בפירוש והוא שמע ושתק.
def eh (f0 _f1 : Bool) : Answer := (if f0 then .yes else .no)
-- cm-207-3 · מי שמכר חצירו או שדהו ופירש בשעת המכירה שהוא מוכר כדי לילך למקום פלוני
-- cm-207-3 · ה"ז מחזיר לו הדמים ותחזור לו הקרקע שהרי פירש שאינו מוכר אלא לעשות דבר פלוני
-- cm-207-4 · כיון דבשעת המכירה לא אמר אינו חוזר: הגה מיהו אי איכא אומדנא דמוכח נתבטל המקח
-- Main text §§3–4 and Rema’s exception
-- גוף הסעיפים ג–ד וחריג הרמ״א
-- A seller parts with a field solely to finance a move that falls through. The question is whether that purpose lets him return the money and recover the field.
-- אדם מוכר שדה רק כדי לעבור למקום אחר ולבסוף המעבר נמנע. השאלה היא אם מטרתו מאפשרת לו להשיב את המעות ולקבל את השדה בחזרה.
-- Declaring the purpose at the sale makes it function as a condition. Private intent ordinarily falls short. Rema accepts a compelling inference even without the declaration.
-- פירוש מטרת המכר בשעת המכירה מועיל כתנאי. כוונה בלב לבדה אינה מספיקה. הרמ״א מכיר באומדנא דמוכח גם בלי אמירה.
def cm (f0 f1 : Bool) : Answer := (if f0 then .yes else (if f1 then .yes else .no))
def evaluate (mask : Nat) := [oc (mask.testBit 0) (mask.testBit 1), yd (mask.testBit 0) (mask.testBit 1), eh (mask.testBit 0) (mask.testBit 1), cm (mask.testBit 0) (mask.testBit 1)]
theorem published : check 2 evaluate [[.yes, .no, .no, .no], [.yes, .yes, .yes, .yes], [.yes, .no, .no, .yes], [.yes, .yes, .yes, .yes]] [some 1, some 0, some 3, some 2] = true := by decide
theorem counterexample : compareAnswers (evaluate 0) = .split := by decide
end CrossBook.words_and_intent
/- These conclusions have different local effects. Yes in CM refers to undoing
   a land sale. Only the CM column uses the circumstantial evidence switch. -/
namespace CrossBook.words_and_intent

theorem spoken (evidence : Bool) :
    [oc true evidence, yd true evidence, eh true evidence, cm true evidence] =
    [.yes, .yes, .yes, .yes] := by cases evidence <;> decide

theorem privateIntent (evidence : Bool) :
    oc false evidence = .yes ∧ yd false evidence = .no ∧ eh false evidence = .no ∧
    (cm false evidence = .yes ↔ evidence = true) := by cases evidence <;> decide

end CrossBook.words_and_intent
