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

namespace Machloket.oc_320_17

-- Does a handled wiping pad meet the proposed explanation for permitting a sponge? / האם כרית ניגוב בעלת ידית עומדת בטעם המוצע להיתר ספוג?
-- These are tests of the analogy. Raavad treats squeezing a sponge as inevitable. Applying his vessel comparison to another pad is our inference. Uziel’s discussion of waste does not establish either condition. / אלה מבחנים להיקש. הראב״ד רואה סחיטה בספוג כהכרחית. החלת דימוי הכלי על כרית אחרת היא הסקתנו. הדיון של הרב עוזיאל במים ההולכים לאיבוד אינו מוכיח אף תנאי.
-- f0 = Wiping necessarily squeezes the pad / הקינוח מחייב סחיטת הכרית
-- f1 = The pad releases water like a vessel being emptied / יציאת המים דומה להרקה מכלי

-- Rambam and Rashi / רמב״ם ורש״י (reported) · Magen Avraham 320:19
-- והרמב"ם ורש"י כתבו דכשיש לו בית אחיזה אז אפשר בלא סחיטה
def position0 (f0 _f1 : Bool) : Answer :=
  (if f0 then .no else .yes)

-- Raavad · vessel test / ראב״ד · דימוי לכלי (reported) · Magen Avraham 320:19
-- אעפ"י שסוחט ה"ל כמריק מצלוחית מים
def position1 (_f0 f1 : Bool) : Answer :=
  (if f1 then .yes else .no)

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.yes, .no],
     [.no, .no],
     [.yes, .yes],
     [.no, .yes]]
    true [0, 0, 0, 3] = true := by decide

end Machloket.oc_320_17
