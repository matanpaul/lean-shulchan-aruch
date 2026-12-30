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

namespace Machloket.yd_217_4

-- In the Ran’s comparison, does the item fall within the request for meat? / בהשוואה של הר״ן, האם המאכל נכלל במין הבשר שהתבקש?
-- We apply the consultation test only from meat to liver, holding ordinary usage fixed. The analogy to vegetables depends on why a messenger would ask. / מבחן ההימלכות נבדק מבשר לכבד בלבד בלשון קבועה. הדמיון לירקות תלוי בסיבה שבגללה השליח נמלך.
-- f0 = Liver supplied instead of ordinary meat / ניתן כבד במקום בשר רגיל
-- f1 = The request explicitly excludes liver / הבקשה מוציאה כבד בפירוש

-- Mishnah example in Ran / דוגמת המשנה בר״ן (reported) · Ran on Nedarim 54a:6:1
-- תן בשר לאורחים ונתן להם כבד מיקרי לא עשה שליחותו
def position0 (f0 _f1 : Bool) : Answer :=
  (if f0 then .no else .yes)

-- R. Akiva in Ran / ר׳ עקיבא בר״ן (reported) · Ran on Nedarim 54a:6:1
-- דכל מילתא דמימליך שליח מיניה הוא והא עביד דמימליך מבשר לכבד
def position1 (f0 f1 : Bool) : Answer :=
  (if f0 then (if f1 then .no else .yes) else .yes)

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.yes, .yes],
     [.no, .yes],
     [.yes, .yes],
     [.no, .no]]
    true [1, 1, 1, 1] = true := by decide

end Machloket.yd_217_4
