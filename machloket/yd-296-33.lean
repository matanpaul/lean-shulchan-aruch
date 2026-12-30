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

namespace Machloket.yd_296_33

-- With six cubits between the outer rows, may these vines be counted as a vineyard? / כשבין השורות החיצוניות שש אמות, האם אפשר למנות את הגפנים ככרם?
-- Assume sufficient vines in each outer row. Extending the dispute to two interior rows is our inference. R. Shimon questions which rows will survive. Actual removal eliminates that uncertainty. / מניחים די גפנים בכל שורה חיצונית. ההרחבה לשתי שורות פנימיות היא הסקה שלנו. ר׳ שמעון מפקפק אילו שורות ישרדו. עקירה בפועל מסלקת ספק זה.
-- f0 = Four rows two cubits apart instead of three rows three cubits apart / ארבע שורות במרווחי שתי אמות במקום שלוש במרווחי שלוש אמות
-- f1 = Interior rows actually removed instead of only marked for removal / השורות הפנימיות כבר נעקרו במקום להיות מיועדות לעקירה בלבד

-- Sages / חכמים (reported) · Mishnat Eretz Yisrael on Mishnah Kilayim 5:2:8
-- השורות האמצעיות העומדות להיעקר יש לראות "כאילו אינן"
def position0 (_f0 _f1 : Bool) : Answer :=
  .yes

-- R. Shimon / ר׳ שמעון (reported) · Mishnat Eretz Yisrael on Mishnah Kilayim 5:2:8
-- ייתכן שהשורות האמצעיות הן שתעלינה יפה והוא יעקור את החיצוניות
def position1 (_f0 f1 : Bool) : Answer :=
  (if f1 then .yes else .no)

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.yes, .no],
     [.yes, .no],
     [.yes, .yes],
     [.yes, .yes]]
    true [0, 1, 0, 1] = true := by decide

end Machloket.yd_296_33
