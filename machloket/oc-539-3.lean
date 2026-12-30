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

namespace Machloket.oc_539_3

-- May a seller demand payment on Chol HaMoed for goods sold earlier? / האם מוכר רשאי לתבוע בחול המועד את דמי הסחורה שמכר קודם החג?
-- Rav Pealim explains the conversion into a loan. For the first test, applying the visitor exception to a departing local buyer requires a comparable threat to collection. / רב פעלים מסביר את הפיכת הדמים למלווה. במבחן הראשון ההרחבה לקונה מקומי העומד לנסוע מצריכה סיכון דומה לגבייה.
-- f0 = A rare visit with real risk of loss instead of a reliably available buyer / ביקור נדיר עם חשש הפסד ממשי במקום קונה הזמין לגבייה
-- f1 = The price was converted to a debt before the festival / הדמים נזקפו בחוב לפני המועד

-- First opinion / דעה ראשונה (reported) · Arukh HaShulchan, Orach Chaim 539:9
-- אלא אם כן יהא הלוקח אדם שאינו מצוי במקום המוכר
def position0 (f0 _f1 : Bool) : Answer :=
  (if f0 then .yes else .no)

-- Beit Yosef / בית יוסף (reported) · Arukh HaShulchan, Orach Chaim 539:9
-- הוה ליה כהלואה, ומותר לגבות ממנו בחול המועד אפילו אם דר עמו באותה העיר
def position1 (f0 f1 : Bool) : Answer :=
  (if f0 then .yes else (if f1 then .yes else .no))

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.no, .no],
     [.yes, .yes],
     [.no, .yes],
     [.yes, .yes]]
    true [2, 2, 2, 2] = true := by decide

end Machloket.oc_539_3
