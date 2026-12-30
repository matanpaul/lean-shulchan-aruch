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

namespace Machloket.oc_451_14

-- In the Yoreh De’ah comparison, is this pot lid treated as used within the day? / בהשוואה ליורה דעה, האם הכיסוי נידון כבן יומו?
-- Arukh HaShulchan reports this dispute separately from Passover. The model isolates the age of absorbed taste. It leaves copper, returning steam and the required treatment for Passover undecided. / ערוך השולחן מביא מחלוקת זו בנפרד מפסח. המודל מבודד את גיל הבליעה ומשאיר לבירור את דין הנחושת, הזיעה החוזרת וההכשרה לפסח.
-- f0 = Deep and narrow instead of shallow / עמוק וצר במקום שטוח
-- f1 = Last hot use within 24 hours instead of earlier / השימוש החם האחרון בתוך יממה במקום לפני יותר מיממה

-- Stringent lid rule / הדעה המחמירה בכיסוי (reported) · Arukh HaShulchan, Orach Chaim 451:27
-- דמשוינן אינו בן יומו כבן יומו
def position0 (f0 f1 : Bool) : Answer :=
  (if f0 then .yes else (if f1 then .yes else .no))

-- Dissenters · ordinary time test / החולקים · מבחן הזמן הרגיל (reported) · Arukh HaShulchan, Orach Chaim 451:27
-- ואף שרבים חולקים שם על זה
def position1 (_f0 f1 : Bool) : Answer :=
  (if f1 then .yes else .no)

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.no, .no],
     [.yes, .no],
     [.yes, .yes],
     [.yes, .yes]]
    true [1, 1, 1, 1] = true := by decide

end Machloket.oc_451_14
