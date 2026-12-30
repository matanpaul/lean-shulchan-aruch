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

namespace Machloket.cm_360_5

-- Does a thief acquire stolen stones through a change? / האם הגזלן קונה את האבנים הגזולות בשינוי?
-- Ketzot isolates fixing removable stones and suggests a change of name for Rashi. Irreversible dressing is independent of fixing. Restitution concessions are a separate issue. / הקצות מבחין בקביעת אבנים הניתנות להסרה ומציע שלרש״י יש שינוי השם. סיתות בלתי הפיך עומד בפני עצמו. תקנת השבים היא עניין נפרד.
-- f0 = The stones are set into a building instead of left loose / האבנים נקבעו בבניין ולא נותרו מונחות
-- f1 = The stones were permanently reshaped by dressing / האבנים סותתו ושינו את צורתן ללא אפשרות החזרה

-- Rashi via Ketzot / רש״י בקצות (reported) · Ketzot HaChoshen on Shulchan Arukh, Choshen Mishpat 360:3:1
-- דעת רש"י דהוי שינוי וקנאו
def position0 (f0 f1 : Bool) : Answer :=
  (if f0 then .yes else (if f1 then .yes else .no))

-- Tosafot via Ketzot / תוספות בקצות (reported) · Ketzot HaChoshen on Shulchan Arukh, Choshen Mishpat 360:3:1
-- ודעת תוספת דלא הוי שינוי
def position1 (_f0 f1 : Bool) : Answer :=
  (if f1 then .yes else .no)

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.no, .no],
     [.yes, .no],
     [.yes, .yes],
     [.yes, .yes]]
    true [1, 1, 1, 1] = true := by decide

end Machloket.cm_360_5
