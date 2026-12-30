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

namespace Machloket.eh_22_8

-- With her husband in town, is seclusion with this man permitted? / כשבעלה בעיר, האם מותר לה להתייחד עם איש זה?
-- The seif excludes special familiarity. We read Tosafot’s permission with Binat Adam’s qualification that her husband must know where to find her. Rashi’s exemption concerns lashes. / הסעיף מוציא מכלל ההיתר מי שגס בה. אנו קוראים את היתר התוספות לפי הסייג של בינת אדם שבעלה יודע היכן למצוא אותה. הפטור ברש״י נוגע למלקות.
-- f0 = Her husband is unaware of her location / בעלה אינו יודע היכן היא
-- f1 = She and the man grew up together / היא והאיש גדלו יחד

-- Tosafot via Beit Shmuel / תוספות בבית שמואל (reported) · Beit Shmuel 22:12
-- כשטו' תוס' דליכ' איסור
def position0 (f0 f1 : Bool) : Answer :=
  (if f0 then .no else (if f1 then .no else .yes))

-- Rashi via Ba’er Hetev / רש״י בבאר היטב (reported) · Ba'er Hetev on Shulchan Arukh, Even HaEzer 22:8
-- ולרש"י אסור ואין לוקין
def position1 (_f0 _f1 : Bool) : Answer :=
  .no

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

-- First review. Checks use current answers. Inferences for study only.
-- Tosafot argues from Rav Bibi’s visit to the couple’s home that the usual exemption reaches the prohibition itself. Taz discusses the same incident. In Rema’s responsum the husband was even in the house. The printed Pitchei Teshuva gives Binat Adam’s objection at an unknown address. Tosafot does not test that fact.
-- תוספות מוכיחים ממעשה רב ביבי בבית בני הזוג שההיתר הרגיל נוגע גם לעצם האיסור. הט״ז דן באותו מעשה. בתשובת הרמ״א הבעל היה אף בבית. בפתחי תשובה הנדפס מובאת הסתייגות הבינת אדם כשהבעל אינו יודע היכן היא. תוספות אינם דנים בפרט זה.
-- Tosafot on Kiddushin 81a:7:1
-- Responsa of Rema 12:5
-- Turei Zahav on Shulchan Arukh, Even HaEzer 22:7
-- Jerusalem 5720 · Pitchei Teshuva 22:7, center, opening lines · PDF 121
-- Jerusalem 5720 · Beit Shmuel 22:12, upper left · PDF 121
theorem reviewedAnswers :
    (run 1)[0]? = some .no := by decide

-- Further review. Checks use current answers. Inferences for study only.
-- Chokhmat Adam expressly objects when the husband does not know where she is. Radbaz cites Tosafot for women working away from home with their husbands’ permission. B’Mareh HaBazak distinguishes fear of discovery from a restraint felt anywhere in town. The printed Chelkat Mechokek cites Bach, who follows Rashi’s stricter view. Tosafot never chooses between those two explanations.
-- חכמת אדם אוסר במפורש כשאין הבעל יודע היכן היא. הרדב״ז מביא את התוספות בנשים היוצאות לעבוד ברשות בעליהן. במראה הבזק מבחינים בין חשש שהבעל יגיע לבין אימה המלווה אותה בכל העיר. חלקת מחוקק בדפוס מפנה לב״ח הפוסק לחומרא כרש״י. התוספות אינם בוחרים בין שני ההסברים.
-- Chokhmat Adam 126:6
-- Teshuvot HaRadbaz Volume 3 919:2
-- B'Mareh HaBazak Volume V 111:13
-- Chelkat Mechokek 22:12
-- Bach, Even HaEzer 22:10:1
-- Jerusalem 5720 · Chelkat Mechokek EH 22:12, first line on right · PDF 121
theorem furtherReview :
    (run 1)[0]? = some .no := by decide

-- Third review. Checks use current answers. Inferences for study only.
-- Penei Yehoshua uses fear of discovery to defend Rashi. Pitchei Teshuva cites the sukkah case, where Tzafnat Paneach suggests a new bride may lack that fear. Binyan Tziyon suggests Deborah’s husband often left town. The printed Beit Shmuel extends the familiarity exception to an open door. None tells us whether Tosafot require a husband in town to know his wife’s location.
-- פני יהושע מסביר את החשש מגילוי בשיטת רש״י. פתחי תשובה מפנה לסוגיה בסוכה, שם צפנת פענח מציע שעדיין אין אימת הבעל על הכלה. בנין ציון מציע שבעלה של דבורה נעדר תכופות מן העיר. בית שמואל בדפוס מחיל את דין גס בה גם בפתח פתוח. אין מכאן הכרעה אם תוספות מצריכים שהבעל שבעיר ידע היכן אשתו.
-- Penei Yehoshua on Kiddushin 81a:3
-- Binyan Tziyon 138:4
-- Tzafnat Pa'neach on Mishneh Torah, Forbidden Intercourse 22:12:1
-- Beit Shmuel 22:13
-- Pitchei Teshuva on Shulchan Arukh, Even HaEzer 22:6
-- Rashi on Sukkah 25b:8:1
-- Jerusalem 5720 · Beit Shmuel EH 22:13, upper left · PDF 121
theorem thirdReview :
    (run 1)[0]? = some .no := by decide

