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

namespace Machloket.oc_249_1

-- May a fast carriage travel six parasangs on Friday under this timing test? / האם עגלה מהירה רשאית לנסוע שש פרסאות בערב שבת לפי מבחן הזמן הזה?
-- There is ample time to prepare and a safe place to stay at the point of departure. We apply the se’if’s notice exception to both readings. Six is illustrative. / נותר זמן רב להכנה ויש מקום בטוח לשבות בו בנקודת המוצא. החריג של הודעה מראש בסעיף חל במודל על שתי הקריאות. שש היא דוגמה.
-- f0 = The ride ends after midday instead of within the first third / הנסיעה מסתיימת אחר חצות במקום בשליש הראשון
-- f1 = The hosts received advance notice / המארחים קיבלו הודעה מראש

-- Mishnah Berurah · first test / משנה ברורה · מבחן ראשון (direct) · Mishnah Berurah 249:1
-- יוכל ליסע הרבה יותר מג' פרסאות עד שליש היום
def position0 (f0 f1 : Bool) : Answer :=
  (if f0 then (if f1 then .yes else .no) else .yes)

-- Bach / ב״ח (reported) · Mishnah Berurah 249:1
-- ומהב"ח משמע להקל בנוסע בעגלה ליסע אפילו אחר חצות היום
def position1 (_f0 _f1 : Bool) : Answer :=
  .yes

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.yes, .yes],
     [.no, .yes],
     [.yes, .yes],
     [.yes, .yes]]
    true [1, 1, 1, 1] = true := by decide

end Machloket.oc_249_1
