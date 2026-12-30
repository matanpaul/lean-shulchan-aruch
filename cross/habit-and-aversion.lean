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

namespace CrossBook.habit_and_aversion
-- Usually or always?
-- בדרך כלל או תמיד?
-- Does the person's sensitivity change the usual result?
-- האם רגישותו של האדם משנה את הדין הרגיל?
-- A settled habit suffices even when the person occasionally departs from it.
-- די בהרגל קבוע גם אם האדם חורג ממנו לפעמים.
-- The two passages use different measures of sensitivity. The sale comparison asks only whether the stated exception applies and leaves the precise remedy aside.
-- הסעיפים מודדים רגישות בדרכים שונות. במכר נבדקת רק תחולת החריג, בלי לקבוע את הסעד המדויק.
-- f0 · The person occasionally makes an exception to the habit. / האדם חורג מדי פעם מהרגלו.
-- oc-181-10 · אדם שהוא אסטניס ורגיל ליטול ידיו אחר הסעודה לדידיה הוו ידים מזוהמות וצריך ליטול ידיו קודם ברכת המזון
-- Main text
-- גוף הסעיף
-- In a community where some omit the final handwashing, a sensitive diner habitually washes after eating. An exception means sometimes skipping that wash.
-- במקום שיש הנוהגים שלא ליטול מים אחרונים, סועד אסטניס רגיל ליטול ידיו אחרי האוכל. החריגה היא ויתור על הנטילה לפעמים.
-- The text treats the diner's hands as soiled and requires washing before grace. We read “habitually” as compatible with an occasional lapse.
-- ידיו נחשבות מזוהמות לגביו, ולכן עליו ליטול אותן לפני ברכת המזון. לפי קריאתנו גם מי שמדלג לעיתים עדיין נקרא רגיל.
def oc (_f0 : Bool) : Answer := .yes
-- cm-233-1 · המקח קיים ומחזיר לו אונאתו אא"כ ידוע שהלוקח איסטניס שאינו אוכל כלל בשר איל שאינו מסורס
-- Rema’s gloss
-- הגהת הרמ״א
-- A buyer known to avoid meat from uncastrated rams receives it in place of meat from a castrated ram. An exception means sometimes eating the unwanted kind.
-- קונה הידוע כמי שנמנע מבשר איל שאינו מסורס קיבל בשר כזה בחזקת בשר איל מסורס. החריגה היא שהקונה אוכל לפעמים גם בשר איל שאינו מסורס.
-- The sale normally stands with repayment of the overcharge. The stated exception requires a buyer known never to eat this meat.
-- בדרך כלל המקח קיים ומחזירים לקונה את האונאה. החריג המפורש דורש שיהיה ידוע שאין הקונה אוכל בשר זה כלל.
def cm (f0 : Bool) : Answer := (if f0 then .no else .yes)
def evaluate (mask : Nat) := [oc (mask.testBit 0), cm (mask.testBit 0)]
theorem published : check 1 evaluate [[.yes, .yes], [.yes, .no]] [some 1, some 0] = true := by decide
theorem counterexample : compareAnswers (evaluate 1) = .split := by decide
end CrossBook.habit_and_aversion
