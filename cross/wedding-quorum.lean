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

namespace CrossBook.wedding_quorum
-- A tenth at the wedding meal
-- עשירי בסעודת חתונה
-- Does the group have the required ten?
-- האם יש כאן מניין של עשרה?
-- Anyone who completes ten for the invitation to grace also completes ten for the wedding blessings.
-- מי שמשלים לעשרה בזימון משלים לעשרה גם בברכת חתנים.
-- The same meal can support a zimun of ten under the main reading while falling short for the full wedding blessings. Asher Bara alone has a separate threshold.
-- באותה סעודה ייתכן זימון בעשרה לפי גוף הסעיף בלי מניין לשבע ברכות. לברכת אשר ברא לבדה דין נפרד.
-- f0 · A boy below thirteen who understands whom they bless joins the meal. / מצטרף לסעודה ילד מתחת לגיל שלוש עשרה היודע למי מברכים.
-- f1 · Another eligible adult man joins the meal. / מצטרף לסעודה עוד איש גדול הכשר למניין.
-- oc-199-10 · קטן שהגיע לעונת הפעוטות ויודע למי מברכין מזמנין עליו ומצטרף בין לשלשה בין לעשרה
-- oc-199-10 · הגה וי"א דאין מצרפין אותו כלל עד שיהא בן שלש עשרה שנה
-- Main text
-- גוף הסעיף
-- Nine eligible adult men including the groom eat bread together, as do any who join. The boy has reached the age of practical understanding called pe’utot.
-- תשעה גברים גדולים הכשרים למניין ובהם החתן אוכלים פת יחד, וכך עושים גם המצטרפים. הילד הגיע לעונת הפעוטות.
-- For zimun the main text counts this boy toward ten. Rema records a custom excluding him, which would change the result when only the boy joins.
-- לזימון גוף הסעיף מצרף ילד כזה לעשרה. הרמ״א מביא מנהג שלא לצרפו, ולפיו התוצאה משתנה כשהילד לבדו מצטרף.
def oc (f0 f1 : Bool) : Answer := (if f0 then .yes else (if f1 then .yes else .no))
-- eh-62-4 · אין מברכים ברכת חתנים אלא בעשרה גדולים ובני חורין וחתן מן המנין בין כשאומרים אותה בשעת נשואין בין כשאומרים אותה אחר ברכת המזון
-- Main text
-- גוף הסעיף
-- The same diners consider the full wedding blessings after grace. Assume all other requirements are met.
-- אותם סועדים מבקשים לברך את כל שבע הברכות לאחר ברכת המזון. מניחים שכל שאר התנאים מתקיימים.
-- The groom counts among the nine. A tenth adult is needed for the full blessings, regardless of the boy's understanding.
-- החתן נמנה עם התשעה. לכל הברכות נדרש עשירי גדול, גם אם הילד יודע למי מברכים.
def eh (f0 f1 : Bool) : Answer := (if f0 then (if f1 then .yes else .no) else (if f1 then .yes else .no))
def evaluate (mask : Nat) := [oc (mask.testBit 0) (mask.testBit 1), eh (mask.testBit 0) (mask.testBit 1)]
theorem published : check 2 evaluate [[.no, .no], [.yes, .no], [.yes, .yes], [.yes, .yes]] [some 1, some 0, some 1, some 1] = true := by decide
theorem counterexample : compareAnswers (evaluate 1) = .split := by decide
end CrossBook.wedding_quorum
