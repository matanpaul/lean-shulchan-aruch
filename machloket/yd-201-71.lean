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

namespace Machloket.yd_201_71

-- After definite immersion in an unidentified pool, does the presumption of prior impurity control? / לאחר טבילה ודאית במקווה שאין זוכרים את זהותו, האם חזקת הטומאה מכריעה?
-- The leniency concerns light derivative impurity. Majority and the status of a fixed location pose separate questions. Each inference states which premise it uses. / הקולא עוסקת בטומאה קלה. רוב ודין קבוע מעוררים שאלות שונות. בכל הסקה מפורש על איזו הנחה היא מבוססת.
-- f0 = Light derivative rabbinic impurity instead of Torah-level impurity / ולד הטומאה מדרבנן במקום טומאה מן התורה
-- f1 = Two full pools instead of one beside the single deficient pool / שני מקוואות שלמים במקום אחד לצד מקווה חסר אחד

-- Taz / ט״ז (reported) · Pitchei Teshuva on Shulchan Arukh, Yoreh De'ah 201:44
-- לפי שכאן מיירי אפילו בטמא טומאה דרבנן
def position0 (_f0 f1 : Bool) : Answer :=
  (if f1 then .unknown else .yes)

-- Mishneh LaMelekh / משנה למלך (reported) · Pitchei Teshuva on Shulchan Arukh, Yoreh De'ah 201:44
-- וגם המחבר שהעתיק לשונו מיירי דוקא בטומאה דאורייתא
def position1 (f0 f1 : Bool) : Answer :=
  (if f0 then .no else (if f1 then .unknown else .yes))

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

-- First review. Checks use current answers. Inferences for study only.
-- Mishneh LaMelekh himself limits leniency to derivative rabbinic impurity. Even treating the three pools as a fixed choice leaves an unresolved doubt of the kind he permits. Counting the two valid pools as a majority only strengthens that outcome. We infer that prior impurity does not control either way. Noda BiYehudah discusses why lighter doubts need separate analysis.
-- המשנה למלך עצמו מגביל את הקולא לוולד הטומאה מדברי סופרים. אף אם שלושת המקוואות הם קבוע, נשאר ספק מן הסוג שהוא מטהר. אם הולכים אחר רוב הכשרים מתחזקת מסקנה זו. לפיכך אנו מסיקים שבשתי הדרכים אין חזקת הטומאה מכריעה. הנודע ביהודה דן בנפרד בספק בטומאה קלה.
-- Mishneh LaMelech on Mishneh Torah, Immersion Pools 10:6:1
-- Noda BiYehudah II, Yoreh Deah 64:5
-- Jerusalem reprint · YD III, Pitchei Teshuva 201:44, lower left · PDF 361
-- Jerusalem reprint · YD III, 201:71, center · PDF 361
-- For Torah impurity, Rivash quotes the case of two pools. Taz treats a known forbidden shop among nine permitted ones as fixed. Applying his shop rule to immersion would neutralize the majority, leaving prior status in force. The printed passage has only two pools. Neither author here expressly applies the shop rule to a bather entering one of three pools.
-- בטומאה דאורייתא הריב״ש מצטט את המקרה של שני מקוואות. הט״ז דן בחנות איסור ידועה בין תשע חנויות היתר כקבוע. אם מחילים את דין החנויות על הטבילה, הרוב אינו מכריע והחזקה נשארת. בדפוס נזכרו שני מקוואות בלבד. לא מצאנו אצל שני המחברים החלה מפורשת של דין החנויות על הנכנס לאחד משלושה מקוואות.
-- Mishneh LaMelech on Mishneh Torah, Immersion Pools 10:6:1
-- Turei Zahav on Shulchan Arukh, Yoreh De'ah 110:3
-- Teshuvot HaRivash 294:2
-- Jerusalem reprint · YD III, 201:71, center · PDF 361
-- The printed Pitchei Teshuva records Taz applying the presumption to rabbinic impurity as well. The same fixed-site question remains decisive for his reading. Noda BiYehudah’s argument about two adverse doubts concerns a different uncertainty.
-- פתחי תשובה בדפוס מביא שהט״ז מחיל את החזקה גם בטומאה דרבנן. לשיטתו עדיין צריך לברר אם חל דין קבוע. הדיון של הנודע ביהודה בשני ספקות לחומרה עוסק באי־ודאות אחרת.
-- Turei Zahav on Shulchan Arukh, Yoreh De'ah 110:3
-- Noda BiYehudah II, Yoreh Deah 64:5
-- Jerusalem reprint · YD III, Pitchei Teshuva 201:44, lower left · PDF 361
theorem reviewedAnswers :
    (run 3)[1]? = some .no ∧
    (run 2)[0]? = some .unknown ∧
    (run 2)[1]? = some .unknown ∧
    (run 3)[0]? = some .unknown := by decide

