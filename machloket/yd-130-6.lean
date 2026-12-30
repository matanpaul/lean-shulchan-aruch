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

namespace Machloket.yd_130_6

-- Do marks made with a single stamp count as two seals? / האם סימנים שנעשו בדפוס אחד נחשבים לשני חותמות?
-- Arukh HaShulchan 118:15 distinguishes repetition from reliability. With a credible forgery risk even the first seal may fail. This model tests only the count of two. / ערוך השולחן קיח, טו מבחין בין כפל ההטבעה לאמינותה. כשיש חשש זיוף אף חותם אחד עלול להיפסל. כאן בודקים רק אם יש שניים.
-- f0 = Two separate impressions instead of several letters pressed at once / שתי הטבעות נפרדות במקום כמה אותיות בבת אחת
-- f1 = A realistic risk of copying or stealing the stamp / יש חשש ממשי להעתקת הדפוס או לגנבתו

-- Noda BiYehudah / נודע ביהודה (reported) · Arukh HaShulchan, Yoreh De'ah 118:15
-- דחותם אפילו הניחו בכמה מקומות לא חשיב רק כחותם אחד
def position0 (_f0 _f1 : Bool) : Answer :=
  .no

-- Arukh HaShulchan / ערוך השולחן (direct) · Arukh HaShulchan, Yoreh De'ah 118:15
-- ואם אין חשש זה שפיר הוי כב׳ חותמות
def position1 (f0 f1 : Bool) : Answer :=
  (if f0 then (if f1 then .no else .yes) else .no)

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.no, .no],
     [.no, .yes],
     [.no, .no],
     [.no, .no]]
    true [1, 1, 1, 1] = true := by decide

end Machloket.yd_130_6
