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

-- Does the parent who knew of the recurring illness owe full pay for the absent pupil? / האם הורה שידע על המחלה החוזרת חייב בשכר מלא בעד התלמיד שנעדר?
-- Assume no special payment clause. Shared knowledge follows §334:4. Otherwise distinguish the usual preference for teaching from a proven preference for rest. A negative answer may mean reduced pay or that the teacher bears the loss. / אין תנאי תשלום מיוחד. בידיעה משותפת הולכים לפי של״ד ד. אחרת מבחינים בין ההעדפה הרגילה ללמד להעדפה מוכחת לבטלה. תשובה שלילית עשויה לציין שכר מופחת או שההפסד על המלמד.
-- f0 = This teacher demonstrably prefers leisure to teaching / ידוע שמלמד זה מעדיף בטלה על הוראה
-- f1 = The teacher also knew the risk when hired / גם המלמד ידע על הסיכון בשעת השכירות
-- f2 = The same group lesson continued at full effort instead of the teacher resting / אותו שיעור קבוצתי נמשך במלוא המאמץ במקום שהמלמד ישב בטל

-- Rashba via Taz / רשב״א בט״ז (reported) · Turei Zahav on Shulchan Arukh, Choshen Mishpat 334:4
-- ואם לאו נותן לו שכרו כפועל בטל
def position0 (f0 f1 f2 : Bool) : Answer :=
  (if f0 then (if f1 then .no else (if f2 then .unknown else .no)) else (if f1 then .no else (if f2 then .unknown else .yes)))

-- Chatam Sofer / חתם סופר (direct) · Responsa Chatam Sofer, Choshen Mishpat 176:4
-- דנותן לו שכרו משלם דיותר נח
def position1 (f0 f1 f2 : Bool) : Answer :=
  (if f0 then (if f1 then .no else .unknown) else (if f1 then .no else (if f2 then .unknown else .yes)))

-- Rema · CM 335:1 / רמ״א · של״ה א (direct) · Shulchan Arukh, Choshen Mishpat 335:1
-- שנוח לו בבטול אינו נותן לו אלא כשאר פועל בטל
def position2 (f0 f1 f2 : Bool) : Answer :=
  (if f0 then (if f1 then .no else (if f2 then .unknown else .no)) else (if f1 then .no else .yes))

-- Arukh HaShulchan / ערוך השולחן (direct) · Arukh HaShulchan, Choshen Mishpat 335:5
-- אמנם גם בזה כשיש לו עוד תלמידים הרי אינו הולך בטל
def position3 (f0 f1 f2 : Bool) : Answer :=
  (if f0 then (if f1 then .no else (if f2 then .yes else .no)) else (if f1 then .no else .yes))

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1) (mask.testBit 2),
   position1 (mask.testBit 0) (mask.testBit 1) (mask.testBit 2),
   position2 (mask.testBit 0) (mask.testBit 1) (mask.testBit 2),
   position3 (mask.testBit 0) (mask.testBit 1) (mask.testBit 2)]

theorem checked : certificate 3 run
    [[.yes, .yes, .yes, .yes],
     [.no, .unknown, .no, .no],
     [.no, .no, .no, .no],
     [.no, .no, .no, .no],
     [.unknown, .unknown, .yes, .yes],
     [.unknown, .unknown, .unknown, .yes],
     [.no, .no, .no, .no],
     [.no, .no, .no, .no]]
    false [1, 1, 1, 1, 4, 5, 4, 5] = true := by decide

end Machloket.cm_334_4