-- Fourth review. Checks use current answers. Inferences for study only.
-- Tosafot Shantz and R. Akiva Eiger distinguish ordinary seclusion when the husband is in town from seclusion after a warning. The printed Be’er HaGolah records the stricter reading. Sefer Puah cites disagreement about an unknown location, but assigns neither result to Tosafot on Kiddushin.
-- תוספות שאנץ ורבי עקיבא איגר מבחינים בין ייחוד רגיל כשבעלה בעיר לבין סתירה אחרי קינוי. באר הגולה בדפוס מביא את השיטה המחמירה. ספר פוע״ה מביא מחלוקת כשהבעל אינו יודע את מקומה בלי לייחס אחת מן הדעות לתוספות בקידושין.
-- Petach Einayim distinguishes versions of Tosafot on Sotah. Even the parallel that permits ordinary seclusion never says whether the husband knew where to find her.
-- פתח עינים מבחין בין קובצי תוספות לסוטה. גם במקבילה המתירה ייחוד רגיל לא נאמר אם ידע הבעל היכן למצוא אותה.
-- Tosafot Shantz on Sotah 25a:2
-- Petach Einayim on Sotah 25a:2
-- Teshuvot Rabbi Akiva Eiger 99:2
-- Be'er HaGolah on Shulchan Arukh, Even HaEzer 22:15
-- Sefer Puah, First Volume; Family and Purity, IV Laws of Medical Examination 21:21
-- Jerusalem 5720 · Be’er HaGolah EH 22:15, upper right · PDF 120
theorem fourthReview :
    (run 1)[0]? = some .no := by decide

-- Fifth review. Checks use current answers. Inferences for study only.
-- The early Beit Shmuel prints the Tosafot reading in gloss 10, numbered 12 in later editions. Rashi fears an immediate return. In the school case Beit Shmuel allows for a wife’s unexpected visit, a mechanism B’Mareh HaBazak also uses for supervision. That argument depends on access to a known place.
-- בבית שמואל בדפוס הראשון קריאת התוספות מופיעה בס״ק י, לעומת יב בדפוסים מאוחרים. רש״י חושש לבוא הבעל מיד. בבית הספר בית שמואל דן באפשרות שהאישה תבוא במפתיע. גם במראה הבזק משתמשים באפשרות זאת לשמירה. טעם זה תלוי בגישה למקום ידוע.
-- The school example concerns a wife guarding her husband. Tosafot reject Rashi’s result, but the text does not say whether they also reject his explanation.
-- דוגמת בית הספר עוסקת באישה המשמרת את בעלה. תוספות חולקים על מסקנת רש״י בלי להבהיר אם חלקו גם על טעמו.
-- Rashi on Kiddushin 81a:7:1
-- Beit Shmuel 22:22
-- B'Mareh HaBazak Volume VII 93:21
-- B'Mareh HaBazak Volume V 111:12
-- Beit Shmuel · Dyhernfurth 1689, EH 22, gloss 10, right column · HebrewBooks 8454, p. 59
theorem fifthReview :
    (run 1)[0]? = some .no := by decide

-- Sixth review. Checks use current answers. Inferences for study only.
-- No, on Binat Adam’s reading of the permission. In the same printed column he cites Yam Shel Shelomoh for Tosafot’s permission in advance, then limits it to her home. At another house her husband does not know where to find her. What deters her is the prospect of his discovering the seclusion and asking questions. His separate defense of Rashi follows. This applies Binat Adam’s qualification to the permissive view. Tosafot and Beit Shmuel do not address the unknown location expressly.
-- לא, לפי הבנת בינת אדם בהיתר. באותו טור בדפוס הוא מביא בשם ים של שלמה את היתר התוספות לכתחילה ומיד מגבילו לביתה. בבית אחר בעלה אינו יודע היכן למצוא אותה. היא חוששת שיגלה את הייחוד ויחקור אותה. רק אחר כך בא יישוב שיטת רש״י. המודל מחיל את הסייג של בינת אדם על שיטת המתירים. תוספות ובית שמואל לא דנו במפורש במקום שאינו ידוע לבעל.
-- Binat Adam himself hesitates about one man and one woman. Radbaz invokes Tosafot for women working away from home, but with groups and an open entrance, without saying their whereabouts were unknown. Terumat HaDeshen limits the permission after a warning, a different exception.
-- בינת אדם עצמו חושש לשיטת רש״י באיש ואישה לבדם. הרדב״ז מביא את התוספות בנשים העובדות מחוץ לביתן, אך שם היו רבים ופתח פתוח ולא נאמר שמקומן נעלם מבעליהן. תרומת הדשן מסייג לאחר קינוי, חריג אחר.
-- Binat Adam, Shaar Beit haNashim 27:2
-- Binat Adam, Shaar Beit haNashim 27:3
-- Yam shel Shelomoh on Kiddushin 4:22:2
-- Terumat HaDeshen, Part I 244:2
-- Teshuvot HaRadbaz Volume 3 919:1
-- Beur HaGra on Shulchan Arukh, Even HaEzer 22:18
-- Binat Adam · Vilna and Grodno 1828, Shaar Beit HaNashim §27, lower left · HebrewBooks 24603, p. 72
-- Binat Adam · Vilna and Grodno 1828, end of §27 before §28, upper right · HebrewBooks 24603, p. 73
theorem sixthReview :
    (run 1)[0]? = some .no := by decide

theorem checked : certificate 2 run
    [[.yes, .no],
     [.no, .no],
     [.no, .no],
     [.no, .no]]
    true [0, 0, 0, 0] = true := by decide

end Machloket.eh_22_8
