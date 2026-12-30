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

namespace Machloket.oc_498_16

-- Is earth kept in a designated corner indoors available to cover blood on Yom Tov? / האם עפר השמור בקרן זווית מיוחדת בבית זמין לכיסוי הדם ביום טוב?
-- The readings differ over a single basket designated for the garden but kept indoors. Grouping baskets as a heap depends on their use as one reserve. The text gives no basket count for that inference. / המחלוקת היא בקופה אחת שיועדה לגינה ונשארה בבית. צירוף כמה קופות לציבור תלוי בשימוש בהן כמלאי אחד. אין במקור מניין קופות להסקה זו.
-- f0 = A substantial intact heap instead of one basket / ציבור גדול שנותר שלם במקום קופה אחת
-- f1 = Earmarked for the garden instead of unspecified use / יועד לגינה במקום שימוש סתמי

-- Mishnah Berurah · first reading / משנה ברורה · הסבר ראשון (direct) · Mishnah Berurah 498:81
-- ואפי' הניחם בקרן זוית לא מהני
def position0 (f0 f1 : Bool) : Answer :=
  (if f0 then .yes else (if f1 then .no else .yes))

-- Other authorities cited there / פוסקים אחרים המובאים שם (reported) · Mishnah Berurah 498:81
-- במכניסו לבית או לחצר אע"פ שלא הכניס אלא מלא קופה וייחד לו מקום אינו בטל
def position1 (_f0 _f1 : Bool) : Answer :=
  .yes

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.yes, .yes],
     [.yes, .yes],
     [.no, .yes],
     [.yes, .yes]]
    true [2, 2, 2, 2] = true := by decide

end Machloket.oc_498_16
