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

namespace CrossBook.personal_distress
-- Whose discomfort counts?
-- בצערו של מי מתחשבים?
-- Does the distress meet the stated test for an exception?
-- האם הצער עומד בתנאי ההקלה שבסעיף?
-- Known personal sensitivity can take the place of a shared standard of distress.
-- רגישות אישית מוכרת יכולה להחליף את המבחן של צער שרבים חשים בו.
-- Try a known sensitivity that others do not share. We test only these two grounds for relief and set aside illness and other exemptions.
-- נסו רגישות מוכרת שאינה נחלת הרבים. ההשוואה מוגבלת לשני הנימוקים הללו ואינה עוסקת בחולי או בפטורים אחרים.
-- f0 · People ordinarily suffer under these conditions. / דרך בני אדם להצטער בתנאים האלה.
-- f1 · This person is known to be unusually sensitive. / ידוע שאדם זה איסטניס.
-- oc-640-4 · ולא יוכל אדם לומר מצטער אני אלא בדבר שדרך בני אדם להצטער בו [טור] ואין המצטער פטור אלא אם ינצל עצמו מן הצער
-- Rema’s gloss
-- הגהת הרמ״א
-- A new smell keeps someone from sleeping in a sukkah built in a suitable place. Sleeping indoors would bring relief.
-- ריח שהופיע לאחר הקמת הסוכה במקום ראוי מונע מאדם לישון בה. בבית יוכל לישון בלי צער.
-- The gloss asks whether people ordinarily suffer from this cause. On a strict reading of that test, personal sensitivity alone falls short.
-- ההגהה בוחנת אם דרך בני אדם להצטער מסיבה זו. בקריאה מצמצמת של תנאי זה אין די ברגישות אישית.
def oc (f0 _f1 : Bool) : Answer := (if f0 then .yes else .no)
-- yd-381-3 · ולא כל מי שאומר אסטניס אני מתירין לו אלא דוקא שהוא ידוע שהוא אסטניס ומתנהג בנקיות ואם לא ירחץ יצטער הרבה ויבא לידי מיחוש
-- Main text
-- גוף הסעיף
-- A mourner accustomed to keeping clean seeks to bathe during the first week. Going without a bath would cause severe distress and physical discomfort.
-- אבל המקפיד על ניקיונו מבקש לרחוץ את כל גופו בשבעה. בלי רחיצה יצטער הרבה ויבוא לידי מיחוש.
-- The exception for an unusually sensitive mourner requires that sensitivity to be known. A claim or a common reaction alone falls short.
-- להיתר של אסטניס דרוש שיהיה ידוע כאסטניס. אמירה בלבד או צער המשותף לרבים אינם ממלאים תנאי זה.
def yd (f0 f1 : Bool) : Answer := (if f0 then (if f1 then .yes else .no) else (if f1 then .yes else .no))
def evaluate (mask : Nat) := [oc (mask.testBit 0) (mask.testBit 1), yd (mask.testBit 0) (mask.testBit 1)]
theorem published : check 2 evaluate [[.no, .no], [.yes, .no], [.no, .yes], [.yes, .yes]] [some 1, some 0, some 0, some 1] = true := by decide
theorem counterexample : compareAnswers (evaluate 1) = .split := by decide
end CrossBook.personal_distress
