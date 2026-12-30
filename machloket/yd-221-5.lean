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

namespace Machloket.yd_221_5

-- Does this reading’s reason for concern about benefit from a shared bowl remain? / האם נשאר הטעם של שיטה זו לחשש הנאה בקערה משותפת?
-- Without a divider one diner can eat the other’s share. The divider does not determine why the host provided extra food. Tashbetz’s separate concern about intimacy is outside this test. / ללא מחיצה אפשר לאכול מחלק הזולת. המחיצה אינה קובעת מדוע הוסיף בעל הבית מזון. חשש הקִרבה שבתשב״ץ אינו נבדק כאן.
-- f0 = A divider prevents taking from the other portion / מחיצה מונעת אכילה מחלקו של האחר
-- f1 = The host adds food on account of the other diner / בעל הבית מרבה מזון בגלל הסועד האחר

-- Ran / ר״ן (direct) · Ran on Nedarim 41b:6:4
-- נמצא מהנהו משל חבירו
def position0 (f0 _f1 : Bool) : Answer :=
  (if f0 then .no else .yes)

-- Attributed to Rashi / מיוחס לרש״י (direct) · Rashi on Nedarim 41b:6:1
-- מפני שמרבה בעל הבית בשבילו
def position1 (_f0 f1 : Bool) : Answer :=
  (if f1 then .yes else .no)

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.yes, .no],
     [.no, .no],
     [.yes, .yes],
     [.no, .yes]]
    true [0, 0, 0, 3] = true := by decide

end Machloket.yd_221_5
