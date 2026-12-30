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

namespace Machloket.cm_67_20

-- Does a scholar’s declaration transferring debts to a qualified court suffice? / האם הצהרת תלמיד חכם המוסר חובות לבית דין ראוי מספיקה?
-- Tumim questions the proof about distance. Chatam Sofer had the court draw up a prozbul, leaving the letter alone untested in these two readings. / התומים מקשה על הראיה למרחק. החתם סופר הורה לבית הדין לכתוב פרוזבול. תוקף המכתב לבדו אינו מוכרע בשתי הקריאות.
-- f0 = In the judges’ presence instead of at a distance / בפני הדיינים במקום מרחוק
-- f1 = Writing alone instead of an oral declaration / כתב בלבד במקום אמירה בעל פה

-- R. Yechiel / ר׳ יחיאל (reported) · Urim VeTumim, Tumim 67:21
-- דאין מועיל כ"א בפני ב"ד
def position0 (f0 f1 : Bool) : Answer :=
  (if f0 then (if f1 then .unknown else .yes) else (if f1 then .unknown else .no))

-- Mordechai / מרדכי (reported) · Urim VeTumim, Tumim 67:21
-- והמרדכי חולק עליו מדברי ירושלמי
def position1 (_f0 f1 : Bool) : Answer :=
  (if f1 then .unknown else .yes)

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.no, .yes],
     [.yes, .yes],
     [.unknown, .unknown],
     [.unknown, .unknown]]
    true [0, 0, 0, 0] = true := by decide

end Machloket.cm_67_20
