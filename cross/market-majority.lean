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

namespace CrossBook.market_majority
-- What can a market majority prove?
-- מה מוכיח הרוב בשוק?
-- Can the local proportions alone establish the proposed conclusion?
-- האם די בשיעור הרוב המקומי כדי לבסס את המסקנה המוצעת?
-- Test whether following the majority for an item of unknown origin also justifies recovering money from a seller.
-- נבדוק אם ההליכה אחר הרוב בבירור מקורו של חפץ מספיקה גם להוצאת ממון מהמוכר.
-- The first inquiry classifies an item under a specified rule. The second must overcome possession. Evidence from this buyer’s habits or from the price could change the sale case.
-- במקרה הראשון מבררים את דין הבשר בשלב מוגדר. בשני צריך להוציא ממון ממוחזק. ראיה מהרגלי הקונה המסוים או מהמחיר עשויה לשנות את דין המכר.
-- f0 · The majority favors the proposed conclusion / הרוב תומך במסקנה המוצעת
-- yd-63-1 · בשר הנמצא מושלך בשוק הלך אחר הרוב דכל דפריש מרובא פריש אם היו רוב המוכרים עובדי כוכבים אסור ואם היו רוב המוכרים ישראל מותר
-- yd-63-1 · זהו דין תורה וכבר אסרו חכמים כל הבשר הנמצא בין בשוק בין ביד עובד כוכבים
-- Main text, Torah law stage only
-- לשון המחבר, מדין תורה בלבד
-- Someone finds meat in the market. Test whether it counts as permitted under Torah law when most sellers are Jewish, or, if unchecked, when most are gentiles.
-- נמצא בשר בשוק. בודקים אם הוא מותר מדין תורה כשרוב המוכרים ישראל, ובהיעדר סימון כשרוב המוכרים נכרים.
-- The meat has already left its source. At this stage the majority of sellers determines its status in either direction. The same passage then records a rabbinic prohibition even if all the sellers are Jewish.
-- הבשר כבר פרש ממקורו. בשלב זה הולכים אחר רוב המוכרים בין להיתר ובין לאיסור. בהמשך הסעיף מובא איסור חכמים גם כשכל המוכרים ישראל.
def yd (f0 : Bool) : Answer := (if f0 then .yes else .no)
-- cm-232-23 · אינו מקח טעות שיכול לו' לשחיטה מכרתיו אע"פ שהרוב קונים לחרישה ולא אזלינן בתר רובא להוציא מיד המוכר
-- Main text
-- לשון המחבר
-- The buyer paid for a goring ox and wants a refund, claiming he bought it to plow. His habits and the price fit either purpose, while most buyers want oxen for plowing if checked, for slaughter otherwise.
-- הלוקח שילם על שור נגחן ודורש החזר בטענה שקנאו לחרישה. הרגליו והמחיר מתאימים לשתי המטרות, ורוב הקונים מעוניינים בחרישה אם התיבה מסומנת ובשחיטה אם אינה מסומנת.
-- Even a majority buying to plow cannot extract the payment from the seller. We infer that a majority buying for slaughter gives the buyer no better claim.
-- אפילו רוב הקונים לחרישה אינו מספיק להוציא את הכסף מהמוכר. מכאן הסקנו שקל וחומר שרוב הקונים לשחיטה אינו מסייע לתביעת הלוקח.
def cm (_f0 : Bool) : Answer := .no
def evaluate (mask : Nat) := [yd (mask.testBit 0), cm (mask.testBit 0)]
theorem published : check 1 evaluate [[.no, .no], [.yes, .no]] [some 1, some 0] = true := by decide
theorem counterexample : compareAnswers (evaluate 1) = .split := by decide
end CrossBook.market_majority
