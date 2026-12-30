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

namespace Machloket.cm_81_1

-- Is a formal commitment established that defeats the plea of joking after a demand? / האם הוכחה התחייבות כקניין השוללת טענת השטאה לאחר תביעה?
-- Shakh rejects this proof from communal status alone. He leaves the actual plea open. Rivash’s other grounds are excluded. / הש״ך דוחה ראיה זו ממעמד הקהל לבדו ומשאיר את דין הטענה בצריך עיון. שאר טעמי הריב״ש מחוץ למודל.
-- f0 = Community acting publicly instead of three private partners / קהל שהתכנס ופעל במקום שלושה שותפים פרטיים
-- f1 = An actual kinyan took place / נעשה קניין בפועל

-- Urim / אורים (direct) · Urim VeTumim, Urim 81:6
-- ודברי קהל ה"ל כקנו
def position0 (f0 f1 : Bool) : Answer :=
  (if f0 then .yes else (if f1 then .yes else .no))

-- Shakh / ש״ך (direct) · Siftei Kohen on Shulchan Arukh, Choshen Mishpat 81:4:1
-- לא כתב טעם זה אלא סניף לטעמים אחרים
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

end Machloket.cm_81_1
