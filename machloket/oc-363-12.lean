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

namespace Machloket.oc_363_12

-- Is a new lechi beside a four-cubit projection in a wide alley sufficiently distinct? / במבוי רחב, האם לחי חדש לצד בליטה של ארבע אמות ניכר דיו?
-- Both markers have the same color. Tashbetz doubts paint alone on a wall. The tests here concern the dimensions of a separate post. / הצבע זהה. התשב״ץ מסתפק בצבע בלבד על כותל. המבחנים כאן עוסקים במידות של עמוד נפרד.
-- f0 = Different thickness / עובי שונה
-- f1 = Different height / גובה שונה

-- Rashi · first reading / רש״י · לשון ראשונה (reported) · Kaf HaChayim on Shulchan Arukh, Orach Chayim 363:79:1
-- ורש"י כתב בלשון ראשון דגם אם עשה גובה או נמוך מהבליטה מועיל
def position0 (f0 f1 : Bool) : Answer :=
  (if f0 then .yes else (if f1 then .yes else .no))

-- Mechaber via Kaf HaChayim / מחבר לפי כף החיים (reported) · Kaf HaChayim on Shulchan Arukh, Orach Chayim 363:79:1
-- אבל דעת המחבר אינו כן
def position1 (f0 _f1 : Bool) : Answer :=
  (if f0 then .yes else .no)

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.no, .no],
     [.yes, .yes],
     [.yes, .no],
     [.yes, .yes]]
    true [2, 2, 2, 2] = true := by decide

end Machloket.oc_363_12
