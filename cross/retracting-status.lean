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

namespace CrossBook.retracting_status
-- When can she take back her words?
-- מתי היא יכולה לחזור בה?
-- Is her correction of her earlier statement accepted?
-- האם מקבלים את חזרתה מדבריה הראשונים?
-- Test whether prompt correction and a credible explanation play the same roles in two personal status claims.
-- נבדוק אם לחזרה מיידית ולאמתלה שיש בה ממש יש אותו משקל בשתי הצהרות על מעמד אישי.
-- The parallel holds for speech alone. YD separately addresses distinctive clothing seen by others. The EH gloss reports a stricter view if she named a particular man.
-- ההקבלה מוגבלת לדיבור בלבד. ביורה דעה דנים בנפרד בבגדי נידות שנראו לאחרים. בהגהה באבן העזר מובאת דעה מחמירה כשנקבה בשם המקדש.
-- f0 · She corrects herself within tokh kedei dibbur, the brief interval for retraction / חזרה בה בתוך כדי דיבור
-- f1 · She gives a credible reason for the original statement / נתנה אמתלה שיש בה ממש לדבריה הראשונים
-- yd-185-3 · אמרה לבעלה טמאה אני ואחר כך אמרה טהורה אני אינה נאמנת (אם הוא לאחר כדי דבור) (ב"י בשם רבינו ירוחם) ואם נתנה אמתלא לדבריה
-- Main text with the parenthetical timing qualification
-- לשון המחבר בצירוף סייג הזמן שבסוגריים
-- She tells her husband she is ritually impure, then says she is pure. Her words are the only evidence. One explanation is that she felt too weak for intercourse.
-- אמרה לבעלה שהיא טמאה ואחר כך אמרה שהיא טהורה. אין ראיה מלבד דבריה. אמתלה אפשרית היא שלא היה בה כוח לתשמיש.
-- The parenthesis places the refusal after the brief interval. We infer acceptance within it. Even later, the text accepts a sufficient explanation.
-- הסוגריים מעמידים את חוסר הנאמנות לאחר כדי דיבור. מכאן הסקנו שבתוך כדי דיבור נאמנת. גם לאחר מכן הסעיף מקבל אמתלה מספקת.
def yd (f0 f1 : Bool) : Answer := (if f0 then .yes else (if f1 then .yes else .no))
-- eh-47-4 · אמרה היא בעצמה נתקדשתי וחזרה ואמרה פנויה אני תוך כדי דיבור נאמנת לאחר כדי דיבור אינ' נאמנת ואם נותנת אמתלאה לדבריה
-- eh-47-4 · וראינו בדבריה ממש הרי זו נאמנת ואם לא נותנת אמתלאה או שנתנה ואין בה ממש אינה נאמנת
-- Main text
-- לשון המחבר
-- She says she was betrothed without naming a man, then says she is single. One explanation is that she wanted to deter unsuitable suitors.
-- אמרה שהתקדשה בלי לנקוב בשם איש ואחר כך אמרה שהיא פנויה. אמתלה אפשרית היא שביקשה להרחיק מחזרים שאינם מהוגנים.
-- The text accepts an immediate correction. Later it requires a reason that withstands scrutiny. Merely giving an explanation does not suffice.
-- חזרה בתוך כדי דיבור מתקבלת. לאחר מכן צריך לראות שיש ממש באמתלה. עצם מתן הסבר אינו מספיק.
def eh (f0 f1 : Bool) : Answer := (if f0 then .yes else (if f1 then .yes else .no))
def evaluate (mask : Nat) := [yd (mask.testBit 0) (mask.testBit 1), eh (mask.testBit 0) (mask.testBit 1)]
theorem published : check 2 evaluate [[.no, .no], [.yes, .yes], [.yes, .yes], [.yes, .yes]] [none, none, none, none] = true := by decide
theorem restrictedAgreement (f0 f1 : Bool) : yd f0 f1 = eh f0 f1 := by
  cases f0 <;> cases f1 <;> decide
end CrossBook.retracting_status
