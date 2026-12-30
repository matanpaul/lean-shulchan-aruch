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

namespace Machloket.yd_98_4

-- Does the food reach sixty times the required measure after a partial dip of a one-piece metal utensil? / לאחר תחיבה חלקית של כלי מתכת העשוי מקשה אחת, האם בתבשיל יש שישים כנגד השיעור הנדרש?
-- Kaf HaChayim gives weight to the whole utensil for small losses and relies on the immersed portion for substantial losses. Terumat HaDeshen reports the whole-spoon measure. For the immersed portion, sixty quarters equal fifteen utensils and sixty halves equal thirty. Extending either calculation to a fork assumes the same transfer rule. / בהפסד מועט כף החיים חושש לשיעור כל הכלי ובהפסד מרובה סומך על שיעור החלק שנכנס. תרומת הדשן מביא שיעור כנגד כל הכף. לפי החלק שנכנס, שישים רבעים הם חמישה עשר כלים ושישים חצאים שלושים. ההשוואה למזלג מניחה אותו דין פליטה.
-- f0 = Half immersed instead of one quarter / הוכנס חצי הכלי במקום רבע
-- f1 = Food volume equals 60 whole utensils instead of 20 / נפח התבשיל כנגד שישים כלים שלמים במקום עשרים

-- Whole utensil · Kaf HaChayim / כל הכלי · כף החיים (reported) · Kaf HaChayim on Shulchan Arukh, Yoreh De'ah 98:56:1
-- ויש מי שמחמיר בכף של מתכת להצריך ס' כנגד כולו
def position0 (_f0 f1 : Bool) : Answer :=
  (if f1 then .yes else .no)

-- Immersed portion · Kaf HaChayim / החלק שנכנס · כף החיים (direct) · Kaf HaChayim on Shulchan Arukh, Yoreh De'ah 98:56:1
-- ואין לשער אלא רק כנגד מה שנכנס בתוך התבשיל
def position1 (f0 f1 : Bool) : Answer :=
  (if f0 then (if f1 then .yes else .no) else .yes)

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.no, .yes],
     [.no, .no],
     [.yes, .yes],
     [.yes, .yes]]
    true [0, 0, 0, 0] = true := by decide

end Machloket.yd_98_4
