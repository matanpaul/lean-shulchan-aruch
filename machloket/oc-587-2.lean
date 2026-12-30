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

namespace Machloket.oc_587_2

-- When the blower exits the pit mid-blast, does the listener have reason to repeat because of possible echo? / כשהתוקע יוצא מן הבור באמצע התקיעה, האם יש לשומע טעם לחזור ולשמוע מחשש הברה?
-- The leniency concerns sound traveling into the pit. Mishnah Berurah recommends repetition without a blessing for the listener remaining below in doubt. Doubt while following and the reverse walk are separate questions. / הקולא נוגעת לקול הנכנס לבור. המשנה ברורה מציע לשומע הנשאר למטה ומסופק לחזור בלי ברכה. ספק אצל היוצא עם התוקע והליכה בכיוון ההפוך טעונים בירור נפרד.
-- f0 = The listener stays inside instead of following the blower out / השומע נשאר בבור במקום לצאת עם התוקע
-- f1 = Direct sound is uncertain instead of confirmed throughout / יש ספק אם נשמע קול שופר ממש במקום ודאות לאורך כל התקיעה

-- Lenient view / דעת המקילים (reported) · Mishnah Berurah 587:10
-- דדוקא מבפנים לחוץ נשמע קול הברה אבל לא מבחוץ לפנים
def position0 (f0 f1 : Bool) : Answer :=
  (if f0 then .no else (if f1 then .unknown else .no))

-- Mishnah Berurah · precaution / משנה ברורה · לחומרא (direct) · Mishnah Berurah 587:10
-- לתקוע שנית בלי ברכה אם אינו ברור להם שקול שופר שמעו
def position1 (f0 f1 : Bool) : Answer :=
  (if f0 then (if f1 then .yes else .no) else (if f1 then .unknown else .no))

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.no, .no],
     [.no, .no],
     [.unknown, .unknown],
     [.no, .yes]]
    true [3, 3, 3, 3] = true := by decide

end Machloket.oc_587_2
