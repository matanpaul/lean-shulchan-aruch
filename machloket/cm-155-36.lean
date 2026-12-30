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

namespace Machloket.cm_155_36

-- Can the neighbor object to the smoke at this stage? / האם השכן רשאי למחות בעשן בשלב זה?
-- Ordinary prescriptive conditions are assumed for occasional smoke. Daily recurrence alone does not tell us whether smoke lingers most of the day. / מניחים ששאר תנאי החזקה התקיימו בעשן מזדמן. חזרה יומית אינה מלמדת אם העשן שוהה רוב היום.
-- f0 = Constant smoke instead of occasional smoke / עשן תדיר במקום עשן מזדמן
-- f1 = After years of silence instead of at the outset / לאחר שנות שתיקה במקום בתחילה

-- Terumat HaDeshen / תרומת הדשן (direct) · Terumat HaDeshen, Part II 137
-- שאפי' לכתחילה לא מצי מעכב
def position0 (f0 _f1 : Bool) : Answer :=
  (if f0 then .yes else .no)

-- Shakh / ש״ך (direct) · Siftei Kohen on Shulchan Arukh, Choshen Mishpat 155:19:1
-- ולי נרא' כמ"ש המחבר
def position1 (f0 f1 : Bool) : Answer :=
  (if f0 then .yes else (if f1 then .no else .yes))

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.no, .yes],
     [.yes, .yes],
     [.no, .no],
     [.yes, .yes]]
    true [0, 0, 0, 0] = true := by decide

end Machloket.cm_155_36
