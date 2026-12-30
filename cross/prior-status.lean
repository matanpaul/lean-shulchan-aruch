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

namespace CrossBook.prior_status
-- Which facts were already established?
-- מה כבר הוחזק לפני המחלוקת?
-- Does the earlier status prevail over the disputed change?
-- האם המעמד הקודם גובר על השינוי השנוי במחלוקת?
-- Test whether independent evidence of an earlier marriage or earlier ownership changes which claim prevails.
-- נבדוק אם ביסוס עצמאי של נישואין קודמים או של בעלות קודמת משנה איזו טענה גוברת.
-- The shared pattern breaks if both witnesses agree there was a get and differ only about where it landed, or if Shimon has qualifying possession with a valid claim. The oath belongs to the land dispute alone.
-- ההקבלה משתנה אם העדים מסכימים שנזרק גט ונחלקים רק למי היה קרוב, או אם שמעון החזיק כראוי ובטענה. השבועה שייכת לדין הקרקע בלבד.
-- f0 · The earlier status is established independently of the current dispute / המעמד הקודם מבוסס בלי להסתמך על הטענות שבמחלוקת
-- eh-152-5 · אחד אומר נתגרשה וא' אומר לא נתגרשה לא תנשא ואם נשאת אם היתה בחזקת אשת איש תצא בכל ענין
-- eh-152-5 · אם יש הכחשה בעדותן כגון שא' אומר נתגרשה וא' אומר מעולם לא היו בה ספק גירושין תנשא לכתחלה
-- Main text
-- לשון המחבר
-- One witness says she was divorced. The other denies that there was ever any question of divorce. Toggle whether the marriage was already established apart from these witnesses.
-- עד אחד אומר שנתגרשה ואחר אומר שמעולם לא היו בה ספק גירושין. בודקים אם הוחזקה אשת איש גם בלי שני העדים האלה.
-- An established marriage survives this conflict, and even a subsequent marriage must end. If the conflicting witnesses alone supply the earlier status, the text allows marriage in this specific form of contradiction.
-- אם כבר הוחזקה אשת איש, הסתירה אינה מוציאה אותה מחזקתה ואף אם נישאה תצא. אם הוחזקה רק על פי שני העדים האלה, בהכחשה המסוימת הזאת מותר לה להינשא לכתחילה.
def eh (f0 : Bool) : Answer := (if f0 then .yes else .no)
-- cm-140-1 · ואם אין עדים לראובן שהיה שלו אין צריך שמעון חזקה אלא נשבע ועומד בשלו
-- cm-140-1 · קרקע בחזקת בעליה עומדת שקרקע הידוע לראובן בעדים שיודעים שהיה בחזקתו אפילו יום אחד
-- Main text
-- לשון המחבר
-- Reuven claims a field occupied by Shimon, who says he bought it but lacks a qualifying period of possession. Toggle whether witnesses establish Reuven’s earlier possession.
-- ראובן מערער על שדה שבידי שמעון. שמעון טוען שקנה אותו אך לא החזיק בו כשיעור הנדרש. בודקים אם עדים מעידים על חזקתו הקודמת של ראובן.
-- With those witnesses, Reuven recovers the field after a hesset oath. Without them Shimon can swear and keep it. The oath falls on a different person in the two settings.
-- כשיש עדים ראובן נשבע היסת ונוטל את השדה. כשאין עדים שמעון נשבע ומחזיק בו. שינוי הראיה משנה גם את זהות הנשבע.
def cm (f0 : Bool) : Answer := (if f0 then .yes else .no)
def evaluate (mask : Nat) := [eh (mask.testBit 0), cm (mask.testBit 0)]
theorem published : check 1 evaluate [[.no, .no], [.yes, .yes]] [none, none] = true := by decide
theorem restrictedAgreement (f0 : Bool) : eh f0 = cm f0 := by
  cases f0 <;> decide
end CrossBook.prior_status
