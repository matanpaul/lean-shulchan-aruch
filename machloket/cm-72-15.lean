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

namespace Machloket.cm_72_15

-- Does the stated reason for accepting payment instead of the lender’s oath hold for an identical, affordable substitute? / האם מתקיים הטעם לקבלת תשלום במקום שבועת המלווה כשיש תחליף זהה במחיר המוצע?
-- We isolate suspicion and loss as tests. Urim considers both. Neither prescribes a delivery deadline. Only the lender owes an oath. / אנו מבודדים חשד והפסד כמבחנים. האורים דן בשניהם. אין כאן מועד אספקה מפורש. רק המלווה חייב שבועה.
-- f0 = Reason to suspect the lender covets this pledge / יש חשש שהמלווה חומד דווקא משכון זה
-- f1 = Delay costs the borrower a month of use / העיכוב מפסיד ללווה חודש שימוש

-- Sema / סמ״ע (direct) · Me'irat Einayim on Shulchan Arukh, Choshen Mishpat 72:44
-- ליכא לחושדו שמא עיניו נתן בה
def position0 (f0 _f1 : Bool) : Answer :=
  (if f0 then .no else .yes)

-- Urim / אורים (direct) · Urim VeTumim, Urim 72:54
-- תו ליכא לגבי לוה קפידא
def position1 (_f0 f1 : Bool) : Answer :=
  (if f1 then .no else .yes)

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.yes, .yes],
     [.no, .yes],
     [.yes, .no],
     [.no, .no]]
    true [1, 1, 2, 1] = true := by decide

end Machloket.cm_72_15
