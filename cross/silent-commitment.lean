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

namespace CrossBook.silent_commitment
-- Can a decision bind without words?
-- האם החלטה שבלב מחייבת?
-- Does this person’s commitment take effect?
-- האם הקבלה של אדם זה חלה?
-- Test whether a deliberate commitment always needs spoken words.
-- נבדוק אם כל קבלה מכוונת טעונה ביטוי בשפתיים.
-- The silent acceptance concerns tomorrow’s private fast during Mincha. Extending it to an ordinary food vow would erase the speech requirement in Yoreh De’ah.
-- הקבלה בלב עוסקת בתענית יחיד למחר בשעת מנחה. החלתה על נדר רגיל בענייני אכילה תבטל את דרישת הביטוי בשפתיים שביורה דעה.
-- f0 · The person voiced the intended commitment. / האדם ביטא בשפתיו את מה שקיבל בלבו.
-- oc-562-6 · ואם לא הוציא בפיו אם הרהר בלבו שהוא מקבל תעני' למחר הוי קבלה והוא שיהרהר כן בשעת תפלת המנחה
-- Main text
-- גוף הסעיף
-- At Mincha the person firmly accepts a private fast for tomorrow. If spoken, the acceptance uses the stated formula in the prayer’s designated place.
-- בשעת תפילת מנחה אדם גומר בלבו לקבל תענית יחיד למחר. אם הוא מבטא זאת בפיו, הוא אומר את הנוסח במקום שנקבע בתפילה.
-- The passage recognizes both spoken acceptance and a firm decision in the heart at this particular time.
-- הסעיף מכיר הן בקבלה בפה הן בקבלה בלב בזמן זה.
def oc (_f0 : Bool) : Answer := .yes
-- yd-210-1 · אין הנדר חל עד שיוציא בשפתיו ויהיו פיו ולבו שוים
-- Main text
-- גוף הסעיף
-- A person intends an ordinary vow against eating wheat bread. If spoken, the vow uses valid wording that matches the intention.
-- אדם מתכוון לאסור על עצמו פת חיטים בנדר רגיל. אם הוא נודר בפיו, הלשון תקפה ומתאימה לכוונתו.
-- The vow requires words and agreement between speech and intention. Intention alone leaves the bread permitted under this proposed vow.
-- הנדר טעון ביטוי בשפתיים והתאמה בין הפה ללב. כשהייתה מחשבה בלבד, פת החיטים נשארת מותרת מצד נדר זה.
def yd (f0 : Bool) : Answer := (if f0 then .yes else .no)
def evaluate (mask : Nat) := [oc (mask.testBit 0), yd (mask.testBit 0)]
theorem published : check 1 evaluate [[.yes, .no], [.yes, .yes]] [some 1, some 0] = true := by decide
theorem counterexample : compareAnswers (evaluate 0) = .split := by decide
end CrossBook.silent_commitment
