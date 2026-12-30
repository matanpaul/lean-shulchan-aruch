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

namespace Machloket.cm_171_3

-- May the partners divide the entire plot under the Babylonian workday measure? / האם השותפים יכולים לחלק את כל השטח לפי שיעור יום עבודה בבבל?
-- Ba’er Hetev reports the dispute at one and a half days. Two and a half is our extension. Neither settles the count of thirty-five trees. / באר היטב מביא את המחלוקת ביום ומחצה. יומיים ומחצה הם הרחבה שלנו. אין כאן הכרעה בשלושים וחמישה אילנות.
-- f0 = Two whole workdays per share instead of one / שני ימי עבודה שלמים לכל חלק במקום אחד
-- f1 = An additional half day per share / נוסף חצי יום לכל חלק

-- Sema / סמ״ע (reported) · Ba'er Hetev on Shulchan Arukh, Choshen Mishpat 171:6
-- פעולת יום ומחצה חולקים
def position0 (_f0 _f1 : Bool) : Answer :=
  .yes

-- Taz’s inclination / נטיית הט״ז (reported) · Ba'er Hetev on Shulchan Arukh, Choshen Mishpat 171:6
-- והמותר הוא בשותפות
def position1 (_f0 f1 : Bool) : Answer :=
  (if f1 then .no else .yes)

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.yes, .yes],
     [.yes, .yes],
     [.yes, .no],
     [.yes, .no]]
    true [2, 3, 2, 3] = true := by decide

end Machloket.cm_171_3
