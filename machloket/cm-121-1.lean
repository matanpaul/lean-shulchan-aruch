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

namespace Machloket.cm_121_1

-- Can the creditor fault the sender for using a route known to be dangerous when dispatching payment? / האם המלווה יכול לבוא בטענה על השולח שבחר בדרך הידועה כמסוכנת בשעת השילוח?
-- We test Shakh’s proposed reading of the Tur. Chiddushei HaRim discusses complying with instructions. Danger arising later needs a separate test. / נבדקת הצעת הש״ך בדעת הטור. חידושי הרי״ם דן בקיום ההוראות. סכנה שהתחדשה בדרך טעונה בירור נפרד.
-- f0 = Creditor named the messenger instead of leaving the choice open / המלווה קבע מי השליח במקום להשאיר את הבחירה לשולח
-- f1 = Creditor explicitly authorized that route / המלווה הרשה במפורש לשלוח בדרך זו

-- Sema / סמ״ע (direct) · Me'irat Einayim on Shulchan Arukh, Choshen Mishpat 121:4
-- לא על המשלח התלונה כ"א אשליח
def position0 (f0 f1 : Bool) : Answer :=
  (if f0 then .no else (if f1 then .no else .yes))

-- Shakh’s objection / קושיית הש״ך (direct) · Siftei Kohen on Shulchan Arukh, Choshen Mishpat 121:5:1
-- לא הרשהו אלא בדרך שבני אדם רגילים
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

end Machloket.cm_121_1
