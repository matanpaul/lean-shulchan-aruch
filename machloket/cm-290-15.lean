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

namespace Machloket.cm_290_15

-- May a guardian assess charity against orphans who can afford it? / האם אפוטרופוס רשאי לפסוק צדקה על יתומים האמודים לכך?
-- The first model gives court permission the broad scope Taz questions. Chatam Sofer discusses standing in a burial expense case. / המודל הראשון נותן לרשות בית הדין את ההיקף הרחב שעליו מקשה הט״ז. החתם סופר דן בכבוד בהוצאות קבורה.
-- f0 = Court expressly authorizes the assessment / בית הדין נתן רשות מפורשת
-- f1 = The gift enhances the orphans’ standing / המתנה מקנה ליתומים שם טוב

-- Maggid Mishneh via Sema / מגיד משנה בסמ״ע (reported) · Me'irat Einayim on Shulchan Arukh, Choshen Mishpat 290:43
-- אבל אם לטלו רשות מב"ד רשאין
def position0 (f0 f1 : Bool) : Answer :=
  (if f0 then .yes else (if f1 then .yes else .no))

-- Taz / ט״ז (direct) · Turei Zahav on Shulchan Arukh, Choshen Mishpat 290:3
-- אין חילוק בין ב"ד לאפטרופס
def position1 (_f0 f1 : Bool) : Answer :=
  (if f1 then .yes else .no)

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.no, .no],
     [.yes, .no],
     [.yes, .yes],
     [.yes, .yes]]
    true [1, 1, 1, 1] = true := by decide

end Machloket.cm_290_15
