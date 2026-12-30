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

namespace Machloket.cm_321_1

-- Does the field lease include the spring itself? / האם המעיין עצמו בכלל חכירת השדה?
-- Express terms are assumed binding. Netivot allows a regional-loss deduction even without leasing the spring. Neither sets a threshold for land served by a second canal. / מניחים שהתנאי המפורש מחייב. הנתיבות מאפשר ניכוי במכת מדינה אף כשהמעיין אינו מוחכר. אין כאן שיעור לשטח שמושקה מתעלה אחרת.
-- f0 = The field needs the spring for irrigation / השדה זקוק למעיין להשקיה
-- f1 = The lease expressly includes the spring / המעיין נכלל בחוזה במפורש

-- Netivot / נתיבות (direct) · Netivot HaMishpat, Beurim on Shulchan Arukh, Choshen Mishpat 321:1
-- דלא החכיר לו מעיין כלל
def position0 (_f0 f1 : Bool) : Answer :=
  (if f1 then .yes else .no)

-- Ra’anach via Chatam Sofer / ראנ״ח בחתם סופר (reported) · Responsa Chatam Sofer, Choshen Mishpat 161:4
-- משום שנהר ההוא צורך השדה וממנו הוא משקה
def position1 (f0 f1 : Bool) : Answer :=
  (if f0 then .yes else (if f1 then .yes else .unknown))

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

-- First review. Checks use current answers. Inferences for study only.
-- The Vienna text gives dependence on the river as a reason for inclusion. Inferring exclusion whenever dependence is absent would reverse that implication. Sema distinguishes a field’s condition from the parties’ words. Bach uses the wording “this vineyard” by analogy in a dispute over hides. Neither settles Ra’anach’s reading for a silent lease with another water supply.
-- בדפוס וינה תלות השדה בנהר היא טעם לכלול אותו בחכירה. אין להסיק מכאן את ההפך כשאין תלות. הסמ״ע מבחין בין מצב השדה ללשון הצדדים. הב״ח משווה את הלשון ״כרם זה״ למקרה של מכירת עורות. אין בכך הכרעה בדעת ראנ״ח כשיש מקור מים אחר ולא פירשו בחוזה.
-- Me'irat Einayim on Shulchan Arukh, Choshen Mishpat 321:1
-- Me'irat Einayim on Shulchan Arukh, Choshen Mishpat 321:11
-- Teshuvot Bayit Chadash, HaYeshanot 47:4
-- Jerusalem 5720 · CM III, Sema 321:1, 17b, below the seif · PDF 414
-- Chatam Sofer CM §161 quoting Ra’anach · Vienna 5622, 61a, left
theorem reviewedAnswers :
    (run 0)[1]? = some .unknown := by decide

-- Further review. Checks use current answers. Inferences for study only.
-- Pitchei Teshuva first cites §38, as does Be’er Hetev. The printed continuation reads §58 and again rests inclusion on the field’s need for water. Rivash’s loss of tax revenue illustrates an external setback. Rashba discusses extra effort under express wording. Neither resolves whether Ra’anach includes a spring actually used when another canal would suffice.
-- פתחי תשובה מפנה תחילה לסימן ל״ח, וכך גם באר היטב. בהמשך הדפוס כתוב נ״ח, ושוב טעם ההכללה הוא צורך השדה בנהר. הפסד הכנסות ממס בריב״ש מדגים נזק חיצוני. הרשב״א דן בתוספת טורח כשפירשו בחוזה. אין מכאן הכרעה אם לדעת ראנ״ח מעיין שמשתמשים בו כלול בחכירה סתם גם כשתעלה אחרת מספיקה.
-- Pitchei Teshuva on Shulchan Arukh, Choshen Mishpat 321:1
-- Ba'er Hetev on Shulchan Arukh, Choshen Mishpat 321:1
-- Rashba on Bava Metzia 103b:1
-- Teshuvot HaRivash 426:4
-- Jerusalem 5720 · CM III, Pitchei Teshuva 321:1, 18b, middle right, first reference · PDF 416
-- Jerusalem 5720 · CM III, Pitchei Teshuva 321:1, 19a, lower left, second reference · PDF 417
-- Jerusalem 5720 · CM III, Pitchei Teshuva 321:1, 19a, lower left, shop comparison · PDF 417
theorem furtherReview :
    (run 0)[1]? = some .unknown := by decide

theorem checked : certificate 2 run
    [[.no, .unknown],
     [.no, .yes],
     [.yes, .yes],
     [.yes, .yes]]
    true [1, 1, 1, 1] = true := by decide

end Machloket.cm_321_1
