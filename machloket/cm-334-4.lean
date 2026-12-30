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

-- Must the parent pay the full teaching rate without an idle-worker assessment for the sick pupil’s absence? / האם על ההורה לשלם שכר לימוד מלא ללא שומת פועל בטל על היעדרות התלמיד החולה?
-- Teaching has begun. The parent knew about the recurring illness and could have warned the teacher. No special contract term applies. Shared knowledge follows CM 334:4. A “No” may mean assessing the value of rest or leaving the loss with the teacher. / הלימוד כבר התחיל. ההורה ידע על המחלה החוזרת ויכול היה להודיע למלמד. אין תנאי מיוחד. בידיעה משותפת הולכים לפי חו״מ של״ד ד. ״לא״ עשוי לציין שומת פועל בטל או הפסד למלמד.
-- f0 = This teacher demonstrably prefers leisure to teaching / ידוע שמלמד זה מעדיף בטלה על הוראה
-- f1 = The teacher also knew the risk when hired / גם המלמד ידע על הסיכון בשעת השכירות
-- f2 = The same group lesson continued at full effort instead of the teacher resting / אותו שיעור קבוצתי נמשך במלוא המאמץ במקום שהמלמד ישב בטל

-- Rashba via Taz / רשב״א בט״ז (reported) · Turei Zahav on Shulchan Arukh, Choshen Mishpat 334:4
-- ואם לאו נותן לו שכרו כפועל בטל
def position0 (f0 f1 f2 : Bool) : Answer :=
  (if f0 then (if f1 then .no else (if f2 then .unknown else .no)) else (if f1 then .no else (if f2 then .unknown else .yes)))

-- Chatam Sofer · CM 176 / חתם סופר · חו״מ קעו (direct) · Responsa Chatam Sofer, Choshen Mishpat 176:4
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

-- Riva via Maharam / ריב״א במהר״ם (reported) · Teshuvot Maharam, Lemberg Edition 470:1
-- שהיה יכול אביו להודיע למלמד שכן דרכו יתן לו כפועל בטל
def position4 (f0 f1 f2 : Bool) : Answer :=
  (if f0 then (if f1 then .no else .unknown) else (if f1 then .no else (if f2 then .unknown else .no)))

-- R. Yoel via Rosh / רבנו יואל ברא״ש (reported) · Rosh on Bava Metzia 6:3:1
-- ויהיב ליה שכרו משלם ולא כפועל בטל
def position5 (f0 f1 f2 : Bool) : Answer :=
  (if f0 then (if f1 then .no else .unknown) else (if f1 then .no else (if f2 then .unknown else .yes)))

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1) (mask.testBit 2),
   position1 (mask.testBit 0) (mask.testBit 1) (mask.testBit 2),
   position2 (mask.testBit 0) (mask.testBit 1) (mask.testBit 2),
   position3 (mask.testBit 0) (mask.testBit 1) (mask.testBit 2),
   position4 (mask.testBit 0) (mask.testBit 1) (mask.testBit 2),
   position5 (mask.testBit 0) (mask.testBit 1) (mask.testBit 2)]

theorem checked : certificate 3 run
    [[.yes, .yes, .yes, .yes, .no, .yes],
     [.no, .unknown, .no, .no, .unknown, .unknown],
     [.no, .no, .no, .no, .no, .no],
     [.no, .no, .no, .no, .no, .no],
     [.unknown, .unknown, .yes, .yes, .unknown, .unknown],
     [.unknown, .unknown, .unknown, .yes, .unknown, .unknown],
     [.no, .no, .no, .no, .no, .no],
     [.no, .no, .no, .no, .no, .no]]
    true [0, 0, 0, 0, 0, 0, 0, 0] = true := by decide

end Machloket.cm_334_4

namespace Machloket.cm_334_4

/- The second column models Chatam Sofer. Mask 1 sets preference for rest,
   no knowledge of the risk and no continuing group lesson. The statements
   below test only what follows from the encoded constraints. Neither
   completion is an attribution or an additional vote. -/

def recorded (i : Nat) := position1 (i.testBit 0) (i.testBit 1) (i.testBit 2)

def compatible (candidate : Nat → Answer) : Prop :=
  ∀ i, recorded i ≠ .unknown → candidate i = recorded i

def fillOne (a : Answer) (i : Nat) := if i = 1 then a else recorded i

theorem preservesRecorded (a : Answer) : compatible (fillOne a) := by
  intro i known
  by_cases h : i = 1
  · subst i
    exact (known rfl).elim
  · simp [fillOne, h]

theorem preferenceUnderdetermined :
    recorded 0 = .yes ∧ recorded 1 = .unknown ∧
    compatible (fillOne .yes) ∧ compatible (fillOne .no) ∧
    fillOne .yes 1 ≠ fillOne .no 1 :=
  ⟨rfl, rfl, preservesRecorded _, preservesRecorded _, by decide⟩

/-- The disagreement on the usual facts persists even if this one gap
    is filled either way. It compares Riva and R. Yoel as reported. -/
theorem ordinaryRate :
    position4 false false false = .no ∧
    position5 false false false = .yes ∧ opposition (run 0) = true := by decide

end Machloket.cm_334_4
