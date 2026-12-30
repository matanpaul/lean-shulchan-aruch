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

namespace Machloket.yd_216_7

-- A sale mandate names two agents. Does the action taken meet its authorization requirement? / בהרשאה למכירה הנוקבת בשני שמות, האם הפעולה ממלאת את דרישת ההרשאה?
-- Rashba addresses loan permission. Applying his treatment of two names to agents selling property depends on how joint language is understood in a deed. / הרשב״א דן ברשות להלוות. העברת הפירוש לשני שלוחי מכירה תלויה במשמעות לשון השיתוף בשטר.
-- f0 = Both agents acted instead of one alone / שני השלוחים פעלו במקום אחד בלבד
-- f1 = The mandate expressly says “together” / נאמר במפורש ״יחדיו״

-- Sha’ar Mishpat following Rema / שער משפט בעקבות הרמ״א (reported) · Pitchei Teshuva on Shulchan Arukh, Choshen Mishpat 123:1
-- א"כ ה"ה הכא הרשות ביד א' מהם למכרו לבדו
def position0 (f0 f1 : Bool) : Answer :=
  (if f0 then .yes else (if f1 then .no else .yes))

-- Mizrachi as applied by Sha’ar Mishpat / הרא״ם לפי שער משפט (reported) · Pitchei Teshuva on Shulchan Arukh, Choshen Mishpat 123:1
-- דוקא שניהם יחד א"כ ה"ה בשטרות נמי
def position1 (f0 _f1 : Bool) : Answer :=
  (if f0 then .yes else .no)

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.yes, .no],
     [.yes, .yes],
     [.no, .no],
     [.yes, .yes]]
    true [0, 0, 0, 0] = true := by decide

end Machloket.yd_216_7
