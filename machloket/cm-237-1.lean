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

namespace Machloket.cm_237_1

-- Would the proposed bargain analogy excuse overtaking a protected buyer after the price was agreed? / האם הדמיון למציאה לפי המודל מתיר להקדים קונה מוגן אחרי פסיקת דמים?
-- We transfer Bach’s test for unique lease profits to a discount, excluding local enactments. Terumat HaDeshen gives no distance limit. / אנו מקישים מרווחי חכירה מיוחדים בב״ח להנחה, בלי תקנות מקומיות. תרומת הדשן אינו נותן שיעור למרחק.
-- f0 = Exceptional discount instead of the usual price / הנחה חריגה במקום המחיר הרגיל
-- f1 = No comparable deal elsewhere / אין עסקה מקבילה במקום אחר

-- Ramban via Netivot / רמב״ן בנתיבות (reported) · Netivot HaMishpat, Hidushim on Shulchan Arukh, Choshen Mishpat 237:2
-- והרמב"ן חולק
def position0 (_f0 _f1 : Bool) : Answer :=
  .no

-- Bach’s analogy / היקש מהב״ח (direct) · Teshuvot Bayit Chadash, HaYeshanot 61:3
-- דלא נמצא במקום אחר חשיב כהפקר
def position1 (f0 f1 : Bool) : Answer :=
  (if f0 then (if f1 then .yes else .no) else .no)

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.no, .no],
     [.no, .no],
     [.no, .no],
     [.no, .yes]]
    true [3, 3, 3, 3] = true := by decide

end Machloket.cm_237_1
