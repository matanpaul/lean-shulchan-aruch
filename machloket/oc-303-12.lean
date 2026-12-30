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

namespace Machloket.oc_303_12

-- For a removable wooden tooth, does the specified test raise a concern about taking it out on Shabbat? / בשן עץ נשלפת, האם המבחן הנדון מעלה חשש להסרתה בשבת?
-- The first two views classify wood directly. The other tests apply the motives Rashi and Uziel discuss for gold to wood by analogy. Their answers isolate one motive each. / שתי הדעות הראשונות מסווגות עץ במפורש. בשאר המבחנים החַלנו על עץ בהיקש את מניעי ההסרה שרש״י והרב עוזיאל דנים בהם בזהב. כל מבחן בודק מניע אחד.
-- f0 = The mismatch invites ridicule / השוני במראה מעורר לעג
-- f1 = The decoration invites showing it to friends / הקישוט מעורר רצון להראות לחברות

-- Tzedah LaDerekh / צדה לדרך (reported) · Kaf HaChayim on Shulchan Arukh, Orach Chayim 303:46:1
-- אבל של כסף וכו' וה"ה של עץ
def position0 (_f0 _f1 : Bool) : Answer :=
  .no

-- Ran citing Yerushalmi / ר״ן בשם הירושלמי (reported) · Kaf HaChayim on Shulchan Arukh, Orach Chayim 303:46:1
-- אבל הר"ן כתב בשם הירושלמי דעץ דינו כשל זהב
def position1 (_f0 _f1 : Bool) : Answer :=
  .yes

-- Rashi · ridicule / רש״י · לעג (direct) · Rashi on Shabbat 65a:8:1
-- ודילמא מבזו לה ושקלה לה בידה
def position2 (f0 _f1 : Bool) : Answer :=
  (if f0 then .yes else .no)

-- Uziel · display / הרב עוזיאל · הצגה (direct) · Mishpetei Uziel, Volume IX, Yoreh De'ah 28:15
-- משום דילמא משלפא לה להראות לחברותיה
def position3 (_f0 f1 : Bool) : Answer :=
  (if f1 then .yes else .no)

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1),
   position2 (mask.testBit 0) (mask.testBit 1),
   position3 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.no, .yes, .no, .no],
     [.no, .yes, .yes, .no],
     [.no, .yes, .no, .yes],
     [.no, .yes, .yes, .yes]]
    true [0, 1, 2, 3] = true := by decide

end Machloket.oc_303_12
