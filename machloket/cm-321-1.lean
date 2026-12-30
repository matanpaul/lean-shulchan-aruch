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
-- Assume ordinary use of this spring, no contrary custom and binding express terms. With the need box off, another source suffices with extra work. Inclusion in the lease and a rent deduction are separate questions. / מניחים שימוש רגיל במעיין זה, בלי מנהג סותר. תנאי מפורש מחייב. כשהצורך אינו מסומן אפשר להשקות ממקור אחר בטורח נוסף. הכללת המעיין בחכירה וניכוי מדמי החכירה הן שאלות נפרדות.
-- f0 = The field needs the spring for irrigation / השדה זקוק למעיין להשקיה
-- f1 = The lease expressly includes the spring / המעיין נכלל בחוזה במפורש

-- Netivot / נתיבות (direct) · Netivot HaMishpat, Beurim on Shulchan Arukh, Choshen Mishpat 321:1
-- דלא החכיר לו מעיין כלל
def position0 (_f0 f1 : Bool) : Answer :=
  (if f1 then .yes else .no)

-- Ra’anach via Chatam Sofer / ראנ״ח בחתם סופר (reported) · Responsa Chatam Sofer, Choshen Mishpat 161:4
-- משום שנהר ההוא צורך השדה וממנו הוא משקה
def position1 (_f0 _f1 : Bool) : Answer :=
  .yes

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
    (run 0)[1]? = some .yes := by decide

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
    (run 0)[1]? = some .yes := by decide

-- Third review. Checks use current answers. Inferences for study only.
-- The original print confirms §38 as cited by Shakh. In the right column Ra’anach includes the river because the field needs it and draws water from it. In the left he denies a rent deduction if the small spring fails but the larger river still permits irrigation with effort. Taz also discusses effort. Chatam Sofer and Maharsham examine control over tax rights. The remedy leaves open whether a silent lease includes a spring when another canal suffices.
-- הדפוס הראשון מאשר את ההפניה של הש״ך לסימן ל״ח. בטור הימני הראנ״ח כולל את הנהר בחכירה מפני שהשדה זקוק לו וממנו משקים אותה. בטור השמאלי הוא שולל ניכוי כשיבש המעיין הקטן ועדיין אפשר להשקות מהנהר הגדול בטורח. גם הט״ז דן בטורח. החתם סופר והמהרש״ם דנים בשליטה בזכויות המס. מדין הניכוי לא הוכרע אם חכירה סתם כוללת את המעיין כשתעלה אחרת מספיקה.
-- Siftei Kohen on Shulchan Arukh, Choshen Mishpat 321:1:1
-- Turei Zahav on Shulchan Arukh, Choshen Mishpat 321:1
-- Responsa Chatam Sofer, Choshen Mishpat 161:9
-- Teshuvot Maharsham Volume II 199:4
-- Ra’anach I §38 · Constantinople 5370, 68a, foot of right column · HebrewBooks 44359, p. 147
-- Ra’anach I §38 · Constantinople 5370, 68a, middle left, alternative irrigation · HebrewBooks 44359, p. 147
-- Jerusalem 5720 · CM III, Shakh 321:1, 17b, right of the main text above §321 · PDF 414
-- Jerusalem 5720 · CM III, Taz 321:1, 17b, outer right column · PDF 414
theorem thirdReview :
    (run 0)[1]? = some .yes := by decide

-- Fourth review. Checks use current answers. Inferences for study only.
-- Shakh points to a two-cistern dispute. Maharashdam lets the buyer use the nearer, familiar cistern despite the shared alternative. The deed expressly conveys courtyard uses including a cistern. Sema likewise considers permanent dedication to the field. Neither establishes which water rights Ra’anach would imply in a silent lease.
-- הש״ך מפנה לדין שני בורות. המהרשד״ם מזכה את הקונה בשימוש בבור הקרוב והרגיל אף שיש בור משותף אחר. בשטר נמכרו במפורש תשמישי החצר ובכללם בור. גם הסמ״ע מתחשב בייחוד הקבוע לשדה. לא התברר אילו זכויות מים יכלול הראנ״ח בחכירה סתם.
-- Maharshakh II §198, cited by Chatam Sofer, considers a district-wide relocation of trading stalls. Its rent question cannot establish which facilities a lease includes.
-- במהרש״ך ב קצ״ח שציין החתם סופר נידונה העתקת כל החנויות ממקומן. מדין השכר שם אין הוכחה אילו מתקנים נכללו בשכירות.
-- Siftei Kohen on Shulchan Arukh, Choshen Mishpat 215:2:1
-- Me'irat Einayim on Shulchan Arukh, Choshen Mishpat 215:26
-- Responsa Maharashdam, Choshen Mishpat 298:1
-- Responsa Maharashdam, Choshen Mishpat 298:3
-- Responsa Maharashdam, Choshen Mishpat 298:4
-- Maharshakh II §198 · 141b, right, relocation of shops · HebrewBooks 1130, p. 280
theorem fourthReview :
    (run 0)[1]? = some .yes := by decide

-- Fifth review. Checks use current answers. Inferences for study only.
-- Assume the field normally draws from this spring but could use another source with extra work. Rashi describes irrigation beyond rain and actual use of the spring. Ra’anach treats its failure as a defect in the leased object, then separately limits rent relief. Chatam Sofer concludes that the spring and, all the more, the tree count as the field. We infer inclusion even with a backup source.
-- מניחים שהשדה מושקה בדרך כלל ממעיין זה ואפשר להשקות ממקור אחר בטורח. רש״י מתאר צורך בהשקיה מעבר לגשם ושימוש בפועל במעיין. הראנ״ח מונה את ייבוש המעיין בין הפגמים בגוף המושכר, ובנפרד מגביל את הניכוי. החתם סופר מסיק שהמעיין וכל שכן האילן הם בכלל השדה. מכאן הסקנו הכללה גם כשיש מקור חלופי.
-- If “need” means indispensable, the conclusion fails. Rashi’s tree adds easy fruit, and his rent discussion concerns a premium. Taz tests extra work. Rashba allows custom to supply terms, but we assume no separate local rule.
-- אם ״צורך״ פירושו שאי אפשר בלעדיו, ההסקה אינה עומדת. האילן ברש״י מוסיף פירות בלא טורח, ודיון החכירות נוגע לתוספת במחיר. הט״ז בוחן טורח נוסף. הרשב״א נותן למנהג תוקף כתנאי, אך כאן לא הנחנו מנהג מקומי מיוחד.
-- Rashi on Bava Metzia 103b:13:1
-- Rashi on Bava Metzia 103b:13:2
-- Rashi on Bava Metzia 103b:13:3
-- Teshuvot haRashba part IV 125:3
-- Turei Zahav on Shulchan Arukh, Choshen Mishpat 321:2
-- Ra’anach I §38 · Constantinople 5370, 68a, upper left, defect in the leased object · HebrewBooks 44359, p. 147
-- Chatam Sofer CM §161 · Vienna 5622, 61a, lower left, conclusion after the comparison with the shop
theorem fifthReview :
    (run 0)[1]? = some .yes := by decide

theorem checked : certificate 2 run
    [[.no, .yes],
     [.no, .yes],
     [.yes, .yes],
     [.yes, .yes]]
    true [0, 1, 0, 1] = true := by decide

end Machloket.cm_321_1
