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

namespace Machloket.yd_240_9

-- When quoting a deceased parent, does this reading require the atonement formula? / כשמביאים שמועה מפי הורה שנפטר, האם לפי שיטה זו צריך לומר או לכתוב ״הריני כפרת משכבו״?
-- Tashbetz reports use of the formula in books for a teacher. Recording a speech combines live delivery with durable storage. The status of replay remains open. / התשב״ץ מעיד על השימוש בנוסח בספרים בהזכרת רב. בהקלטת נאום יש דיבור חי ושמירה לאורך זמן. דין ההשמעה החוזרת נשאר פתוח.
-- f0 = In lasting writing instead of live speech / בכתב מתקיים במקום בדיבור חי
-- f1 = After twelve months instead of within them / לאחר שנים עשר חודש במקום בתוכם

-- Lenient view in Rema / הדעה המקילה ברמ״א (reported) · Arukh HaShulchan, Yoreh De'ah 240:31
-- דהא כתיבתו מתקיימת לאחר שנים עשר חודש
def position0 (f0 f1 : Bool) : Answer :=
  (if f0 then .no else (if f1 then .no else .yes))

-- Strict practice in Arukh HaShulchan / המנהג המחמיר בערוך השולחן (reported) · Arukh HaShulchan, Yoreh De'ah 240:31
-- ויש מחמירים אפילו בכתיבה, וכן נוהגין
def position1 (_f0 f1 : Bool) : Answer :=
  (if f1 then .no else .yes)

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.yes, .yes],
     [.no, .yes],
     [.no, .no],
     [.no, .no]]
    true [1, 1, 1, 1] = true := by decide

end Machloket.yd_240_9
