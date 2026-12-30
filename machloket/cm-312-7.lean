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

namespace Machloket.cm_312_7

-- May a departing tenant who gave no notice sublet the remaining term to a suitable replacement? / האם שוכר העוזב ללא הודעה רשאי להשכיר את יתרת התקופה לשוכר חלופי הגון?
-- Assume a separate home and a comparable household with no extra burden. If selected, the binding clause agreed at inception permits substitution even after prepayment. Refunds, release and the owner’s own re-letting are separate. / מדובר בדירה נפרדת ובמשפחה דומה ללא הכבדה. אם נבחר היתר מפורש, הוא תנאי מחייב מתחילת השכירות המתיר החלפה גם לאחר תשלום מראש. החזר, פטור והשכרה חוזרת בידי המשכיר הם שאלות נפרדות.
-- f0 = The full rent was paid in advance / כל השכר שולם מראש
-- f1 = An express substitution clause instead of silence / היתר החלפה מפורש בחוזה במקום שתיקה

-- Mahara Sasson via Pitchei Teshuva / מהר״א ששון בפתחי תשובה (reported) · Pitchei Teshuva on Shulchan Arukh, Choshen Mishpat 312:5
-- שאם השוכר כבר הקדים השכר שא"י להעמיד אחר במקומו
def position0 (f0 f1 : Bool) : Answer :=
  (if f0 then (if f1 then .yes else .no) else .yes)

-- Maharam · Cremona §259 / מהר״ם · קרימונה רנ״ט (direct) · Teshuvot Maharam, Cremona Edition 259:1
-- יכול להשכירו לאדם אחר במקומו אם ירצה
def position1 (_f0 _f1 : Bool) : Answer :=
  .yes

-- Ketzot HaChoshen / קצות החושן (direct) · Ketzot HaChoshen on Shulchan Arukh, Choshen Mishpat 316:2:2
-- אפי' בהקדים שכרו יכול להשכירו לאחר א"כ כוותי' נקטינן
def position2 (_f0 _f1 : Bool) : Answer :=
  .yes

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1),
   position2 (mask.testBit 0) (mask.testBit 1)]

-- First review. Checks use current answers. Inferences for study only.
-- Assume the parties expressly agreed at inception that a substitute could enter even after prepayment. The gloss in Mishneh LaMelech reports Sasson’s objection as the owner’s refusal of others. CM 315 and Sema bind the owner to the agreed term. We infer consent here. This combination is absent from the report of Sasson.
-- בהנחה שהתירו במפורש בשעת השכירות להכניס מחליף גם אחרי תשלום מראש, אנו מסיקים שההיתר מחייב. ההגהה במשנה למלך מביאה בשם מהר״א ששון טענה של סירוב להכניס אחרים. לפי סימן שט״ו והסמ״ע התנאי מחייב את המשכיר. אין כאן ציטוט מפורש ממהר״א ששון על צירוף זה.
-- Me'irat Einayim on Shulchan Arukh, Choshen Mishpat 315:3
-- Mishneh LaMelech on Mishneh Torah, Hiring 5:5:1
-- Mishneh LaMelech on Mishneh Torah, Sales 23:8:1
-- Jerusalem 5720 · CM III, 315:2, 13b, center · PDF 406
-- Jerusalem 5720 · CM III, 315:3, 14a, upper center · PDF 407
-- At the end of Cremona §259 Maharam expressly allows Levi to install a substitute under their agreement. Applying the agreed right after payment is our inference under CM 315. Repayment is a separate question.
-- בסוף תשובת קרימונה רנ״ט מהר״ם מתיר בפירוש ללוי להושיב את מי שירצה מכוח התנאי. אנו מחילים את ההיתר גם אחרי תשלום על פי סימן שט״ו. השבת דמי השכירות היא שאלה נפרדת.
-- Me'irat Einayim on Shulchan Arukh, Choshen Mishpat 315:3
-- Teshuvot Maharam, Cremona Edition 259
-- Jerusalem 5720 · CM III, 315:2, 13b, center · PDF 406
-- Jerusalem 5720 · CM III, Sema 316:3, 14a, below 316:1 · PDF 407
-- Without a clause, Prague §679 records an objection in a prepaid ten-year lease. Its first argument ends with an attribution to an earlier authority. Shoel uMeshiv flags tensions in the collection about larger households. Neither passage fixes the interpretation of Cremona §259 on prepayment alone.
-- כשאין תנאי, בתשובה תרע״ט שבדפוס פראג מובאת התנגדות במקרה של עשר שנים ששולמו מראש. הדיון הראשון מסתיים בייחוס לחכם קודם. שואל ומשיב מציין סתירות בקובץ בעניין ריבוי דיירים. אין בכך הכרעה בפירוש תשובת קרימונה רנ״ט בתשלום מראש לבדו.
-- Teshuvot Maharam, Cremona Edition 259
-- Teshuvot Maharam, Prague Edition 679:1
-- Shoel uMeshiv Mahadura II 4:77:2
-- Jerusalem 5720 · CM III, Sema 316:3, 14a, below 316:1 · PDF 407
theorem reviewedAnswers :
    (run 3)[0]? = some .yes ∧
    (run 3)[1]? = some .yes ∧
    (run 1)[1]? = some .yes := by decide

