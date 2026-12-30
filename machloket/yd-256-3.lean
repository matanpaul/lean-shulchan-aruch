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

namespace Machloket.yd_256_3

-- Does the proposed reason for requiring three charity collectors apply to this fund? / האם הטעם המוצע לדרישת שלושה בגביית צדקה חל בקופה זו?
-- We isolate individual assessment and immediate distribution as alternative explanations. Mishpetei Uziel supports the judicial analogy. Other staffing requirements are outside this comparison. / השומה האישית והחלוקה המיידית נבדקות כטעמים חלופיים. משפטי עוזיאל מחזק את ההשוואה לדין. יתר דרישות המינוי אינן נבדקות כאן.
-- f0 = Collectors assess each contribution instead of collecting fixed sums / הגובים שמים כל תרומה במקום לגבות סכום קצוב
-- f1 = Immediate distribution instead of later distribution / חלוקה מיד במקום במועד מאוחר

-- Rif and Rambam in Gra / רי״ף ורמב״ם בגר״א (reported) · Beur HaGra on Shulchan Arukh, Yoreh De'ah 256:6
-- כפי' הרי"ף ורמב"ם
def position0 (f0 _f1 : Bool) : Answer :=
  (if f0 then .yes else .no)

-- Yerushalmi in Gra / ירושלמי בגר״א (reported) · Beur HaGra on Shulchan Arukh, Yoreh De'ah 256:6
-- תמחוי בג' מפני שהוא על אתר
def position1 (_f0 f1 : Bool) : Answer :=
  (if f1 then .yes else .no)

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.no, .no],
     [.yes, .no],
     [.no, .yes],
     [.yes, .yes]]
    true [1, 1, 2, 1] = true := by decide

end Machloket.yd_256_3
