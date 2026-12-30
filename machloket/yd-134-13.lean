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

namespace Machloket.yd_134_13

-- Does the ban on deriving benefit from wine itself bar using this liquid ink? / האם איסור ההנאה מן היין כשלעצמו מונע שימוש בדיו צלול זה?
-- We treat printing as the same benefit. A roller can remove the tasting concern in Terumat HaDeshen without changing either account of benefit. / הדפסה נחשבת כאן לאותה הנאה. גלגלת עשויה לסלק את חשש הטעימה שבתרומת הדשן בלי לשנות את דין ההנאה לפי כל שיטה.
-- f0 = The wine discussed by Kol Bo is present / יש בדיו מן היין הנידון בכל בו
-- f1 = Printing roller instead of a quill / גלגלת דפוס במקום קולמוס

-- Ri / ר״י (reported) · Kol Bo 96:103
-- אסור לכתוב ממנו משום שהיין הוי בעי׳ ואסור בהנאה
def position0 (f0 _f1 : Bool) : Answer :=
  (if f0 then .yes else .no)

-- Rabbenu Tam / רבנו תם (reported) · Kol Bo 96:103
-- אבל ר״ת מתיר משום כך דאפילו יינם עתה אין אסור בהנאה
def position1 (_f0 _f1 : Bool) : Answer :=
  .no

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.no, .no],
     [.yes, .no],
     [.no, .no],
     [.yes, .no]]
    true [1, 1, 3, 3] = true := by decide

end Machloket.yd_134_13
