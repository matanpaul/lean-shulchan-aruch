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

namespace Machloket.cm_3_1

-- Do three lay judges meet the learning requirement to compel a hearing? / האם שלושה הדיוטות עומדים בדרישת הלימוד כדי לכפות דיון?
-- No special acceptance. Maharashdam discusses compulsion. Adding novices cannot supply learning. / בלי קבלה מיוחדת. המהרשד״ם דן בכפייה. הוספת הדיוטות שלא למדו אינה מוסיפה ידע.
-- f0 = The first judge is trained / הדיין הראשון למד דינים
-- f1 = The other two judges both have training (otherwise neither does) / שני הדיינים האחרים למדו דינים (אחרת שניהם לא למדו)

-- Rosh / רא״ש (direct) · Rosh on Sanhedrin 1:1:2
-- אבל אי לית בהו חד דגמיר פסולי לדינא
def position0 (f0 f1 : Bool) : Answer :=
  (if f0 then .yes else (if f1 then .yes else .no))

-- Ramah via Tumim / רמ״ה בתומים (reported) · Urim VeTumim, Tumim 3:2
-- ודלא כרמ"ה דא"צ ג' גמירי רק בחד סגי
def position1 (f0 f1 : Bool) : Answer :=
  (if f0 then (if f1 then .yes else .no) else .no)

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.no, .no],
     [.yes, .no],
     [.yes, .no],
     [.yes, .yes]]
    true [1, 1, 2, 1] = true := by decide

end Machloket.cm_3_1
