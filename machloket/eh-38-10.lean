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

namespace Machloket.eh_38_10

-- The father initially remained silent. Does that satisfy an express betrothal condition of silence upon hearing? / האב שתק בתחילה. האם התקיים תנאי קידושין מפורש שישתוק בשעת שמיעה?
-- Rema allows for apparently futile protest away from home. Beit Shmuel challenges the analogy to Rivash. A groom standing beside the absent father remains untested. / הרמ״א מתחשב במחאה שנראית חסרת תועלת מחוץ לבית. בית שמואל מקשה על הלימוד מהריב״ש. המקרה שבו החתן לצד האב מחוץ לבית לא הוכרע.
-- f0 = He first heard away from home, apart from the groom / שמע לראשונה מחוץ לביתו והרחק מהחתן
-- f1 = He later protested at home, immediately on return if away / מחה אחר כך בביתו, ואם היה בחוץ מחה מיד כשחזר

-- Rema via Beit Shmuel / רמ״א בבית שמואל (reported) · Beit Shmuel 38:21
-- דין זה הוציא הרב מתשו' ריב"ש
def position0 (f0 f1 : Bool) : Answer :=
  (if f0 then (if f1 then .no else .yes) else .yes)

-- Beit Shmuel’s objection / קושיית בית שמואל (direct) · Beit Shmuel 38:21
-- אבל אם מתנה על מנת שישתוק כל שנתקיים התנאי מקודשת
def position1 (_f0 _f1 : Bool) : Answer :=
  .yes

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.yes, .yes],
     [.yes, .yes],
     [.yes, .yes],
     [.no, .yes]]
    true [3, 3, 3, 3] = true := by decide

end Machloket.eh_38_10
