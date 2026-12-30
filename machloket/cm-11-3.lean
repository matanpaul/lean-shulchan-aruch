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

namespace Machloket.cm_11_3

-- Can the court rely on neighbors alone at this stage of a summons? / האם בית הדין יכול לסמוך על השכנים לבדם בשלב זה של ההזמנה?
-- Assume a route bypassing court and neighbors warned of sanctions. A temporary closure need not change the usual route. Tashbetz distinguishes a messenger’s testimony. / מניחים שדרכו אינה עוברת בבית הדין ושהזהירו את השכנים. סגירה זמנית לא בהכרח משנה את הדרך הרגילה. התשב״ץ מבחין בעדות השליח.
-- f0 = The summoned person returns that day instead of the next / המוזמן חוזר באותו יום במקום למחרת
-- f1 = Imposing a ban after missed summonses instead of setting the first date / נידוי לאחר אי התייצבות חוזרת במקום קביעת זמן ראשון

-- Ramah / רמ״ה (reported) · Shita Mekubetzet on Bava Kamma 112b:12
-- אבל בתלתא זימני למכתב עליה פתיחא או לשמותיה לא סמכינן
def position0 (f0 f1 : Bool) : Answer :=
  (if f0 then (if f1 then .no else .yes) else .no)

-- R. M. of Saragossa / ר״מ מסרקסטה (reported) · Shita Mekubetzet on Bava Kamma 112b:12
-- ולמחר אי לא אתא לקמי דייני משמתינן ליה
def position1 (f0 _f1 : Bool) : Answer :=
  (if f0 then .yes else .no)

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.no, .no],
     [.yes, .yes],
     [.no, .no],
     [.no, .yes]]
    true [3, 3, 3, 3] = true := by decide

end Machloket.cm_11_3
