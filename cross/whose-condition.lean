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

namespace CrossBook.whose_condition
-- Who set the condition?
-- מי קבע את התנאי?
-- Does the conditional act take effect?
-- האם המעשה המותנה חל?
-- For a valid condition agreed at the outset, test whether fulfillment decides the outcome regardless of who proposed it.
-- בתנאי תקף שהוסכם עליו מראש נבדוק אם קיומו מכריע בלי תלות בזהות המתנה.
-- Both acts are otherwise complete. An assurance the seller adds late for the buyer’s benefit can raise a separate question about whether it ever became a condition.
-- בשני הצדדים המעשה שלם מכל בחינה אחרת. כשמוכר מוסיף באיחור הבטחה לטובת הקונה יש לברר בנפרד אם היא בכלל נעשתה לתנאי.
-- f0 · The condition was fulfilled. / התנאי התקיים.
-- f1 · The recipient set the condition. / הצד המקבל התנה את התנאי.
-- eh-38-1 · המקדש על תנאי אם נתקיים התנאי מקודשת ואם לאו אינה מקודשת בין שיהיה התנאי מן האיש בין שיהיה מן האשה
-- Main text
-- גוף הסעיף
-- He gives her the betrothal money before witnesses. Either she, as recipient, or he, as giver, specifies a valid condition.
-- הוא נותן לה כסף קידושין בפני עדים. התנאי תקף, בין שהתנתה אותו האישה המקבלת ובין שהתנה אותו האיש הנותן.
-- She is betrothed if the condition is met. The text expressly gives the same result when either party set it.
-- היא מקודשת אם התקיים התנאי. הסעיף משווה בפירוש בין תנאי שלה לתנאי שלו.
def eh (f0 _f1 : Bool) : Answer := (if f0 then .yes else .no)
-- cm-207-1 · אם נתקיימו התנאים נקנה הדבר שהוקנה ואם לא נתקיים התנאי לא קנה וכבר נתבאר משפטי התנאי בטור אבן העזר
-- cm-207-1 · והתנה תנאים שאפשר לקיימם בין שהתנה המקנה בין שהתנה הקונה
-- Main text
-- גוף הסעיף
-- The parties perform a valid act of acquisition. The buyer as recipient or the seller as giver set a feasible condition from the start.
-- הצדדים עשו מעשה קניין תקף. את התנאי שניתן לקיימו הציב מראש הקונה המקבל או המוכר הנותן.
-- The buyer acquires the property if the condition is met. The seif includes both parties and points to Tur, Even HaEzer for the rules of conditions.
-- הקונה זוכה בנכס אם התקיים התנאי. הסעיף כולל תנאי של כל אחד מהצדדים ומפנה לטור אבן העזר לדיני תנאים.
def cm (f0 _f1 : Bool) : Answer := (if f0 then .yes else .no)
def evaluate (mask : Nat) := [eh (mask.testBit 0) (mask.testBit 1), cm (mask.testBit 0) (mask.testBit 1)]
theorem published : check 2 evaluate [[.no, .no], [.yes, .yes], [.no, .no], [.yes, .yes]] [none, none, none, none] = true := by decide
theorem restrictedAgreement (f0 f1 : Bool) : eh f0 f1 = cm f0 f1 := by
  cases f0 <;> cases f1 <;> decide
end CrossBook.whose_condition
