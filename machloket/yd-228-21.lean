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

namespace Machloket.yd_228_21

-- For a joint undertaking, does this reading accept the phrasing alone as grounds to exclude reliance on the group? / בהתחייבות משותפת, האם לפי קריאה זו די בניסוח לשלול שבועה על דעת רבים?
-- Shakh challenges the proof of the distinction. His answer here concerns the proof alone. Extending this debate to five assumes the joint agreement emphasized by Noda BiYehudah. / הש״ך מערער על הכרח החילוק. תשובתו כאן נוגעת להוכחה בלבד. ההרחבה לחמישה מניחה את ההסכמה המשותפת שהדגיש הנודע ביהודה.
-- f0 = Each swears on the understanding of each other person separately instead of all together / כל אחד נשבע על דעת כל חבר בפני עצמו במקום על דעת כולם יחד
-- f1 = Five participants instead of four, all with a common stake / חמישה משתתפים במקום ארבעה, לכולם עניין משותף

-- Mabit / מבי״ט (reported) · Siftei Kohen on Shulchan Arukh, Yoreh De'ah 228:68:1
-- שאם נשבעו ע"ד כ"א מהם לא מיקרי ע"ד רבים
def position0 (f0 _f1 : Bool) : Answer :=
  (if f0 then .yes else .no)

-- Shakh · challenge / ש״ך · השגה (direct) · Siftei Kohen on Shulchan Arukh, Yoreh De'ah 228:68:1
-- ואין זה מוכרח
def position1 (_f0 _f1 : Bool) : Answer :=
  .no

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.no, .no],
     [.yes, .no],
     [.no, .no],
     [.yes, .no]]
    true [1, 1, 3, 3] = true := by decide

end Machloket.yd_228_21