-- Further review. Checks use current answers. Inferences for study only.
-- In print, Pitchei Teshuva reports Netivot applying the heirs’ precedent to prepaid rent in a separate home. Arukh HaShulchan offers a competing explanation. Death forced the heirs’ departure. Radbaz protects an equally sized household already in residence, without specifying prepayment. Cremona §259 allows ordinary substitution in general terms. These readings leave uncertain how Maharam would treat voluntary departure after full payment.
-- בפתחי תשובה בדפוס מובא בשם הנתיבות שמדין היורשים יש ללמוד שגם בתשלום מראש אפשר להשכיר כשאין המשכיר דר עמו. ערוך השולחן מציע חילוק אחר, שהיורשים אנוסים מחמת המיתה. הרדב״ז מגן על מי שכבר נכנס בלי להרבות בדיורים, ואינו מזכיר תשלום מראש. מהר״ם בדפוס קרימונה רנ״ט מתיר החלפה בסתם. נותר ספק בדעתו בעזיבה מרצון אחרי תשלום מלא.
-- Pitchei Teshuva on Shulchan Arukh, Choshen Mishpat 316:2
-- Arukh HaShulchan, Choshen Mishpat 316:5
-- Teshuvot HaRadbaz Volume 1 139:2
-- Jerusalem 5720 · CM III, Pitchei Teshuva 316:2, 14b, middle right, reporting Netivot · PDF 408
theorem furtherReview :
    (run 1)[1]? = some .yes := by decide

-- Third review. Checks use current answers. Inferences for study only.
-- In the fuller Prague parallel to Cremona §259 the questioner invokes Ra’avan’s objection, also found in §679. Maharam answers that the widow admits leasing to Levi. He extends his proof to ordinary leases. Once acquired, even by money, the term may be sublet. Sema distinguishes the separate home from refund issues when the owner re-lets. We infer yes if payment leaves the term intact. Maharam does not specify full prepayment.
-- בנוסח המורחב בדפוס פראג המקביל לקרימונה רנ״ט השואל מביא את טענת ראב״ן שבסימן תרע״ט. מהר״ם משיב שהאלמנה מודה שהשכירה ללוי. ראיותיו חלות גם בשכירות סתם. משקנה השוכר את השכירות, אף בכסף, רשאי הוא להשכיר ליתרת הזמן. הסמ״ע דן בנפרד בבית שאין המשכיר דר בו עם השוכר ובהחזר כשהמשכיר עצמו משכיר לאחר. אנו מסיקים שמותר אם התשלום משאיר את זכות השכירות בתוקפה. מהר״ם אינו מזכיר הקדמת כל השכר.
-- Teshuvot Maharam, Prague Edition 680:2
-- Teshuvot Maharam, Prague Edition 680:1
-- Me'irat Einayim on Shulchan Arukh, Choshen Mishpat 316:1
-- Me'irat Einayim on Shulchan Arukh, Choshen Mishpat 316:3
-- Maharam, Prague collection §680 · Budapest 5654, 92b, lower left · HebrewBooks 43090, p. 193
-- Maharam §680 · Budapest 5654, 93a, left, acquisition and signature · HebrewBooks 43090, p. 194
-- Jerusalem 5720 · CM III, Sema 316:1, 14a, below the main text · PDF 407
theorem thirdReview :
    (run 1)[1]? = some .yes := by decide

theorem checked : certificate 2 run
    [[.yes, .yes, .yes],
     [.no, .yes, .yes],
     [.yes, .yes, .yes],
     [.yes, .yes, .yes]]
    true [1, 1, 1, 1] = true := by decide

end Machloket.cm_312_7
