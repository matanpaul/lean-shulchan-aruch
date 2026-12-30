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

namespace Machloket.eh_62_2

-- May two unrelated brides be praised together in one town? / האם מותר לקלס יחד שתי כלות שאינן קרובות בעיר אחת?
-- The dissent fears resentment even with ample praise. Applying this to banquet honors is an analogy. Radbaz addresses joint blessings for grooms, a different act. / הדעה החולקת חוששת לאיבה גם כשיש שפע קילוס. היישום על כיבודים בסעודה הוא בדרך היקש. הרדב״ז דן במעשה אחר, ברכה משותפת לחתנים.
-- f0 = There is enough praise for the first bride / יש די קילוס לכלה הראשונה
-- f1 = There is enough praise for the second bride / יש די קילוס לכלה השנייה

-- First view in the Gra / דעה ראשונה בגר״א (reported) · Beur HaGra on Shulchan Arukh, Even HaEzer 62:8
-- אא"כ יש שם כדי קילוס לזו וכדי קילוס לזו
def position0 (f0 f1 : Bool) : Answer :=
  (if f0 then (if f1 then .yes else .no) else .no)

-- Dissent in the Gra / הדעה החולקת בגר״א (reported) · Beur HaGra on Shulchan Arukh, Even HaEzer 62:8
-- רשב"א אומר אעפ"כ אסור משום איבה
def position1 (_f0 _f1 : Bool) : Answer :=
  .no

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.no, .no],
     [.no, .no],
     [.no, .no],
     [.yes, .no]]
    true [3, 3, 3, 3] = true := by decide

end Machloket.eh_62_2
