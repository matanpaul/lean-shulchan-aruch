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

namespace Machloket.yd_84_12

-- At twelve months, does this reading raise a preservation doubt about ants solely because of the medium? / בתום שנים עשר חודש, האם לפי קריאה זו עצם סוג הנוזל מעורר ספק בשימור הנמלים?
-- The objection challenges a blanket extension to liquids. Sugar’s preserving effect needs separate evidence. Arukh HaShulchan distinguishes intact insects from dissolving fragments. / ההשגה היא על הכללת כל נוזל. כוח השימור של סוכר טעון ראיה משלו. ערוך השולחן מבחין בין שרץ שלם לשברים הנימוחים.
-- f0 = Plain water instead of honey / מים רגילים במקום דבש
-- f1 = Only fragments remain, instead of whole bodies / נותרו רק שברים במקום נמלים שלמות

-- Broad view in Kaf HaChayim / הדעה המרחיבה בכף החיים (reported) · Kaf HaChayim on Shulchan Arukh, Yoreh De'ah 84:129:1
-- דלאו דוקא דבש אלא ה"ה מים וכל דבר לח
def position0 (_f0 f1 : Bool) : Answer :=
  (if f1 then .unknown else .yes)

-- Kenesset HaGedolah / כנסת הגדולה (reported) · Kaf HaChayim on Shulchan Arukh, Yoreh De'ah 84:129:1
-- ואין נראה לי כן. כנה"ג
def position1 (f0 f1 : Bool) : Answer :=
  (if f0 then (if f1 then .unknown else .no) else (if f1 then .unknown else .yes))

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.yes, .yes],
     [.yes, .no],
     [.unknown, .unknown],
     [.unknown, .unknown]]
    true [1, 1, 1, 1] = true := by decide

end Machloket.yd_84_12
