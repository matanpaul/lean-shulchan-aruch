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

namespace Machloket.eh_50_3

-- After the bride withdraws, can the groom recover the disputed feast expense? / כשהכלה חוזרת בה, האם החתן יכול לגבות את הוצאת הסעודה שבמחלוקת?
-- Raavad objects to liability for voluntary spending. The custom-based model uses the seif’s proof requirement and Radbaz’s limit on excess reported by Ba’er Hetev. / הראב״ד משיג על חיוב בהוצאה מרצון. המודל המבוסס על מנהג משלב את דרישת העדים שבסעיף ואת הגבלת התוספת ברדב״ז המובא בבאר היטב.
-- f0 = The claim concerns only the excess above local custom / התביעה נוגעת רק לתוספת שמעבר למנהג המקום
-- f1 = Witnesses prove the amount, otherwise disputed and unproved / עדים מוכיחים את הסכום שאחרת שנוי במחלוקת וללא ראיה

-- Raavad via Taz / ראב״ד בט״ז (reported) · Turei Zahav on Shulchan Arukh, Even HaEzer 50:5
-- איבוד ממון שבעל הממון עושה אעפ"י שזה גורם לו פטור
def position0 (_f0 _f1 : Bool) : Answer :=
  .no

-- Maggid Mishneh via Beit Shmuel / מגיד משנה בבית שמואל (reported) · Beit Shmuel 50:7
-- אבל כאן לא היה כוונתו להרויח אלא להתנהג כמנהג
def position1 (f0 f1 : Bool) : Answer :=
  (if f0 then .no else (if f1 then .yes else .no))

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.no, .no],
     [.no, .no],
     [.no, .yes],
     [.no, .no]]
    true [2, 2, 2, 2] = true := by decide

end Machloket.eh_50_3
