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

namespace Machloket.oc_370_7

-- Is this house exempt from contributing to the eruv as a shared passageway? / האם בית זה פטור מנתינת חלק בעירוב משום בית שער לרבים?
-- All households share one way out. Six is our application. Biur Halacha records Rabbenu Chananel’s reading to explain another text and explicitly declines to adopt it in practice. / כל הדיירים יוצאים בדרך אחת. שישה בתים הם יישום שלנו. ביאור הלכה מביא את פירוש רבנו חננאל להסברת מקור אחר ונמנע במפורש מלאמצו למעשה.
-- f0 = Outermost house instead of third from the inside / הבית החיצוני ביותר במקום השלישי מבפנים
-- f1 = Six houses instead of ten / שישה בתים במקום עשרה

-- Mishnah Berurah / משנה ברורה (direct) · Mishnah Berurah 370:52
-- ואינו חשיב דירה כיון שרבים עוברים עליו
def position0 (_f0 _f1 : Bool) : Answer :=
  .yes

-- Rabbenu Chananel / רבנו חננאל (reported) · Biur Halacha 370:7:1
-- שזולת האחרון שהוא דריסת הרגל לכולם לא מיקרי בית שער דרבים
def position1 (f0 _f1 : Bool) : Answer :=
  (if f0 then .yes else .no)

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.yes, .no],
     [.yes, .yes],
     [.yes, .no],
     [.yes, .yes]]
    true [0, 0, 2, 2] = true := by decide

end Machloket.oc_370_7