-- Further review. Checks use current answers. Inferences for study only.
-- Taz’s printed test is whether the forbidden source is recognizable in place. The deficient pool is identifiable. Rashash distinguishes touching one of ten creatures in place from one that moved away. Yaavetz likewise ties the rule to the site. If immersion counts as contact at a fixed source, the majority cannot defeat the presumption. Taz does not here classify permanently immovable pools.
-- בדפוס הט״ז מדגיש שהאיסור ניכר במקומו. כאן המקווה החסר מזוהה. הרש״ש מבחין בין מגע באחד מעשרה בעלי חיים במקומם למגע באחד שפירש. גם היעב״ץ תולה את הדין במקום. אם הטבילה כמגע בקבוע, הרוב אינו דוחה את החזקה. אין כאן סיווג של מקוואות שאינם ניידים כלל בדברי הט״ז.
-- Rashash on Ketubot 15a:3
-- Sheilat Yaavetz, Volume I 60:5
-- Turei Zahav on Shulchan Arukh, Yoreh De'ah 110:5
-- Jerusalem 5718 · YD II, p. 508, Taz 110:3, upper left · PDF 242
-- Taz expressly includes rabbinic impurity. His discussion of nine piles explains why a rabbinic search for leaven can require stringency even in doubt. That reason belongs to the search obligation. Noda BiYehudah records the dispute over light impurity. Neither passage determines whether the two full pools count as a majority for Taz.
-- הט״ז כולל במפורש טומאה דרבנן. בדיונו בתשעה ציבורים הוא מבאר מדוע מחמירים בספק בדיקת חמץ דרבנן מטעם המיוחד לתקנת הבדיקה. הנודע ביהודה מביא את המחלוקת בטומאה קלה. אין באלה הכרעה אם שני המקוואות המלאים נחשבים רוב לשיטת הט״ז.
-- Turei Zahav on Shulchan Arukh, Orach Chayim 439:1
-- Noda BiYehudah II, Orach Chaim 45:4
-- Jerusalem reprint · YD III, Taz 201:86, lower right · PDF 361
-- Mishneh LaMelekh distinguishes the bather’s presumption from the status of pure items handled afterward. He questions whether the printed comparison to a pool found deficient implies definite impurity. He applies the fixed-shop analogy to nine piles, and compares a different immersion problem with two paths. Radbaz calls the two-path doubt fixed because one path is certainly impure. Two paths give no majority to test. The three-pool case remains open.
-- המשנה למלך מבחין בין חזקת הטובל לדין הטהרות שעשה. הוא מקשה אם ההשוואה שבדפוס למקווה שנמצא חסר משמעה טומאה ודאית. הוא מדמה תשעה ציבורים לחנויות קבועות ומקרה טבילה אחר לשני שבילים. הרדב״ז מכנה את הספק בשבילים קבוע משום שאחד מהם ודאי טמא. בשני שבילים אין רוב לבחון ולכן דין שלושת המקוואות נשאר פתוח.
-- Mishneh LaMelech on Mishneh Torah, Immersion Pools 10:7:1
-- Mishneh LaMelech on Mishneh Torah, Leavened and Unleavened Bread 2:10:1
-- Teshuvot HaRadbaz Volume 6 2171:2
-- Jerusalem reprint · YD III, 201:71, center, closing words · PDF 361
theorem furtherReview :
    (run 2)[0]? = some .unknown ∧
    (run 3)[0]? = some .unknown ∧
    (run 2)[1]? = some .unknown := by decide

theorem checked : certificate 2 run
    [[.yes, .yes],
     [.yes, .no],
     [.unknown, .unknown],
     [.unknown, .no]]
    true [1, 1, 1, 1] = true := by decide

end Machloket.yd_201_71
