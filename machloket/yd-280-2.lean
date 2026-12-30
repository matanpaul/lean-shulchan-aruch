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

namespace Machloket.yd_280_2

-- With one worn sheet, does this repair meet the proposed three-sheet standard from the outset? / כשבלתה יריעה אחת, האם התיקון עומד לכתחילה בדרישת שלוש היריעות לפי ההצעה?
-- We count actual replacements under Shakh’s wording. He does not discuss retracing. HaElef Lekha Shlomo offers a workaround without settling the dispute. Assume a match after retracing. / בלשון הש״ך מנינו החלפות בפועל. הוא אינו דן בהעברת קולמוס. האלף לך שלמה מציע פתרון בלי להכריע במחלוקת. מניחים שהחידוש יוצר התאמה.
-- f0 = Replace both neighboring sheets too, instead of keeping them / מחליפים גם את שתי היריעות הסמוכות במקום להשאירן
-- f1 = The same scribe also retraces both neighbors to match / אותו סופר גם מעביר קולמוס על שתי הסמוכות כדי להשוותן

-- Shakh · literal replacement / ש״ך · החלפה כפשוטה (direct) · Siftei Kohen on Shulchan Arukh, Yoreh De'ah 280:9:1
-- צריך להחליף ג'
def position0 (f0 _f1 : Bool) : Answer :=
  (if f0 then .yes else .no)

-- HaElef Lekha Shlomo · proposal / האלף לך שלמה · הצעה (direct) · HaElef Lekha Shlomo, Yoreh Deah 276:1
-- ואז ע"י שיעבור עליהם קולמס מחדש לא מחזי כמנומר די בזה
def position1 (f0 f1 : Bool) : Answer :=
  (if f0 then .yes else (if f1 then .yes else .no))

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.no, .no],
     [.yes, .yes],
     [.no, .yes],
     [.yes, .yes]]
    true [2, 2, 2, 2] = true := by decide

end Machloket.yd_280_2
