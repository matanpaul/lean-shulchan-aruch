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

namespace Machloket.yd_239_14

-- When an oath against eating meat is repeated the same day, must the two equal periods run consecutively? / כשחוזרים באותו יום על שבועה שלא לאכול בשר, האם שתי התקופות השוות מצטרפות בזו אחר זו?
-- Applying the twenty-day dispute to seven is our inference. Rashba illustrates a purpose for repetition even without extra days if the first oath is annulled. / העברת המחלוקת מעשרים יום לשבעה היא הסקה שלנו. הרשב״א מדגים תועלת בכפילות אף בלי תוספת ימים כשהשבועה הראשונה הותרה.
-- f0 = Explicit intent to add a new period instead of silence about intent / כוונה מפורשת להוסיף תקופה במקום אמירה סתמית
-- f1 = Seven days each time instead of twenty / שבעה ימים בכל פעם במקום עשרים

-- Rema / רמ״א (reported) · Siftei Kohen on Shulchan Arukh, Yoreh De'ah 239:30:1
-- דאם אמר שתי פעמים עשרים יום אסור בבשר מ' יום
def position0 (_f0 _f1 : Bool) : Answer :=
  .yes

-- Shakh / ש״ך (direct) · Siftei Kohen on Shulchan Arukh, Yoreh De'ah 239:30:1
-- ודאי אינו אסור אלא עשרים יום
def position1 (f0 _f1 : Bool) : Answer :=
  (if f0 then .yes else .no)

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.yes, .no],
     [.yes, .yes],
     [.yes, .no],
     [.yes, .yes]]
    true [0, 0, 2, 2] = true := by decide

end Machloket.yd_239_14
