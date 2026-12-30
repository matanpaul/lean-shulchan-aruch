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

namespace Machloket.eh_169_12

-- For a weak levir unable to stand unaided, is seated shoe removal acceptable at this stage? / ליבם חלש שאינו יכול לעמוד לבדו, האם חליצת המנעל בישיבה מתקבלת בשלב זה?
-- Assume proper foot pressure. The seif covers completed removal and inability to stand. Terumat HaDeshen concerns an ill woman. Beit Shmuel’s staff addresses the man specifically. / מניחים שהרגל נדחקה כראוי. הסעיף עוסק בדיעבד ובאי יכולת לעמוד. תרומת הדשן דן באישה חולה. עצת המקל של בית שמואל עוסקת ביבם עצמו.
-- f0 = He can stand with a staff / הוא יכול לעמוד בעזרת מקל
-- f1 = Removal already occurred instead of being planned / החליצה כבר נעשתה ולא רק מתוכננת

-- Beit Shmuel / בית שמואל (direct) · Beit Shmuel 169:12
-- ואם יבם חלש או זקן נותנין לו מקל בידו לסמוך עליו
def position0 (f0 f1 : Bool) : Answer :=
  (if f0 then (if f1 then .yes else .no) else .yes)

-- Rambam via Beit Shmuel / רמב״ם בבית שמואל (reported) · Beit Shmuel 169:12
-- אפילו לכתחלה חליצת המנעל מות' בישיבה
def position1 (_f0 _f1 : Bool) : Answer :=
  .yes

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.yes, .yes],
     [.no, .yes],
     [.yes, .yes],
     [.yes, .yes]]
    true [1, 1, 1, 1] = true := by decide

end Machloket.eh_169_12
