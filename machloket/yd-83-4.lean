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

namespace Machloket.yd_83_4

-- Can one scale identify all three fish pieces as permitted? / האם קשקשת אחת מספיקה להתיר את שלוש חתיכות הדג?
-- The fourth piece fits none of the joins. Be’er Yitzchak invokes matching as evidence of identity. A competing fit would require another test. / החתיכה הרביעית אינה מתאימה לשום חיבור. באר יצחק מביא התאמה כראיה לזיהוי. התאמה מתחרה טעונה בירור נפרד.
-- f0 = The three pieces fit together closely / שלוש החתיכות מתחברות יפה
-- f1 = The cut pattern itself also indicates one fish / גם צורת החיתוך מעידה על דג אחד

-- Shakh / ש״ך (direct) · Siftei Kohen on Shulchan Arukh, Yoreh De'ah 83:4:1
-- דהיינו שמתחברות יפה מותר וא"צ שיהא נראה מתוך חיתוכן
def position0 (f0 _f1 : Bool) : Answer :=
  (if f0 then .yes else .no)

-- Bach / ב״ח (reported) · Siftei Kohen on Shulchan Arukh, Yoreh De'ah 83:4:1
-- דלרש"י תרוייהו בעינן ופסק כך הלכה
def position1 (f0 f1 : Bool) : Answer :=
  (if f0 then (if f1 then .yes else .no) else .no)

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.no, .no],
     [.yes, .no],
     [.no, .no],
     [.yes, .yes]]
    true [1, 1, 1, 1] = true := by decide

end Machloket.yd_83_4
