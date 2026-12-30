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

namespace Machloket.yd_110_6

-- With a majority of fit hens, does the reading permit an egg whose mother is unidentified? / כשרוב התרנגולות כשרות, האם השיטה מתירה ביצה שאין יודעים איזו תרנגולת הטילה אותה?
-- Five fit hens out of seven supply the assumed majority. Kereti allows cancellation for an ordinary egg. Arukh HaShulchan treats witnessed laying as selection from a fixed source. / חמש כשרות מתוך שבע נותנות את הרוב המונח כאן. הכרתי סומך על ביטול בביצה שאינה חשובה. לערוך השולחן הטלה בפנינו כנטילה מן הקבוע.
-- f0 = Laying witnessed instead of egg found later / הטילה בפנינו במקום מציאת הביצה אחר כך
-- f1 = Eggs have individual importance here / הביצים חשובות כאן כל אחת בפני עצמה

-- Kereti / כרתי (direct) · Kereti on Shulchan Arukh, Yoreh De'ah 110:24
-- אבל במקום שאין ביצה חשוב א"כ ממילא בטל אפילו פירש לפנינו
def position0 (f0 f1 : Bool) : Answer :=
  (if f0 then (if f1 then .no else .yes) else .yes)

-- Arukh HaShulchan / ערוך השולחן (direct) · Arukh HaShulchan, Yoreh De'ah 110:33
-- אם הטילה התרנגולת הביצה בפנינו אסור אפילו למאן דס"ל דאינה דבר שבמנין
def position1 (f0 _f1 : Bool) : Answer :=
  (if f0 then .no else .yes)

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.yes, .yes],
     [.yes, .no],
     [.yes, .yes],
     [.no, .no]]
    true [1, 1, 1, 1] = true := by decide

end Machloket.yd_110_6
