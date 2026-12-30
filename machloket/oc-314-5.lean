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

namespace Machloket.oc_314_5

-- May a detached leaf be folded into a temporary wine spout on Shabbat? / האם אפשר לקפל בשבת עלה תלוש למרזב זמני ליין?
-- Arukh HaShulchan includes other trees. We assume the same channel and the same risk of plucking. The ready supply answers only the plucking concern. / ערוך השולחן כולל אילנות אחרים. הנחנו אותו מרזב ואותו חשש קטימה. ריבוי עלים מוכנים עונה רק לחשש הקטימה.
-- f0 = Many detached leaves are available / יש הרבה עלים קטומים
-- f1 = A grape leaf instead of myrtle / עלה גפן במקום הדס

-- Arukh HaShulchan · spout / ערוך השולחן · מרזב (direct) · Arukh HaShulchan, Orach Chaim 314:13
-- דגזרינן אם אתה מתירו בזה יאמר שמותר לתקן מרזב
def position0 (_f0 _f1 : Bool) : Answer :=
  .no

-- Rosh and Tur · plucking / רא״ש וטור · קטימה (reported) · Arukh HaShulchan, Orach Chaim 314:13
-- אם יש לו הרבה קטומים דלא אתי למיקטם – מותר
def position1 (f0 _f1 : Bool) : Answer :=
  (if f0 then .yes else .no)

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.no, .no],
     [.no, .yes],
     [.no, .no],
     [.no, .yes]]
    true [1, 1, 3, 3] = true := by decide

end Machloket.oc_314_5
