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

namespace Machloket.yd_331_117

-- May a trusted person send definitely untithed produce to another trusted person under these notice conditions? / האם חבר רשאי לשלוח טבל ודאי לחבר אחר בתנאי הודעה אלו?
-- We assume either notice reaches the recipient and treat writing as equivalent by inference. Shoel uMeshiv helps explain reliance. A signed acceptance of responsibility is a further step. / מניחים שכל הודעה נמסרה לנמען. השוואת הכתב לדיבור היא הסקה. שואל ומשיב מסייע בביאור חשש ההסתמכות. קבלת אחריות בחתימה היא שאלה נוספת.
-- f0 = The sender explicitly discloses the untithed status orally / השולח מודיע בעל פה במפורש שהפירות טבל
-- f1 = The sender explicitly discloses the untithed status in writing / השולח מוסר הודעה מפורשת בכתב שהפירות טבל

-- R. Yose in Rambam / ר׳ יוסי ברמב״ם (reported) · Rambam on Mishnah Demai 3:3:3
-- מותר לו לשלוח טבל ולהודיע
def position0 (f0 f1 : Bool) : Answer :=
  (if f0 then .yes else (if f1 then .yes else .no))

-- Rambam’s conclusion / מסקנת הרמב״ם (direct) · Rambam on Mishnah Demai 3:3:3
-- ואין הלכה כר' יוסי
def position1 (_f0 _f1 : Bool) : Answer :=
  .no

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.no, .no],
     [.yes, .no],
     [.yes, .no],
     [.yes, .no]]
    true [1, 1, 2, 3] = true := by decide

end Machloket.yd_331_117
