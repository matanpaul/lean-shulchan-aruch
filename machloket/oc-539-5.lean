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

namespace Machloket.oc_539_5

-- Does waiting for the next available market meet the loss test for selling on Chol HaMoed? / האם ההמתנה לשוק הזמין הבא מקיימת את תנאי ההפסד המתיר מכירה בחול המועד?
-- Assume a definite reduction when indicated, ordinary weekly trade and no extra festival spending. Market cancellation matters insofar as it produces one of these losses. / מניחים הפסד ודאי כשסומן, מסחר שבועי רגיל וללא תוספת להוצאות החג. ביטול השוק חשוב ככל שהוא גורם לאחד ההפסדים.
-- f0 = Delay will reduce expected profit even if the goods keep / הדחייה תפחית את הרווח הצפוי גם אם הסחורה תישמר
-- f1 = Spoilage before then will cut into principal / קלקול הסחורה עד אז יפגע בקרן

-- Yerushalmi · principal test / ירושלמי · פחת הקרן (reported) · Arukh HaShulchan, Orach Chaim 539:10
-- אבל אם לא יפסיד מהקרן – אסור למוכרה
def position0 (_f0 f1 : Bool) : Answer :=
  (if f1 then .yes else .no)

-- Rivash · includes profit / ריב״ש · גם פחת הרווח (reported) · Arukh HaShulchan, Orach Chaim 539:10
-- הריב"ש מפרש דפחת הריוח הוי גם כן דבר האבד
def position1 (f0 f1 : Bool) : Answer :=
  (if f0 then .yes else (if f1 then .yes else .no))

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.no, .no],
     [.no, .yes],
     [.yes, .yes],
     [.yes, .yes]]
    true [1, 1, 1, 1] = true := by decide

end Machloket.oc_539_5
