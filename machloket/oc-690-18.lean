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

namespace Machloket.oc_690_18

-- On the proper Megillah date, should each absentee try to gather ten for the reading? / ביום קריאת המגילה בזמנה, האם על כל מי שהחמיץ את הקריאה לחזר אחר עשרה?
-- Assume ten could be assembled with effort. We apply the publicity rationale to each absentee separately, following Benei Banim’s date limitation. Whether the two should read together is a separate question. / מניחים שאפשר לכנס עשרה במאמץ. החַלנו את טעם פרסום הנס על כל אחד בנפרד ולפי הגבלת בני בנים לקריאה בזמנה. העדפת קריאה משותפת לשניים היא שאלה נפרדת.
-- f0 = The town has already held a public reading / כבר קראו בציבור בעיר
-- f1 = Two people missed it instead of one / שניים החמיצו את הקריאה במקום אחד

-- Mishnah Berurah · publicity / משנה ברורה · פרסום הנס (direct) · Mishnah Berurah 690:64
-- לא מטרחינן ליה למכנף עשרה
def position0 (f0 _f1 : Bool) : Answer :=
  (if f0 then .no else .yes)

-- Dissent via Yad Ephraim / החולקים לפי יד אפרים (reported) · Mishnah Berurah 690:64
-- אינו מוסכם לשארי פוסקים ולכן אף בכה"ג יהדר אחר עשרה אנשים
def position1 (_f0 _f1 : Bool) : Answer :=
  .yes

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.yes, .yes],
     [.no, .yes],
     [.yes, .yes],
     [.no, .yes]]
    true [1, 1, 3, 3] = true := by decide

end Machloket.oc_690_18
