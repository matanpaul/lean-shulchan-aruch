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

namespace Machloket.yd_87_3

-- For meat in almond milk, does this arrangement meet the reading’s standard for avoiding a misleading appearance? / בבשר בחלב שקדים, האם הסידור עומד בדרישת השיטה למניעת מראית עין?
-- With no display, assume almonds are unavailable. Taz still prefers a cue. We read Be’er Sheva’s rim and LaKelal VeLaPerat’s tentative inside placement literally. Neither identifies oats as a recognizable cue. / בהיעדר סימן מניחים שאין שקדים בהישג יד. הט״ז עדיין מעדיף היכר. קראנו כפשוטן את דרישת השפה בבאר שבע ואת ההצעה בלכלל ולפרט להניח בפנים. אין בהם זיהוי של שיבולת שועל כהיכר.
-- f0 = Poultry instead of beef / עוף במקום בשר בהמה
-- f1 = Visible almonds on the rim / שקדים גלויים על שפת הקערה
-- f2 = Visible almonds in the milk / שקדים גלויים בתוך החלב

-- Maharshal / מהרש״ל (reported) · Turei Zahav on Shulchan Arukh, Yoreh De'ah 87:4
-- לאסור לאכול בשר עוף בחלב של שקדים אא"כ הניחו משקדים אצלו
def position0 (_f0 f1 f2 : Bool) : Answer :=
  (if f1 then .yes else (if f2 then .unknown else .no))

-- Rema / רמ״א (reported) · Turei Zahav on Shulchan Arukh, Yoreh De'ah 87:4
-- משא"כ בבשר עוף בחלב שהוא דרבנן
def position1 (f0 f1 f2 : Bool) : Answer :=
  (if f0 then .yes else (if f1 then .yes else (if f2 then .unknown else .no)))

-- Taz / ט״ז (direct) · Turei Zahav on Shulchan Arukh, Yoreh De'ah 87:4
-- במקום שאין לו שקדים אין לאסור בשביל זה האכילה
def position2 (f0 f1 f2 : Bool) : Answer :=
  (if f0 then .yes else (if f1 then .yes else (if f2 then .unknown else .yes)))

-- Be’er Sheva / באר שבע (direct) · Be'er Sheva 17:2
-- בשפת הקערה למעלה
def position3 (_f0 f1 _f2 : Bool) : Answer :=
  (if f1 then .yes else .no)

-- LaKelal VeLaPerat / לכלל ולפרט (direct) · LaKelal VeLaPerat, Volume II, 16 Kashrut 13:6
-- שר"ל בתוכו
def position4 (f0 _f1 f2 : Bool) : Answer :=
  (if f0 then .unknown else (if f2 then .yes else .no))

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1) (mask.testBit 2),
   position1 (mask.testBit 0) (mask.testBit 1) (mask.testBit 2),
   position2 (mask.testBit 0) (mask.testBit 1) (mask.testBit 2),
   position3 (mask.testBit 0) (mask.testBit 1) (mask.testBit 2),
   position4 (mask.testBit 0) (mask.testBit 1) (mask.testBit 2)]

theorem checked : certificate 3 run
    [[.no, .no, .yes, .no, .no],
     [.no, .yes, .yes, .no, .unknown],
     [.yes, .yes, .yes, .yes, .no],
     [.yes, .yes, .yes, .yes, .unknown],
     [.unknown, .unknown, .unknown, .no, .yes],
     [.unknown, .yes, .yes, .no, .unknown],
     [.yes, .yes, .yes, .yes, .yes],
     [.yes, .yes, .yes, .yes, .unknown]]
    true [0, 1, 2, 1, 4, 5, 2, 5] = true := by decide

end Machloket.yd_87_3
