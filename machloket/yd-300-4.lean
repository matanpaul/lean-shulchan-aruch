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

namespace Machloket.yd_300_4

-- Does the way the wool and linen stockings are worn by itself make them joined? / האם צורת הלבישה כשלעצמה מחברת את בתי השוקיים של צמר ופשתן?
-- Assume no direct attachment between garments. We infer from Taz and Havot Yair that even a partial obstruction can defeat an otherwise usable side opening. / אין חיבור ישיר בין הבגדים. מהט״ז ומחוות יאיר הסקנו שגם עיכוב המצריך הפשטה חלקית עשוי לבטל את תועלת הפתח הצדדי.
-- f0 = A full-length side opening in the inner stocking / לאורך הגרב הפנימית יש פתח צדדי מלא
-- f1 = Even with an opening, a cuff requires rolling down the outer stocking first / גם עם פתח, שפת הגרב החיצונית מחייבת להפשילה תחילה

-- Restrictive view in Rema / הדעה האוסרת ברמ״א (reported) · Arukh HaShulchan, Yoreh De'ah 300:24
-- דמאחר דא"א לפשוט התחתונה בלא העליונה הוי כחיבור
def position0 (f0 f1 : Bool) : Answer :=
  (if f0 then (if f1 then .yes else .no) else .yes)

-- Practice in Arukh HaShulchan / המנהג בערוך השולחן (direct) · Arukh HaShulchan, Yoreh De'ah 300:24
-- והעולם נוהגים להקל דלא ס"ל כדיעה זו
def position1 (_f0 _f1 : Bool) : Answer :=
  .no

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.yes, .no],
     [.no, .no],
     [.yes, .no],
     [.yes, .no]]
    true [0, 0, 2, 3] = true := by decide

end Machloket.yd_300_4
