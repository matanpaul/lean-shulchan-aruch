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

namespace Machloket.oc_162_8

-- After a first wash with less than a revi’it of valid leftover water, does drying substitute for the second rinse in this explanation? / לאחר שטיפה ראשונה בפחות מרביעית משיירי טהרה, האם הניגוב ממלא בהסבר זה את מקום המים השניים?
-- Beit Yosef and Levush credit the water’s origin. Lechem Chamudot credits drying. This comparison concerns the explanation before renewed contact. We assume glass leaves the same droplets. / הבית יוסף והלבוש מנמקים בשיירי טהרה ולחם חמודות בניגוב. ההשוואה היא בטעם הטהרה לפני המגע החוזר. הנחנו שעל הזכוכית נשארות אותן טיפות.
-- f0 = A second rinse preceded drying / קדמה לניגוב שטיפה שנייה
-- f1 = Dried on glass instead of a wall / ניגב על זכוכית במקום בכותל

-- Beit Yosef and Levush / בית יוסף ולבוש (reported) · Kaf HaChayim on Shulchan Arukh, Orach Chayim 162:48:1
-- משום דאתו משיירי טהרה
def position0 (_f0 _f1 : Bool) : Answer :=
  .no

-- Lechem Chamudot / לחם חמודות (reported) · Kaf HaChayim on Shulchan Arukh, Orach Chayim 162:48:1
-- היא המטהרת היד במקום מים שניים
def position1 (f0 _f1 : Bool) : Answer :=
  (if f0 then .no else .yes)

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.no, .yes],
     [.no, .no],
     [.no, .yes],
     [.no, .no]]
    true [0, 0, 2, 2] = true := by decide

end Machloket.oc_162_8
