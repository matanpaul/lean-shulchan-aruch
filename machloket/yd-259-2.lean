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

namespace Machloket.yd_259_2

-- Absent an express condition, does local practice meet this reading’s test for reclaiming a synagogue gift? / בהיעדר תנאי מפורש, האם המנהג המקומי עומד בדרישת השיטה להשבת חפץ שנתרם לבית הכנסת?
-- The test assumes the donor knew the practice. For benches, a custom about scrolls alone fails to establish the relevant usage. Shakh questions the inference from Maharik. / מניחים שהנותן הכיר את הנוהג. בספסלים, מנהג בספרי תורה בלבד אינו מוכיח את הנוהג הדרוש. הש״ך מקשה על ההסקה מדברי מהרי״ק.
-- f0 = A settled custom covering this object instead of isolated examples / מנהג קבוע בחפץ מסוג זה במקום מקרים בודדים
-- f1 = Local sages endorsed the practice instead of householders alone / חכמי המקום תמכו בנוהג במקום בעלי בתים בלבד

-- Rema as explained by Shakh / רמ״א לפי הש״ך (reported) · Siftei Kohen on Shulchan Arukh, Yoreh De'ah 259:8:1
-- דהעיקר תלוי שיהא מנהג קבוע וגם הב"ח נמשך אחר דברו הרב
def position0 (f0 _f1 : Bool) : Answer :=
  (if f0 then .yes else .no)

-- Maharik as read by Shakh / מהרי״ק לפי השגת הש״ך (reported) · Siftei Kohen on Shulchan Arukh, Yoreh De'ah 259:8:1
-- מנהג קבוע על פי חכמי המקום ולא ע"פ המון בעלי בתים
def position1 (f0 f1 : Bool) : Answer :=
  (if f0 then (if f1 then .yes else .no) else .no)

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.no, .no],
     [.yes, .no],
     [.no, .no],
     [.yes, .yes]]
    true [1, 1, 1, 1] = true := by decide

end Machloket.yd_259_2
