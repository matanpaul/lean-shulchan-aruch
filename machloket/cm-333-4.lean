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

namespace Machloket.cm_333_4

-- Does a contractor who quits an eight-dinar job receive four dinars? / האם קבלן שחזר בו ממלאכה בשמונה דינרים מקבל ארבעה?
-- Sema’s calculation assumes uniform work. Shakh suggests two for the half completed when completion costs two, leaves it for study and gives no quarter calculation. / חישוב הסמ״ע מניח מלאכה אחידה. כשההשלמה עולה שניים הש״ך מציע שניים על המחצית שהושלמה, משאיר בצריך עיון ואינו מחשב רבע.
-- f0 = Half the work is done instead of a quarter / הושלמה מחצית המלאכה במקום רבע
-- f1 = Finishing costs six dinars instead of two / ההשלמה עולה שישה דינרים במקום שניים

-- Sema / סמ״ע (direct) · Me'irat Einayim on Shulchan Arukh, Choshen Mishpat 333:16
-- ובהוזלו שמין מה שעשה
def position0 (f0 f1 : Bool) : Answer :=
  (if f0 then (if f1 then .no else .yes) else .no)

-- Shakh’s proposal / הצעת הש״ך (direct) · Siftei Kohen on Shulchan Arukh, Choshen Mishpat 333:22:1
-- דאינו נותן לו רק ב' דינרים
def position1 (f0 _f1 : Bool) : Answer :=
  (if f0 then .no else .unknown)

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.no, .unknown],
     [.yes, .no],
     [.no, .unknown],
     [.no, .no]]
    true [1, 1, 1, 1] = true := by decide

end Machloket.cm_333_4
