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

namespace Machloket.oc_12_1

-- Two marked ends on one side broke. Is the fringe still valid? / שני ראשים מסומנים בצד אחד נפסקו. האם הציצית עדיין כשרה?
-- Each mark identifies a different thread. Every opposite end suffices for tying. Rabbenu Tam also requires two entirely intact threads. / כל סימן מזהה חוט אחר. בכל ראש נגדי יש כדי עניבה. רבנו תם דורש גם שני חוטים שלמים לגמרי.
-- f0 = The third marked end also broke / גם הראש המסומן השלישי נפסק
-- f1 = The fourth marked end also broke / גם הראש המסומן הרביעי נפסק

-- Rabbenu Tam / רבנו תם (reported) · Arukh HaShulchan, Orach Chaim 12:9
-- אין כשר אלא אם כן שני חוטין ישארו שלמין לגמרי
def position0 (f0 f1 : Bool) : Answer :=
  (if f0 then .no else (if f1 then .no else .yes))

-- Rambam and majority / רמב״ם ורוב הפוסקים (reported) · Arukh HaShulchan, Orach Chaim 12:8
-- אפילו נפסקו כל ארבעה חוטין שמצד אחד לגמרי עד הגדיל – כשר
def position1 (_f0 _f1 : Bool) : Answer :=
  .yes

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.yes, .yes],
     [.no, .yes],
     [.no, .yes],
     [.no, .yes]]
    true [1, 1, 2, 3] = true := by decide

end Machloket.oc_12_1
