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

namespace Machloket.yd_297_34

-- Do the actual gaps violate this reading’s spacing rule? / האם המרווחים בפועל מפרים את דין ההרחקה לפי שיטה זו?
-- This tests the scope of the spacing rule alone. Even sufficient distances leave the separate appearance question. No exact dimensions for a larger six-species bed follow here. / כאן נבדקת תחולת דין ההרחקה בלבד. גם במרווחים מספיקים נשארת שאלת מראית הערבוב. אין כאן מידות מדויקות לערוגה גדולה של שישה מינים.
-- f0 = Enclosed bed instead of an open field / ערוגה סגורה במקום שדה פתוח
-- f1 = The gaps meet the ordinary spacing standard / המרווחים עומדים בשיעור ההרחקה הרגיל

-- Albeck as cited / אלבק כפי שהובא (reported) · Mishnat Eretz Yisrael on Mishnah Kilayim 3:1:15-31
-- אלבק פירש שכל דיני ההרחקה הם בשדה פתוח ולא בערוגה סגורה
def position0 (f0 f1 : Bool) : Answer :=
  (if f0 then .no else (if f1 then .no else .yes))

-- Mishnat Eretz Yisrael / משנת ארץ ישראל (direct) · Mishnat Eretz Yisrael on Mishnah Kilayim 3:1:15-31
-- הערוגה נראית כשדה אחד וחשש מראית העין של כלאיים גדול עוד יותר
def position1 (_f0 f1 : Bool) : Answer :=
  (if f1 then .no else .yes)

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.yes, .yes],
     [.no, .yes],
     [.no, .no],
     [.no, .no]]
    true [1, 1, 1, 1] = true := by decide

end Machloket.yd_297_34
