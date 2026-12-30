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

namespace Machloket.cm_18_1

-- May five appointees decide by three votes against two? / האם חמישה נבחרים מכריעים בשלושה קולות נגד שניים?
-- All five express a view. Sema reconstructs Rema’s distinction. Noda BiYehudah separates advice from an extra vote. / כולם הביעו דעה. הסמ״ע מציע חילוק בדעת הרמ״א. הנודע ביהודה מבחין בין עצה לתוספת קול.
-- f0 = Appointed by the litigants instead of the community / נבחרו בידי בעלי הדין במקום הקהל
-- f1 = Explicit majority clause instead of silence / התנו במפורש ללכת אחר הרוב במקום לשתוק

-- Sema on Rema / סמ״ע בדעת הרמ״א (direct) · Me'irat Einayim on Shulchan Arukh, Choshen Mishpat 18:9
-- ובין בעלי דינים שבררו בעצמם
def position0 (f0 f1 : Bool) : Answer :=
  (if f0 then .yes else (if f1 then .yes else .no))

-- R. Akiva Eiger / רבי עקיבא איגר (direct) · Rabbi Akiva Eiger on Shulchan Arukh, Choshen Mishpat 18:4
-- או בע"ד שביררו הכל א' הוא
def position1 (_f0 f1 : Bool) : Answer :=
  (if f1 then .yes else .no)

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.no, .no],
     [.yes, .no],
     [.yes, .yes],
     [.yes, .yes]]
    true [1, 1, 1, 1] = true := by decide

end Machloket.cm_18_1
