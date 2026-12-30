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

namespace Machloket.eh_64_3

-- Are first marital relations permitted at the chosen time despite the risk of hurried slaughter? / האם מצד החשש שימהר לשחוט מותר לבעול בתחילה במועד שנבחר?
-- The students fear hurried slaughter before Shabbat ends for the meal afterward. They give no express exception for complete preparation. Neither argument fixes the Sunday wedding custom discussed separately from Friday practice. / התלמידים חוששים שימהר לשחוט לפני צאת השבת לצורך סעודת מוצאי שבת. אין בדבריהם חריג מפורש להכנה מלאה. אין מכאן הכרעה על מנהג נישואין ביום ראשון מכוח המנהג בערב שבת.
-- f0 = Saturday night instead of Friday night / מוצאי שבת במקום ליל שבת
-- f1 = All feast preparations finished before Shabbat / כל הכנות הסעודה הסתיימו לפני שבת

-- Students of Rabbeinu Yonah / תלמידי רבנו יונה (reported) · Shita Mekubetzet on Ketubot 5a:6
-- ומ"מ למדנו דבמוצאי שבת אסור גזרה שמא ישחוט בן עוף
def position0 (f0 f1 : Bool) : Answer :=
  (if f0 then (if f1 then .unknown else .no) else .yes)

-- R. Meir Halevi / ר׳ מאיר הלוי (reported) · Shita Mekubetzet on Ketubot 5a:6
-- כל שכן דבמוצאי שבת מותר
def position1 (_f0 _f1 : Bool) : Answer :=
  .yes

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.yes, .yes],
     [.no, .yes],
     [.yes, .yes],
     [.unknown, .yes]]
    true [1, 1, 1, 1] = true := by decide

end Machloket.eh_64_3
