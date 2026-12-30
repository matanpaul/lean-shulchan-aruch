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
-- Both families buy as partners for the mitzvah. The model extends Rashba’s reasoning about partners to their purchase. Arukh HaShulchan recommends an announcement even where intent can be inferred. / שתי המשפחות שותפות בקנייה לשם מצווה. המודל מחיל עליהן את נימוק הרשב״א בשותפים. ערוך השולחן ממליץ להכריז גם כשאפשר להסיק את כוונת השותפים.
-- f0 = All shares have already been given expressly on condition of return / כל החלקים כבר ניתנו במפורש במתנה על מנת להחזיר
-- f1 = Two families instead of the whole congregation / שתי משפחות במקום כל הקהל

-- Rashba · designation / רשב״א · ברירה (reported) · Arukh HaShulchan, Orach Chaim 658:20
-- אינו צריך מתנה, ולא תנאי מפורש
def position0 (_f0 _f1 : Bool) : Answer :=
  .no

-- Arukh HaShulchan · precaution / ערוך השולחן · ליתר ביטחון (direct) · Arukh HaShulchan, Orach Chaim 658:20
-- ולפי שאין הכל מודים בזה, כמבואר שם, לכן טוב להכריז
def position1 (f0 _f1 : Bool) : Answer :=
  (if f0 then .no else .yes)

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

-- First review. Checks use current answers. Inferences for study only.
-- Rashba himself discusses partners who bought an indivisible etrog for the mitzvah. Ritva reports that this shared purpose suffices for designation. We apply that reasoning to two purchasing families, so their number adds no reason to announce a gift. Chatam Sofer explains ownership in turns. Radbaz raises a separate issue for noncontributors. The printed precaution belongs to Arukh HaShulchan.
-- הרשב״א עצמו דן בשותפים שקנו אתרוג שאינו ניתן לחלוקה לצורך המצווה. הריטב״א מביא שדי בכוונה זו לברירה. החלת הטעם על שתי משפחות שותפות אינה מוסיפה טעם להכרזה. החתם סופר מסביר את הבעלות לפי זמנים, והרדב״ז מעלה שאלה נפרדת על מי שלא השתתף בתשלום. ההמלצה להכריז בדפוס היא של ערוך השולחן.
-- Rashba on Bava Batra 137b:2
-- Ritva on Sukkah 41b:1
-- Teshuvot HaRadbaz Volume 2 702:2
-- Responsa Chatam Sofer, Choshen Mishpat 131:8
-- Arukh HaShulchan OC 658:20 · HB 9102, PDF 420, left
theorem reviewedAnswers :
    (run 2)[0]? = some .no := by decide

theorem checked : certificate 2 run
    [[.no, .yes],
     [.no, .no],
     [.no, .yes],
     [.no, .no]]
    true [0, 0, 2, 2] = true := by decide

end Machloket.oc_658_9
