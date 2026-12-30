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

namespace Machloket.oc_588_3

-- Three blowers sound identical ordered sequences in unison. Does the listener receive credit for at least the selected number? / שלושה תוקעים משמיעים יחד סדרי תש״ת זהים. האם השומע יוצא ידי המספר הנבחר לפחות?
-- We credit at most the intended number. Biur Halacha reads the one-sequence view as requiring focus on one. This comparison excludes different stages sounded simultaneously. / במודל מזכים לכל היותר כמספר הסדרים שהתכוון אליהם. ביאור הלכה מפרש שהדעה המזכה באחת דורשת כוונה לאחת. אין כאן שלבים שונים הנשמעים בבת אחת.
-- f0 = Intended to count all three instead of focusing on one / התכוון לצאת בכולן במקום להתרכז באחת
-- f1 = Test for three sequences instead of one / בודקים יציאה ידי שלושה סדרים במקום סדר אחד

-- Rivash / ריב״ש (reported) · Kaf HaChayim on Shulchan Arukh, Orach Chayim 588:23:1
-- יצא ידי ג' תש"ת. כ"כ הריב"ש בתשו'
def position0 (f0 f1 : Bool) : Answer :=
  (if f0 then .yes else (if f1 then .no else .yes))

-- One sequence · Kaf HaChayim’s report / בבא אחת · מובא בכף החיים (reported) · Kaf HaChayim on Shulchan Arukh, Orach Chayim 588:23:1
-- דלא יצא אלא ידי בבא א'
def position1 (_f0 f1 : Bool) : Answer :=
  (if f1 then .no else .yes)

-- Biur Halacha · intent / ביאור הלכה · כוונה (direct) · Biur Halacha 588:3:1
-- אם כיון לצאת ידי כולם גם ידי אחד לא יצא
def position2 (f0 f1 : Bool) : Answer :=
  (if f0 then .no else (if f1 then .no else .yes))

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1),
   position2 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.yes, .yes, .yes],
     [.yes, .yes, .no],
     [.no, .no, .no],
     [.yes, .no, .no]]
    true [1, 1, 3, 3] = true := by decide

end Machloket.oc_588_3
