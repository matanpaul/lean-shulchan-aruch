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

namespace Machloket.yd_101_3

-- Does an otherwise distinguished portion clear the size and cooking tests for serving an honored guest? / האם חתיכה חשובה מצד עצמה עומדת במבחני הגודל והבישול לעניין ראויה להתכבד?
-- Assume no major preparation beyond cooking or cutting. The Shulchan Aruch’s first view requires present suitability. Applying the test to a whole fish depends on serving custom. / מניחים שאין צורך במעשה גדול מלבד בישול או חיתוך. לדעה הראשונה בשולחן ערוך נדרשת התאמה כעת. היישום בדג שלם תלוי במנהג ההגשה.
-- f0 = Too large to serve one guest whole / גדולה מכדי להגישה בשלמותה לאורח אחד
-- f1 = Already cooked instead of raw / כבר מבושלת במקום חיה

-- Rashba / רשב״א (reported) · Arukh HaShulchan, Yoreh De'ah 101:11
-- הגדולה עומדת היא לחתוך שאין דרכן להניחה כולה בפני אורח אחד
def position0 (f0 f1 : Bool) : Answer :=
  (if f0 then .no else (if f1 then .yes else .no))

-- Tur as read by Arukh HaShulchan / הטור לפי ערוך השולחן (reported) · Arukh HaShulchan, Yoreh De'ah 101:11
-- שעל דעת הטור כתב ויש חולקים בכל זה
def position1 (_f0 _f1 : Bool) : Answer :=
  .yes

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.no, .yes],
     [.no, .yes],
     [.yes, .yes],
     [.no, .yes]]
    true [0, 1, 0, 3] = true := by decide

end Machloket.yd_101_3
