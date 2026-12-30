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

namespace Machloket.yd_190_28

-- Can the entire stain be attributed to the lice known to have been killed, on their number alone? / האם אפשר לתלות את כל הכתם במספר הכינים שידוע שנהרגו בלבד?
-- No crushed body is visible in this model. Melammed Lehoil treats visible evidence separately. The count alone does not establish two distinct contributions to a three-gris stain. / כאן אין כינה מעוכה הניכרת בכתם. במלמד להועיל דנים בנפרד בראיה הנראית לעין. המספר לבדו אינו מוכיח שתי תרומות נפרדות לכתם של שלושה גריסים.
-- f0 = Two lice killed instead of one / נהרגו שתי כינים במקום אחת
-- f1 = Stain of two grisin instead of one / כתם של שני גריסים במקום גריס אחד

-- Tosafot / תוספות (reported) · Arukh HaShulchan, Yoreh De'ah 190:27
-- דכשהרגה הרבה מאכולות תולה כפי מה שהרגה
def position0 (f0 f1 : Bool) : Answer :=
  (if f0 then .yes else (if f1 then .no else .yes))

-- Rosh / רא״ש (reported) · Arukh HaShulchan, Yoreh De'ah 190:27
-- דלא פלוג רבנן ויותר מכגריס אינה תולה בשום עניין
def position1 (_f0 f1 : Bool) : Answer :=
  (if f1 then .no else .yes)

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.yes, .yes],
     [.yes, .yes],
     [.no, .no],
     [.yes, .no]]
    true [3, 3, 3, 3] = true := by decide

end Machloket.yd_190_28
