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

namespace CrossBook.visible_loan
-- Whose money did he borrow?
-- למי שייכים כספי ההלוואה?
-- Can the woman recover the loan after divorce?
-- האם האישה יכולה לגבות את ההלוואה לאחר הגירושין?
-- Test whether the presumption that the money belongs to the husband extends to funds kept openly.
-- נבדוק אם החזקה שהכסף שייך לבעל חלה גם כשהמעות היו גלויות.
-- The two books preserve the disagreement. Even HaEzer also states the opening rule, and Choshen Mishpat flags the alternative. The counterexample distinguishes the two readings within those sources.
-- שני הספרים משמרים את המחלוקת. גם באבן העזר מובא הדין הראשון, ובחושן משפט מציינים את הדעה החולקת. הדוגמה מבחינה בין שתי קריאות בתוך המקורות.
-- f0 · The funds were kept openly when he borrowed them / המעות לא היו טמונים בשעת ההלוואה
-- cm-127-1 · וכל מה שהוא ביד האשה הוא בחזקת בעלה עד שתביא ראיה שהוא מנדונייתה (ויש חולקין בזה וכמו שנתבאר באה"ע סי' פ"ו)
-- Main rule before the reference to dissent
-- הדין הראשון לפני ההפניה לחולקים
-- A husband borrows money from his wife and later divorces her. She has no proof that the money came from her dowry.
-- הבעל לווה כסף מאשתו ואחר כך גירשה. אין בידה ראיה שהכסף בא מנדונייתה.
-- The opening rule presumes that money in her hands belongs to him. We read this rule alone as applying whether the funds were hidden or visible. The parenthesis points directly to the dissent in Even HaEzer.
-- לפי הדין הראשון מה שבידה בחזקת הבעל. בקריאת דין זה לבדו הנחנו שהוא חל גם על מעות גלויות וגם על טמונות. הסוגריים מפנים במפורש לחולקים באבן העזר.
def cm (_f0 : Bool) : Answer := .no
-- eh-86-2 · וי"א דוקא אם היו המעות טמונים כשלוה ממנה אבל לא היו המעות טמונים ולוה ממנה צריך לשלם לה אפילו לאחר שגירשה
-- Alternative reported in Rema’s gloss, citing Tur
-- דעת יש אומרים בהגהת הרמ״א בשם הטור
-- Use the same loan. She does not manage household business or hold his assets in trust. Both parties agree on whether the money was hidden.
-- אותה הלוואה. האישה אינה נושאת ונותנת בתוך הבית והבעל אינו מפקיד בידיה את ניהול נכסיו. שניהם מסכימים אם המעות היו טמונים.
-- On this view he must repay a loan of visible funds. The denial of recovery is limited here to hidden money.
-- לדעה זו במעות גלויות עליו לפרוע את ההלוואה. שלילת הגבייה מוגבלת כאן למעות טמונות.
def eh (f0 : Bool) : Answer := (if f0 then .yes else .no)
def evaluate (mask : Nat) := [cm (mask.testBit 0), eh (mask.testBit 0)]
theorem published : check 1 evaluate [[.no, .no], [.no, .yes]] [some 1, some 0] = true := by decide
theorem counterexample : compareAnswers (evaluate 1) = .split := by decide
end CrossBook.visible_loan
