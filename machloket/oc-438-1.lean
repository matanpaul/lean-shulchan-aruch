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

namespace Machloket.oc_438_1

-- Do the crumbs left after a child brought in a loaf remove the need to search again? / האם הפירורים שנותרו לאחר שתינוק הכניס כיכר פוטרים מבדיקה חוזרת?
-- Both tests incorporate Radbaz’s time requirement. The disputed point is the quantity. Applying the child’s presumption to another creature would require independent evidence about its habits. / שני המבחנים כוללים את דרישת הזמן של הרדב״ז. המחלוקת נוגעת לכמות. הרחבה מתינוק ליצור אחר מצריכה ראיה נפרדת לדרכו לפרר.
-- f0 = Crumbs equal the entire loaf instead of only part / יש פירורים כדי כל הכיכר במקום מקצתה
-- f1 = Enough time elapsed to eat and scatter crumbs / היה זמן לאכול ולפרר

-- Child may have eaten the rest / ייתכן שאכל את השאר (direct) · Arukh HaShulchan, Orach Chaim 438:4
-- ואין חילוק בין יש בהפירורין כדי כל הככר, בין אין בו
def position0 (_f0 f1 : Bool) : Answer :=
  (if f1 then .yes else .no)

-- Whole loaf required / נדרשת כמות של כיכר שלמה (reported) · Arukh HaShulchan, Orach Chaim 438:4
-- ויש אומרים דדווקא כשיש בהפירורין כדי כל הככר
def position1 (f0 f1 : Bool) : Answer :=
  (if f0 then (if f1 then .yes else .no) else .no)

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.no, .no],
     [.no, .no],
     [.yes, .no],
     [.yes, .yes]]
    true [2, 2, 2, 2] = true := by decide

end Machloket.oc_438_1
