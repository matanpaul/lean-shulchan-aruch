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

namespace Machloket.cm_312_7

-- May a departing tenant who gave no notice sublet the remaining term to a suitable replacement? / האם שוכר העוזב ללא הודעה רשאי להשכיר את יתרת התקופה לשוכר חלופי הגון?
-- Assume a separate home, a comparable household and no extra burden. The clause strengthens permission by inference. This tests subletting only. Refunds, release from liability and the landlord’s own re-letting raise separate questions. / מדובר בדירה נפרדת ובדייר הגון שבני ביתו אינם מרובים משל הראשון ואין בו הכבדה נוספת. חיזוק ההיתר על ידי תנאי הוא הסקה. נבדקת שכירות משנה בלבד. החזר כספי, פטור מחיובים והשכרה חוזרת בידי המשכיר הם שאלות נפרדות.
-- f0 = The full rent was paid in advance / כל השכר שולם מראש
-- f1 = An express substitution clause instead of silence / היתר החלפה מפורש בחוזה במקום שתיקה

-- Mahara Sasson via Pitchei Teshuva / מהר״א ששון בפתחי תשובה (reported) · Pitchei Teshuva on Shulchan Arukh, Choshen Mishpat 312:5
-- שאם השוכר כבר הקדים השכר שא"י להעמיד אחר במקומו
def position0 (f0 f1 : Bool) : Answer :=
  (if f0 then (if f1 then .unknown else .no) else .yes)

-- Maharam · Cremona §259 / מהר״ם · קרימונה רנ״ט (direct) · Teshuvot Maharam, Cremona Edition 259:1
-- יכול להשכירו לאדם אחר במקומו אם ירצה
def position1 (f0 _f1 : Bool) : Answer :=
  (if f0 then .unknown else .yes)

-- Ketzot HaChoshen / קצות החושן (direct) · Ketzot HaChoshen on Shulchan Arukh, Choshen Mishpat 316:2:2
-- אפי' בהקדים שכרו יכול להשכירו לאחר א"כ כוותי' נקטינן
def position2 (_f0 _f1 : Bool) : Answer :=
  .yes

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1),
   position2 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.yes, .yes, .yes],
     [.no, .unknown, .yes],
     [.yes, .yes, .yes],
     [.unknown, .unknown, .yes]]
    true [1, 1, 1, 1] = true := by decide

end Machloket.cm_312_7
