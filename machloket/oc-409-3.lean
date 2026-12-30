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

namespace Machloket.oc_409_3

-- Does the risk of snapping a thin reed invalidate an eruv placed on it at twilight? / האם חשש קטימת קנה דק פוסל עירוב המונח עליו בין השמשות?
-- Exclude shoots as tender as vegetables. Rashi identifies the soft-reed risk. The hard-reed branch leaves that particular trigger absent. Ritva stresses inability to bend it. Both use the se’if’s detached exception. / אין מדובר ברכים כירק. רש״י מצביע על החשש בקנה רך. בקשה חסר טעם מסוים זה. הריטב״א מדגיש שאין אפשרות להטות את הקנה. בשתי הקריאות אימצנו את החריג שבסעיף לתלוש.
-- f0 = Rigid reed instead of a flexible one / קנה קשה במקום קנה רך וגמיש
-- f1 = Detached and stuck into soil instead of rooted / תלוש ונעוץ במקום מחובר

-- Rashi · softness / רש״י · רכות (reported) · Biur Halacha 409:3:1
-- כך פירש"י בסוגיא דמשום דקנה רך הוא קרוב לודאי שיקטום
def position0 (f0 f1 : Bool) : Answer :=
  (if f0 then .no else (if f1 then .no else .yes))

-- Ritva · rigidity / ריטב״א · קשיות (reported) · Biur Halacha 409:3:1
-- וברך שרי דיכול לנטותו אבל בקשה שא"א לנטותו אסור
def position1 (f0 f1 : Bool) : Answer :=
  (if f0 then (if f1 then .no else .yes) else .no)

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.yes, .no],
     [.no, .yes],
     [.no, .no],
     [.no, .no]]
    true [0, 1, 0, 1] = true := by decide

end Machloket.oc_409_3
