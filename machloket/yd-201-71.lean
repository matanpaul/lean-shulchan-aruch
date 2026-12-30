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
-- With two full pools, assume the deficient pool was identifiable at immersion. Only the choice of pool is forgotten. Taz on light impurity also follows R. Yose in this reading. / כשיש שני מקוואות שלמים מניחים שהמקווה החסר היה ניכר בשעת הטבילה. נשכח רק באיזה מקווה טבל. בטומאה קלה קריאתנו בט״ז הולכת גם כרבי יוסי.
-- f0 = Light derivative rabbinic impurity instead of Torah-level impurity / ולד הטומאה מדרבנן במקום טומאה מן התורה
-- f1 = Two full pools instead of one beside the single deficient pool / שני מקוואות שלמים במקום אחד לצד מקווה חסר אחד

-- Taz / ט״ז (reported) · Pitchei Teshuva on Shulchan Arukh, Yoreh De'ah 201:44
-- לפי שכאן מיירי אפילו בטמא טומאה דרבנן
def position0 (_f0 _f1 : Bool) : Answer :=
  .yes

-- Mishneh LaMelekh / משנה למלך (reported) · Pitchei Teshuva on Shulchan Arukh, Yoreh De'ah 201:44
-- וגם המחבר שהעתיק לשונו מיירי דוקא בטומאה דאורייתא
def position1 (f0 _f1 : Bool) : Answer :=
  (if f0 then .no else .yes)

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
    (run 2)[0]? = some .yes ∧
    (run 2)[1]? = some .yes ∧
    (run 3)[0]? = some .yes := by decide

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
    (run 2)[0]? = some .yes ∧
    (run 3)[0]? = some .yes ∧
    (run 2)[1]? = some .yes := by decide

-- Third review. Checks use current answers. Inferences for study only.
-- Taz points to Mikvaot ch. 2. Yachin allows for complete bodily coverage even in the deficient pool. Maharsham distinguishes doubt about becoming pure from doubt about contracting impurity. Rashi and Sha’agat Aryeh discuss fixed contact in the latter setting. Extending that rule to three pools would preserve prior Torah impurity, but these passages leave that extension unconfirmed.
-- הט״ז מפנה למקוואות פרק ב. היכין מעמיד גם כשהמים במקווה החסר מכסים את כל הגוף. המהרש״ם מבחין בין ספק טהרה לספק קבלת טומאה. רש״י ושאגת אריה דנים במגע בקבוע בספק מן הסוג השני. החלת דין זה על שלושה מקוואות תשאיר את חזקת הטומאה מן התורה בעינה, אך ההרחבה לא נתבררה כאן.
-- Teshuvot Maharsham Volume II 3:3
-- Yachin on Mishnah Mikvaot 2:3:1
-- Rashi on Ketubot 15a:11:1
-- Sha'agat Aryeh HaChadashot, Dinei Chadash 18:35
-- Jerusalem reprint · YD III, Taz 201:86, lower right, citation to Mikvaot · PDF 361
-- Jerusalem 5718 · YD II, p. 508, 110:3, center, fixed shops · PDF 242
-- Taz distinguishes uncertainty about which house a mouse entered from certain entry with doubtful food. Here one person certainly immersed, yet the pool is unknown. His leniency for two houses after nullification cannot decide a bather’s prior rabbinic impurity. Maharsham records the dispute over that presumption without testing a majority of pools.
-- הט״ז מבחין בין ספק לאיזה בית נכנס העכבר לבין כניסה ודאית כשיש ספק מה הכניס. כאן אדם אחד ודאי טבל אך לא ידוע באיזה מקווה. קולתו בשני בתים לאחר ביטול אינה מכריעה בחזקת טומאה קלה מדרבנן. המהרש״ם מביא את המחלוקת בחזקה זו בלי לבחון רוב מקוואות.
-- Teshuvot Maharsham Volume II 3:3
-- Turei Zahav on Shulchan Arukh, Orach Chayim 439:3
-- Jerusalem reprint · YD III, Taz 201:86, lower right, citation to Mikvaot · PDF 361
-- Mishneh LaMelekh quotes Tosafot excluding an indistinguishable mixture from the fixed-source rule. Here the deficient pool can be identified. That removes one objection to treating the pools as fixed, without establishing that entering a pool is like buying from a shop. The effect of the majority on prior Torah impurity remains open.
-- המשנה למלך מביא מתוספות שאין דין קבוע בתערובת שאינה ניכרת. כאן המקווה החסר ניכר. בכך נופל טעם אחד לשלול קבוע, אך טרם הוכח שכניסה למקווה דומה ללקיחה מחנות. השפעת הרוב על חזקת הטומאה מן התורה עדיין טעונה בירור.
-- Teshuvot Maharsham Volume II 3:3
-- Mishneh LaMelech on Mishneh Torah, Marriage 9:6:1
-- Jerusalem 5718 · YD II, p. 508, 110:3, center, fixed shops · PDF 242
theorem thirdReview :
    (run 2)[0]? = some .yes ∧
    (run 3)[0]? = some .yes ∧
    (run 2)[1]? = some .yes := by decide

