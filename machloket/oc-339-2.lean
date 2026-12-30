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

namespace Machloket.oc_339_2

-- In the pool discussion, has the movement called akirah occurred on this reading? / בסוגיית הבריכה, האם התרחשה התנועה המכונה עקירה לפי קריאה זו?
-- The tests isolate the disputed movement. A splash that flows out can occur while standing. Edri discusses a slope, but whether a slope alone supplies a rim remains open. / המבחנים מבודדים את התנועה שבמחלוקת. גם אדם עומד יכול להתיז מים שיזרמו החוצה. הרב אדרי דן בשיפוע, ועדיין יש לברר אם שיפוע לבדו נחשב לשפה.
-- f0 = Displaced water flows out across the courtyard / מים שנעקרו זורמים החוצה בחצר
-- f1 = The bather lifts both feet from the bottom / הרוחץ עוקר את שתי רגליו מן הקרקע

-- Ramban · flowing water / רמב״ן · זרימת המים (direct) · Milchemet Hashem on Shabbat 18b:1
-- ויוצאין חוץ לבריכה הם נמשכין בחצר דדמי לנהר
def position0 (f0 _f1 : Bool) : Answer :=
  (if f0 then .yes else .no)

-- Baal HaMaor · feet / בעל המאור · רגליים (direct) · HaMaor HaKatan on Shabbat 18b:1
-- עקר הוא עקירת הרגלים מן הקרקע
def position1 (_f0 f1 : Bool) : Answer :=
  (if f1 then .yes else .no)

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.no, .no],
     [.yes, .no],
     [.no, .yes],
     [.yes, .yes]]
    true [1, 1, 2, 1] = true := by decide

end Machloket.oc_339_2
