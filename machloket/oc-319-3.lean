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

namespace Machloket.oc_319_3

-- May equally good large pieces be picked by hand from every kind together, by size alone? / האם אפשר ליטול ביד חתיכות גדולות מכל המינים יחד לפי הגודל בלבד, כשהכול שווה באיכותו?
-- All kinds remain in both portions. The three-kind extension is inferred. The two Taz entries compare his own language with the report in Mishnah Berurah. / כל המינים נשארים בשתי הקבוצות. ההרחבה לשלושה מינים היא הסקה. שני הטורים של הט״ז משווים את לשונו למובא בשמו במשנה ברורה.
-- f0 = Saving them for later instead of eating now / שמירה לאחר כך במקום אכילה מיד
-- f1 = Three kinds instead of two / שלושה מינים במקום שניים

-- Taz via Mishnah Berurah / ט״ז במשנה ברורה (reported) · Mishnah Berurah 319:16
-- הט"ז מחמיר אפילו במין אחד שלא יברור אלא אותו שרוצה לאכול עתה
def position0 (f0 _f1 : Bool) : Answer :=
  (if f0 then .no else .yes)

-- Later authorities with Rema / אחרונים כרמ״א (reported) · Mishnah Berurah 319:16
-- אבל הרבה אחרונים חלקו עליו והסכימו עם הרמ"א שפסק כתה"ד
def position1 (_f0 _f1 : Bool) : Answer :=
  .yes

-- Taz · own words / ט״ז בלשונו (direct) · Turei Zahav on Shulchan Arukh, Orach Chayim 319:2
-- ואפי' גדולות מתוך קטנות רק מה שהוא רוצה לאכול עתה
def position2 (f0 _f1 : Bool) : Answer :=
  (if f0 then .no else .yes)

-- Terumat HaDeshen / תרומת הדשן (direct) · Terumat HaDeshen, Part I 57:2
-- הואיל ובורר משני המינים הוה כאלו בורר ממין אחד
def position3 (_f0 _f1 : Bool) : Answer :=
  .yes

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1),
   position2 (mask.testBit 0) (mask.testBit 1),
   position3 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.yes, .yes, .yes, .yes],
     [.no, .yes, .no, .yes],
     [.yes, .yes, .yes, .yes],
     [.no, .yes, .no, .yes]]
    true [1, 1, 3, 3] = true := by decide

end Machloket.oc_319_3