-- Fourth review. Checks use current answers. Inferences for study only.
-- Taz treats a person certainly going to the group as a fixed choice in Even HaEzer 6:15. Assume the deficient pool was already known and marked out at immersion. Applying his test to entry into one of the three pools neutralizes the majority. We infer that prior Torah impurity stands, though Taz says Torah doubt alone would suffice.
-- הט״ז באבן העזר ו טו מחשיב הליכה ודאית למקום הקבוצה לקבוע. בהנחה שכבר בשעת הטבילה נודע והוכר איזה מקווה חסר, החלת מבחן זה על הכניסה לאחד משלושה מקוואות מבטלת את יתרון הרוב. מכאן אנו מסיקים שחזקת הטומאה מן התורה נשארת, אף שלדברי הט״ז די בספק תורה עצמו.
-- The bather went to the water in place. Rav Pealim’s objection about a mixture identified only later would require different facts.
-- הטובל בא אל המים במקומם. טענת רב פעלים על תערובת שנודעה רק אחר כך שייכת לנתונים אחרים.
-- Turei Zahav on Shulchan Arukh, Even HaEzer 6:15
-- Turei Zahav on Shulchan Arukh, Even HaEzer 4:17
-- Turei Zahav on Shulchan Arukh, Yoreh De'ah 110:4
-- Responsa Rav Pealim, Volume I, Yoreh Deah 23:41
-- Noda BiYehudah II, Even HaEzer 28:5
-- Jerusalem 5718 · YD II, Taz 110:4, upper left, recognizable source · PDF 244
-- Jerusalem reprint · YD III, Taz 201:86, lower right, Torah doubt · PDF 361
-- On the same assumption of a known deficiency and certain entry, the fixed choice leaves a doubt. Ordinary rabbinic doubt favors leniency. Here Taz explicitly invokes R. Yose, whom Rash reads as retaining the person’s prior impurity even in the light case. We infer yes on that reading of Taz. Rav Pealim’s case of later identification explains why the timing matters here too.
-- גם כאן, כשהחסרון ידוע והכניסה ודאית, דין קבוע משאיר ספק. בספק דרבנן רגיל מקילים. כאן הט״ז מפנה בפירוש לרבי יוסי, שלפירוש הר״ש משאיר את האדם בחזקת טומאתו גם בטומאה קלה. לפי קריאה זו בט״ז אנו מסיקים שכן. גם כאן חשובה שעת ההכרה בחסרון, כפי שעולה מההשוואה למקרה של זיהוי מאוחר ברב פעלים.
-- Arukh HaShulchan defends Taz by distinguishing impurity wholly of rabbinic origin. That narrower reading would exclude this case.
-- ערוך השולחן מיישב את הט״ז בחילוק לגבי טומאה שעיקרה מדרבנן. בקריאה המצמצמת המקרה הזה יוצא מן הכלל.
-- Turei Zahav on Shulchan Arukh, Even HaEzer 6:15
-- Turei Zahav on Shulchan Arukh, Yoreh De'ah 110:4
-- Rash MiShantz on Mishnah Mikvaot 2:2:5
-- Arukh HaShulchan, Yoreh De'ah 110:10
-- Responsa Rav Pealim, Volume I, Yoreh Deah 23:41
-- Jerusalem 5718 · YD II, Taz 110:4, upper left, recognizable source · PDF 244
-- Arukh HaShulchan · YD 201:211, II, p. 187, lower left, exception · PDF 189
-- Arukh HaShulchan · YD 201:211, II, p. 188, upper right, rebuttal · PDF 190
-- Mishneh LaMelekh explains the two-path problem through the impossibility of clearing both people in one decision. He also questions moving a rule of public-domain impurity into the leaven laws. Neither comparison tells us how he counts a sole bather choosing among three identifiable pools.
-- המשנה למלך מסביר את דין שני שבילין בכך שאי אפשר לטהר את שני האנשים בהוראה אחת. הוא גם תמה על העתקת דין טומאה ברשות הרבים לדיני חמץ. אין מכאן הכרעה כיצד ישקול טובל יחיד באחד משלושה מקוואות ניכרים.
-- Noda BiYehudah tests fixed members of a household. A ruling by Mishneh LaMelekh extending fixed selection to bodily entry would bridge the gap.
-- הנודע ביהודה בוחן בני בית קבועים. דרושה ראיה שהמשנה למלך מחיל דין קבוע גם על כניסה בגוף.
-- Mishneh LaMelech on Mishneh Torah, Other Sources of Defilement 19:2:1
-- Mishneh LaMelech on Mishneh Torah, Leavened and Unleavened Bread 2:11:1
-- Noda BiYehudah II, Even HaEzer 28:5
-- Arukh HaShulchan · YD 201:211, II, p. 187, lower left, exception · PDF 189
theorem fourthReview :
    (run 2)[0]? = some .yes ∧
    (run 3)[0]? = some .yes ∧
    (run 2)[1]? = some .yes := by decide

