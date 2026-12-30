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

namespace Machloket.oc_324_4

-- May a daily fodder bundle be untied to let the animal eat? / האם אפשר להתיר אגודת מספוא יומית כדי שהבהמה תוכל לאכול?
-- Each tie blocks access. We extend the daily-use presumption to a fourth tie. The stricter account questions whether a double knot was intended to last. / כל קשירה מונעת גישה. הרחבנו את חזקת השימוש היומי לקשירה רביעית. הדעה המחמירה חוששת שמא הקשר הכפול נועד להתקיים.
-- f0 = Double knots instead of bows / קשרים כפולים במקום עניבות
-- f1 = Four ties instead of three / ארבע קשירות במקום שלוש

-- Daily-use presumption / חזקת התרה יומית (direct) · Arukh HaShulchan, Orach Chaim 324:8
-- לא שייך קשר של קיימא, שהרי עומדים בכל יום להתירם
def position0 (_f0 _f1 : Bool) : Answer :=
  .yes

-- Stricter knot test / דעה מחמירה בקשר (reported) · Arukh HaShulchan, Orach Chaim 324:8
-- אבל קשור בשני קשרים זה על גבי זה - אסור להתירן בשבת
def position1 (f0 _f1 : Bool) : Answer :=
  (if f0 then .no else .yes)

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.yes, .yes],
     [.yes, .no],
     [.yes, .yes],
     [.yes, .no]]
    true [1, 1, 3, 3] = true := by decide

end Machloket.oc_324_4
