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

namespace Machloket.cm_334_4

-- Does the teacher receive full wages when a pupil’s recurring illness cancels lessons and the parent knew the risk? / האם מלמד מקבל שכר מלא כשהשיעורים בוטלו עקב מחלת תלמיד חוזרת שההורה הכיר?
-- Shared knowledge follows the seif. Rashba allows idle-worker pay for the exception. Chatam Sofer invokes the usual preference in a circumcision case without testing that exception. / בידיעה משותפת הולכים לפי הסעיף. הרשב״א מאפשר שכר כפועל בטל בחריג. החתם סופר מסתמך בעניין מילה על ההעדפה הרגילה ואינו בוחן את החריג.
-- f0 = This teacher demonstrably prefers leisure to teaching / ידוע שמלמד זה מעדיף בטלה על הוראה
-- f1 = The teacher also knew the risk when hired / גם המלמד ידע על הסיכון בשעת השכירות

-- Rashba via Taz / רשב״א בט״ז (reported) · Turei Zahav on Shulchan Arukh, Choshen Mishpat 334:4
-- ואם לאו נותן לו שכרו כפועל בטל
def position0 (f0 f1 : Bool) : Answer :=
  (if f0 then .no else (if f1 then .no else .yes))

-- Chatam Sofer / חתם סופר (direct) · Responsa Chatam Sofer, Choshen Mishpat 176:4
-- דנותן לו שכרו משלם דיותר נח
def position1 (f0 f1 : Bool) : Answer :=
  (if f0 then (if f1 then .no else .unknown) else (if f1 then .no else .yes))

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.yes, .yes],
     [.no, .unknown],
     [.no, .no],
     [.no, .no]]
    false [1, 1, 1, 1] = true := by decide

end Machloket.cm_334_4
