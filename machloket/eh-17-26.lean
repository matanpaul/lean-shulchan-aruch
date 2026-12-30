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

-- On day four, does the cold alone overcome the time limit for facial identification? / ביום הרביעי, האם הקור לבדו מתגבר על מגבלת הזמן לזיהוי הפנים?
-- On land assume continuous freezing from death when the frost box is checked. In the water case no one verified freezing at removal. Without frost there is no other preservation evidence. No independent identifying marks are modeled. / בסימון הקור מניחים ביבשה קיפאון רצוף משעת המיתה. במקרה המים איש לא בדק אם הייתה קפואה בשעת ההוצאה. בלי קור אין ראיה אחרת לשימור. במודל אין סימני זיהוי עצמאיים.
-- f0 = Severe frost persisted and the body was found frozen solid / שרר קור עז ברציפות והגופה נמצאה קפואה כאבן
-- f1 = Recovered from water and first examined the next morning, instead of remaining on land / הגופה הוצאה מהמים ונבדקה לראשונה למחרת בבוקר, במקום שהייה ביבשה בלבד

-- Beit Shmuel / בית שמואל (direct) · Beit Shmuel 17:78
-- בימי הקור מעידין עליו אפילו אחר כמה ימים
def position0 (f0 f1 : Bool) : Answer :=
  (if f0 then (if f1 then .unknown else .yes) else .no)

-- Pitchei Teshuva · possible explanation / פתחי תשובה · הסבר אפשרי (direct) · Pitchei Teshuva on Shulchan Arukh, Even HaEzer 17:113
-- אולי בעת שהוציאוהו לא היה נקרש
def position1 (f0 f1 : Bool) : Answer :=
  (if f0 then (if f1 then .no else .unknown) else .no)

-- Land objection via Mishpetei Uziel / הקושיה ביבשה במשפטי עוזיאל (reported) · Mishpetei Uziel, Volume I, Yoreh De'ah 6:20
-- אבל ביבשה אע"ג דצפדתו צינה אין מעידין אחר שלשה ימים
def position2 (f0 f1 : Bool) : Answer :=
  (if f0 then (if f1 then .unknown else .no) else .no)

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1),
   position2 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.no, .no, .no],
     [.yes, .unknown, .no],
     [.no, .no, .no],
     [.unknown, .no, .unknown]]
    true [1, 1, 1, 1] = true := by decide

end Machloket.eh_17_26
