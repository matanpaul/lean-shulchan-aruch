/- Optional research layer. Positions are interpretations of the cited passages.
   The kernel checks finite consequences only. An open answer is never a denial.
   Bit 0 represents the first displayed fact. -/
namespace Machloket

inductive Answer where
  | yes | no | unknown
  deriving DecidableEq, BEq, Repr

def opposition (row : List Answer) : Bool :=
  row.contains .yes && row.contains .no

def differs (row : List Answer) : Bool :=
  row.any fun a => row.any fun b => a != b

def changes (width a b : Nat) : Nat :=
  ((List.range width).filter fun i => a.testBit i != b.testBit i).length

/-- Check every row, the kind of difference, and a minimum-distance witness
    from each starting assignment. In a tie the smallest mask wins. -/
def certificate (width : Nat) (run : Nat → List Answer)
    (rows : List (List Answer)) (hasOpposition : Bool) (nearest : List Nat) : Bool :=
  let states := List.range (2 ^ width)
  let targets := states.filter fun i =>
    if hasOpposition then opposition (run i) else differs (run i)
  states.map run == rows &&
    states.any (fun i => opposition (run i)) == hasOpposition &&
    nearest.length == states.length &&
    (states.zip nearest).all fun (i, j) =>
      targets.contains j && targets.all fun k =>
        let x := changes width i j
        let y := changes width i k
        x < y || (x == y && j <= k)

end Machloket

namespace Machloket.oc_634_4

-- In a large sukkah, does the concern about following the table still apply? / בסוכה גדולה, האם נותר החשש שיימשך אחר שולחנו?
-- We compare dining at a table. A serving cart used only for deliveries may leave the diner with no reason to reach outside. Uziel discusses the size needed to fit a table. / ההשוואה היא בסעודה ליד שולחן. עגלת הגשה המשמשת רק להעברה עשויה לייתר את הושטת היד החוצה. הרב עוזיאל דן בשיעור המקום הדרוש לשולחן.
-- f0 = Enough of the table is inside the sukkah instead of all of it in the house / חלק מספיק מהשולחן בסוכה במקום כולו בבית
-- f1 = The diner is entirely inside instead of head and most of the body / הסועד כולו בסוכה במקום ראשו ורובו

-- Many authorities via Magen Avraham / רבים המובאים במגן אברהם (reported) · Magen Avraham 634:2
-- גם בשלחנו תוך הבית רבים מכשירים בסוכה גדולה
def position0 (_f0 _f1 : Bool) : Answer :=
  .no

-- Magen Avraham / מגן אברהם (direct) · Magen Avraham 634:2
-- אבל אם שלחנו בבית אפי' הוא יושב כולו בסוכה גזרינן שמא ימשך אחר שלחנו
def position1 (f0 _f1 : Bool) : Answer :=
  (if f0 then .no else .yes)

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.no, .yes],
     [.no, .no],
     [.no, .yes],
     [.no, .no]]
    true [0, 0, 2, 2] = true := by decide

end Machloket.oc_634_4
