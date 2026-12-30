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

namespace Machloket.yd_297_26

-- With separating furrows and a single row of gourds, does the reading allow this layout? / כשיש תלמים מפרידים ושורה אחת של דילועין, האם לפי השיטה מותר לסדר כך את השורות?
-- Arukh HaShulchan also applies the entanglement concern to two species. We leave Tosafot Yom Tov’s position on just two single rows open. An unnamed crop requires comparable leaf growth. / ערוך השולחן מחיל את חשש ההסתבכות גם בשני מינים. דעת תוספות יום טוב בשתי שורות יחידות נשארת פתוחה. גידול שלא נזכר מצריך דמיון באופן צמיחת העלים.
-- f0 = Two adjacent cucumber rows instead of one / שתי שורות קישואים צמודות במקום אחת
-- f1 = Also one row of Egyptian beans / נוספת שורה אחת של פול המצרי

-- Tosafot Yom Tov / תוספות יום טוב (reported) · Arukh HaShulchan, Yoreh De'ah 297:42
-- מותר לסמוך אפילו שורה אחת של דלועים ושורה אחת של פול המצרי
def position0 (f0 f1 : Bool) : Answer :=
  (if f0 then .yes else (if f1 then .no else .unknown))

-- Arukh HaShulchan / ערוך השולחן (direct) · Arukh HaShulchan, Yoreh De'ah 297:42
-- דרק שורה אחת מותר לסמוך ולא שתי שורות של שני מינים
def position1 (f0 f1 : Bool) : Answer :=
  (if f0 then (if f1 then .no else .yes) else .no)

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.unknown, .no],
     [.yes, .yes],
     [.no, .no],
     [.yes, .no]]
    true [3, 3, 3, 3] = true := by decide

end Machloket.yd_297_26
