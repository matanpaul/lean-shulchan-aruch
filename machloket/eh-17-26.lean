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

namespace Machloket.eh_17_26

-- Does the freezing argument by itself establish preservation for facial identification on day four? / האם טענת הקיפאון לבדה מבססת שימור לצורך זיהוי פנים ביום הרביעי?
-- Without sustained cold no other freezing evidence is assumed. Pitchei Teshuva suggests that a body seen frozen after a delay could have frozen late. This need not contradict the land case. / בהיעדר קור רצוף אין מניחים ראיה אחרת לקיפאון. פתחי תשובה מציע שגופה שנראתה קפואה באיחור אולי קפאה רק אחר כך. אין הכרח שחלקו ביבשה.
-- f0 = Severe freezing weather continued throughout / שרר קור מקפיא לאורך כל התקופה
-- f1 = The body was recovered from water and seen the next morning (otherwise on land throughout) / הגופה הוצאה מהמים ונראתה למחרת בבוקר (אחרת הייתה ביבשה כל הזמן)

-- Beit Shmuel / בית שמואל (direct) · Beit Shmuel 17:78
-- בימי הקור מעידין עליו אפילו אחר כמה ימים
def position0 (f0 f1 : Bool) : Answer :=
  (if f0 then (if f1 then .unknown else .yes) else .no)

-- Chelkat Mechokek via Pitchei Teshuva / חלקת מחוקק בפתחי תשובה (reported) · Pitchei Teshuva on Shulchan Arukh, Even HaEzer 17:113
-- אולי בעת שהוציאוהו לא היה נקרש
def position1 (f0 f1 : Bool) : Answer :=
  (if f0 then (if f1 then .no else .unknown) else .no)

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.no, .no],
     [.yes, .unknown],
     [.no, .no],
     [.unknown, .no]]
    false [1, 1, 3, 3] = true := by decide

end Machloket.eh_17_26