-- Fifth review. Checks use current answers. Inferences for study only.
-- Rash and Meiri discuss touching one of nine frogs and one impure creature. Chatam Sofer explains that the objects stay fixed and the person touches one in place. Shoel uMeshiv invokes the converse majority. We apply that contact test to immersion where the deficient pool was identifiable in advance. With the majority neutralized, Mishneh LaMelekh’s rule for prior Torah impurity leaves it in force.
-- הר״ש והמאירי דנים בנגיעה באחד מתוך תשעה צפרדעים ושרץ טמא. החתם סופר מפרש שהפרטים נשארו קבועים והאדם נגע באחד במקומו. שואל ומשיב מביא את הרוב ההפוך. אנו מחילים מבחן מגע זה על טבילה כשהמקווה החסר היה ניכר מראש. משבטל יתרון הרוב נותרת חזקת הטומאה מן התורה לפי שיטת המשנה למלך.
-- Mishneh LaMelekh discusses public space when someone may have contracted impurity. We transfer only the fixed-contact test. The outcome for purification comes from his immersion discussion. He does not expressly address three pools.
-- המשנה למלך דן ברשות הרבים בספק אם נטמא. ההשוואה היא רק לדין מגע בקבוע. את התוצאה לעניין טהרה למדנו מדיונו בטבילה. הוא אינו דן במפורש בשלושה מקוואות.
-- Meiri on Ketubot 15a:4
-- Chidushei Chatam Sofer on Ketubot 15a:5
-- Shoel uMeshiv Mahadura VI 61:5
-- Rash MiShantz on Mishnah Tahorot 5:1:4
-- Mishneh LaMelech on Mishneh Torah, Other Sources of Defilement 19:1:1
-- Jerusalem reprint · YD III, 201:71, center, continuing presumption · PDF 361
-- Jerusalem 5718 · YD II, 110:3, center, finding away from the source · PDF 242
theorem fifthReview :
    (run 2)[1]? = some .yes := by decide

theorem checked : certificate 2 run
    [[.yes, .yes],
     [.yes, .no],
     [.yes, .yes],
     [.yes, .no]]
    true [1, 1, 3, 3] = true := by decide

end Machloket.yd_201_71
