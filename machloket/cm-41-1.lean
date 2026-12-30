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

namespace Machloket.cm_41_1

-- Does the replacement debt certificate pass the tearing requirement? / האם קיום שטר החוב עומד בדרישת הקריעה?
-- With silence the deciding court knows neither outcome and may presume proper action on Maharashdam’s reading. An intact original remains reusable. Permanent custody is a separate question. / בשתיקה אין הדיינים יודעים מה נעשה ולפי המהרשד״ם אפשר להניח שנהגו כדין. שטר שלם ניתן לשימוש חוזר. שמירה לצמיתות היא שאלה נפרדת.
-- f0 = Original actually torn / השטר המקורי נקרע בפועל
-- f1 = Court records what happened instead of remaining silent / בית הדין מתעד את המעשה במקום לשתוק

-- Maharashdam on Ramah / מהרשד״ם בדעת הרמ״ה (direct) · Responsa Maharashdam, Choshen Mishpat 52
-- אלא מיהדר אקריעה שאם לא קרעו פסול
def position0 (f0 f1 : Bool) : Answer :=
  (if f0 then .yes else (if f1 then .no else .yes))

-- Tumim on Ramah / תומים בדעת הרמ״ה (direct) · Urim VeTumim, Tumim 41:5
-- ולכך אי לא נכתב פסול
def position1 (f0 f1 : Bool) : Answer :=
  (if f0 then (if f1 then .yes else .no) else .no)

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.yes, .no],
     [.yes, .no],
     [.no, .no],
     [.yes, .yes]]
    true [0, 1, 0, 1] = true := by decide

end Machloket.cm_41_1
