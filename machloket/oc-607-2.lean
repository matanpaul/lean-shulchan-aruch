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

namespace Machloket.oc_607_2

-- Does this reading explain the public list of sins by treating common wording as a prayer formula? / האם קריאה זו מנמקת את אמירת רשימת החטאים בקול בכך שהנוסח המשותף נחשב לתפילה?
-- Arukh HaShulchan’s reason is extended to another list only by analogy. Torah Temimah explains the practice through permission to give details. These are explanations, with no conclusion about changing the liturgy. / טעם ערוך השולחן הורחב לרשימה אחרת בהיקש בלבד. תורה תמימה מסביר את המנהג ברשות לפרט. המבחן עוסק בנימוק ואין בו הכרעה בשינוי נוסח התפילה.
-- f0 = Everyone recites the same words regardless of conduct / כולם אומרים את אותן מילים בלי קשר למעשיהם
-- f1 = Another fixed list instead of Al Chet / רשימה קבועה אחרת במקום על חטא

-- Arukh HaShulchan / ערוך השולחן (direct) · Arukh HaShulchan, Orach Chaim 607:4
-- כיון שהוא נוסחא בשוה לכל, והוי כנוסח תפילה
def position0 (f0 _f1 : Bool) : Answer :=
  (if f0 then .yes else .no)

-- Torah Temimah / תורה תמימה (direct) · Torah Temimah on Torah, Exodus 32:31:2
-- שרק אין חיוב בזה אבל בודאי רשאי לומר
def position1 (f0 f1 : Bool) : Answer :=
  (if f0 then (if f1 then .unknown else .no) else .no)

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.no, .no],
     [.yes, .no],
     [.no, .no],
     [.yes, .unknown]]
    true [1, 1, 1, 1] = true := by decide

end Machloket.oc_607_2
