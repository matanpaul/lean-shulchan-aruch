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

namespace Machloket.oc_658_9

-- For a joint mitzvah purchase, does this account leave a reason to announce the gift as a precaution on day one? / בקנייה משותפת למצווה, האם לפי קריאה זו יש טעם להכריז על המתנה ליתר ביטחון ביום הראשון?
-- Rashba’s automatic designation addresses a congregation. We leave the two-family extension open for that account. Arukh HaShulchan also discusses partners. His precaution does not invalidate implied intent. / הברירה שבדברי הרשב״א עוסקת בציבור. השארנו פתוחה את הרחבתה לשתי משפחות. ערוך השולחן דן גם בשותפים. המלצתו להכריז אינה פוסלת כוונה משתמעת.
-- f0 = All shares have already been given expressly on condition of return / כל החלקים כבר ניתנו במפורש במתנה על מנת להחזיר
-- f1 = Two families instead of the whole congregation / שתי משפחות במקום כל הקהל

-- Rashba · designation / רשב״א · ברירה (reported) · Arukh HaShulchan, Orach Chaim 658:20
-- אינו צריך מתנה, ולא תנאי מפורש
def position0 (f0 f1 : Bool) : Answer :=
  (if f0 then .no else (if f1 then .unknown else .no))

-- Arukh HaShulchan · precaution / ערוך השולחן · ליתר ביטחון (direct) · Arukh HaShulchan, Orach Chaim 658:20
-- ולפי שאין הכל מודים בזה, כמבואר שם, לכן טוב להכריז
def position1 (f0 _f1 : Bool) : Answer :=
  (if f0 then .no else .yes)

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.no, .yes],
     [.no, .no],
     [.unknown, .yes],
     [.no, .no]]
    true [0, 0, 0, 0] = true := by decide

end Machloket.oc_658_9
