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

namespace Machloket.oc_54_3

-- After Yishtabbach and before Kaddish, does this interruption fit the recommended practice? / בין ישתבח לקדיש, האם ההפסק מתאים להנהגה המומלצת?
-- Assume the other prayer conditions are met. Extending the responsum to an urgent announcement relies on Taz calling return of lost property a mitzvah elsewhere. / מניחים ששאר תנאי התפילה מתקיימים. הרחבת התשובה להכרזה דחופה נשענת על דברי הט״ז במקום אחר שהשבת אבדה היא מצווה.
-- f0 = The need is immediate / הצורך מיידי
-- f1 = Announcing a lost item instead of explaining the prayer / הכרזה על אבדה במקום הסבר התפילה

-- B’Mareh HaBazak / במראה הבזק (direct) · B'Mareh HaBazak Volume I 1:9
-- יש להפסיק רק אם חשוב באותו רגע
def position0 (f0 _f1 : Bool) : Answer :=
  (if f0 then .yes else .no)

-- Kaf HaChayim / כף החיים (direct) · Kaf HaChayim on Shulchan Arukh, Orach Chayim 54:11:1
-- שלא להפסיק בדיבור בין ישתבח ליוצר אפילו לצורך מצוה
def position1 (_f0 _f1 : Bool) : Answer :=
  .no

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.no, .no],
     [.yes, .no],
     [.no, .no],
     [.yes, .no]]
    true [1, 1, 3, 3] = true := by decide

end Machloket.oc_54_3
