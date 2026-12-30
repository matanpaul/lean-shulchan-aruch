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

namespace Machloket.cm_7_8

-- May an enemy of a sitting judge remain beside him? / האם שונאו של דיין רשאי לשבת לצדו?
-- Pitchei Teshuva reports both replies. The narrower view still excludes observers during deliberations for a separate reason. / פתחי תשובה מביא את שתי התשובות. גם לשיטה המצמצמת מוציאים משקיפים בעת המשא ומתן מטעם אחר.
-- f0 = He judges too, instead of silently observing / גם הוא דן במקום לצפות בשתיקה
-- f1 = Private deliberations instead of the hearing / משא ומתן פנימי במקום שמיעת הטענות

-- Beit Yaakov / בית יעקב (reported) · Pitchei Teshuva on Shulchan Arukh, Choshen Mishpat 7:19
-- דאסור אפי' לישב ולשתוק
def position0 (_f0 _f1 : Bool) : Answer :=
  .no

-- Shevut Yaakov / שבות יעקב (reported) · Pitchei Teshuva on Shulchan Arukh, Choshen Mishpat 7:19
-- דוקא לדון ממש אסור אבל לא לישב אצלו
def position1 (f0 f1 : Bool) : Answer :=
  (if f0 then .no else (if f1 then .no else .yes))

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.no, .yes],
     [.no, .no],
     [.no, .no],
     [.no, .no]]
    true [0, 0, 0, 0] = true := by decide

end Machloket.cm_7_8
