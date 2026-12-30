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

namespace Machloket.eh_2_11

-- For a father with children, does the sibling risk bar marriage in a second, distinct region? / האם חשש נישואי אח ואחות אוסר על אב לילדים לשאת אישה במדינה אחרת?
-- Tashbetz focuses on possible offspring. Beit Meir suggests a limit to concurrent marriages because children usually accompany the father after divorce. The border test stays open. / התשב״ץ מתמקד באפשרות להוליד. בית מאיר מציע לצמצם לנישואין מקבילים כי אחרי גירושין הילדים לרוב הולכים עם האב. הגדרת הגבול נשארת פתוחה.
-- f0 = The first marriage ended in divorce / הנישואין הראשונים הסתיימו בגירושין
-- f1 = The second woman is past childbearing age / האישה השנייה פסקה מללדת

-- Tashbetz / תשב״ץ (direct) · Sefer HaTashbetz, Part III 142:4
-- אם כן הכל תלוי בבנים ולא באשה
def position0 (_f0 f1 : Bool) : Answer :=
  (if f1 then .no else .yes)

-- Beit Meir’s proposal / הצעת בית מאיר (direct) · Beit Meir on Shulchan Arukh, Even HaEzer 2:9
-- על הרוב מוליך בניו הקטנים עמו
def position1 (f0 f1 : Bool) : Answer :=
  (if f0 then .no else (if f1 then .unknown else .yes))

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.yes, .yes],
     [.yes, .no],
     [.no, .unknown],
     [.no, .no]]
    true [1, 1, 1, 1] = true := by decide

end Machloket.eh_2_11
