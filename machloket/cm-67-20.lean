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

namespace Machloket.cm_67_20

-- Does a scholar’s declaration transferring debts to a qualified court suffice? / האם הצהרת תלמיד חכם המוסר חובות לבית דין ראוי מספיקה?
-- For writing, assume the willing judges receive and accept the scholar’s own handwritten declaration in time. They draw up no separate deed. We apply R. Baruch Paz’s reading of delivery to both positions. / בכתיבה מניחים שהדיינים קיבלו במועד את הצהרת תלמיד החכם בכתב ידו והסכימו לה, בלי לערוך שטר נפרד. בשתי העמדות אנו מיישמים את קריאת הרב ברוך פז במסירת הכתב.
-- f0 = In the judges’ presence instead of at a distance / בפני הדיינים במקום מרחוק
-- f1 = Writing alone instead of an oral declaration / כתב בלבד במקום אמירה בעל פה

-- R. Yechiel / ר׳ יחיאל (reported) · Urim VeTumim, Tumim 67:21
-- דאין מועיל כ"א בפני ב"ד
def position0 (f0 f1 : Bool) : Answer :=
  (if f0 then .yes else (if f1 then .yes else .no))

-- Mordechai / מרדכי (reported) · Urim VeTumim, Tumim 67:21
-- והמרדכי חולק עליו מדברי ירושלמי
def position1 (_f0 _f1 : Bool) : Answer :=
  .yes

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

-- First review. Checks use current answers. Inferences for study only.
-- For a letter written at home, distinguish the place of writing from delivery. Gra reads Mordechai’s distant judges as a point about location. R. Yechiel requires presence, but the report leaves unclear whether delivery counts. In the Vienna print Chatam Sofer requires the court to act on this letter. His solution cannot settle either earlier view.
-- במכתב שנכתב בבית יש להבחין בין מקום הכתיבה להגעת הכתב. הגר״א מפרש שבמרדכי הדיינים הם הרחוקים. רבי יחיאל מצריך מסירה בפניהם, אך לא מפורש אם הגעת הכתב נחשבת מסירה כזו. בדפוס וינה החתם סופר מצריך מעשה של בית הדין בעקבות המכתב. אין בכך הכרעה בשתי הדעות הקודמות.
-- Beur HaGra on Shulchan Arukh, Choshen Mishpat 67:35
-- Responsa Chatam Sofer, Choshen Mishpat 113:3
-- Chatam Sofer CM §113 · Vienna 5622, 45b, top right
-- In court the missing act is speech. Sema distinguishes the lender’s words from the judges’ writing. Radbaz requires a deliberate declaration, and Teshuva MeAhava explains the scholars’ exemption. Chatam Sofer conditionally considers writing before the judges. Neither earlier authority expressly equates it with speech.
-- בבית הדין חסרה האמירה. הסמ״ע מבדיל בין דברי המלוה לכתיבת הדיינים. הרדב״ז דורש מסירה מכוונת, ותשובה מאהבה מסביר את ההקלה לתלמידי חכמים. החתם סופר מעלה בדרך תנאי אפשרות של כתיבה לפני הדיינים. רבי יחיאל והמרדכי אינם משווים אותה בפירוש לאמירה.
-- Me'irat Einayim on Shulchan Arukh, Choshen Mishpat 67:38
-- Teshuvot HaRadbaz Volume 4 1241:2
-- Teshuva MeAhava Part I 72:7
-- Responsa Chatam Sofer, Choshen Mishpat 113:3
-- Chatam Sofer CM §113 · Vienna 5622, 45b, right, before the court formula
theorem reviewedAnswers :
    (run 2)[0]? = some .yes ∧
    (run 2)[1]? = some .yes ∧
    (run 3)[0]? = some .yes ∧
    (run 3)[1]? = some .yes := by decide

-- Further review. Checks use current answers. Inferences for study only.
-- Bedek HaBayit infers from R. Yechiel that the lender must address the judges themselves. Sirilio places the debt instruments in Rome and the lender before the judges. That reading helps explain the requirement. It does not tell us whether a letter reaching them counts as direct address for R. Yechiel.
-- בדק הבית מדייק מדברי ר׳ יחיאל שיש לפנות לדיינים עצמם. ר׳ שלמה סיריליאו מפרש שהשטרות ברומי והמלוה מוסר בפניהם. זה מסייע להבין את הדרישה, אך אין מכאן ראיה אם מכתב המגיע לידיהם נחשב פנייה ישירה לדעת ר׳ יחיאל.
-- Beit Yosef, Choshen Mishpat 67:22:1
-- Sirilio on Jerusalem Talmud Sheviit 10:2:4:1
-- Wilhermsdorf 1670–71 · CM 67:20, 58b, center right · transfer by scholars
-- Penei Moshe expressly reads the Rome passage as transfer by writing to distant judges. Mareh HaPanim links the same passage to Mordechai. The printed gloss says the lender may speak, and Korban Netanel applies Mordechai to speech before witnesses. Written transfer is explicit in Penei Moshe alone among these readings.
-- פני משה מפרש במפורש שבדין רומי מוסרים בכתב לדיינים רחוקים. מראה הפנים קושר את הסוגיה למרדכי. בהגהה בדפוס נאמר שהמלוה יכול לומר, וקרבן נתנאל מחיל את דברי המרדכי על אמירה בפני עדים. מבין הפירושים הללו רק פני משה מציין בפירוש מסירה בכתב.
-- Penei Moshe on Jerusalem Talmud Sheviit 10:2:4:1
-- Mareh HaPanim on Jerusalem Talmud Sheviit 10:2:4:1
-- Korban Netanel on Gittin 72:3
-- Wilhermsdorf 1670–71 · Rema on CM 67:20, 58b, right, with Mordechai in the margin
-- R. Yechiel’s reported formula requires saying “I transfer to you”. Ran distinguishes the operative prozbul document from the scholars’ concession. Tosafot require speech for the recitation in chalitza. Applying that stricter category to this declaration would require a further premise absent from R. Yechiel’s report.
-- בנוסח המובא בשם ר׳ יחיאל צריך לומר ״מוסרני לכם״. הר״ן מבחין בין שטר הפרוזבול הפועל את ההפקעה ובין ההקלה לתלמידי חכמים. בתוספות נדרשת אמירה בפה בחליצה. החלת דרישה זו על המסירה זקוקה להנחה נוספת שאינה מפורשת בדיווח על ר׳ יחיאל.
-- Beit Yosef, Choshen Mishpat 67:22:1
-- Teshuvot HaRan 77:4
-- Tosafot on Gittin 71a:5:2
-- Wilhermsdorf 1670–71 · CM 67:20, 58b, center right · transfer by scholars
-- Mordechai’s reported permission concerns distance. Even writing in front of the judges raises a second question. In a divorce case Chatam Sofer distinguishes seeing someone write from receiving a letter. That analogy concerns evidence of intent. It cannot establish whether a silent writing performs Mordechai’s declaration.
-- ההיתר המובא בשם המרדכי עוסק במרחק. גם כתיבה בפני הדיינים מעוררת שאלה נוספת. בעניין גט החתם סופר מבחין בין ראיית הכתיבה לקבלת מכתב. ההשוואה נוגעת לבירור הרצון ואינה מכריעה אם עצם הכתיבה בלי דיבור פועלת מסירה לדעת המרדכי.
-- Mareh HaPanim on Jerusalem Talmud Sheviit 10:2:4:1
-- Responsa Chatam Sofer, Even HaEzer 1:44:9
-- Wilhermsdorf 1670–71 · CM 67:20, 58b, center right · transfer by scholars
-- Wilhermsdorf 1670–71 · Rema on CM 67:20, 58b, right, with Mordechai in the margin
theorem furtherReview :
    (run 2)[0]? = some .yes ∧
    (run 2)[1]? = some .yes ∧
    (run 3)[0]? = some .yes ∧
    (run 3)[1]? = some .yes := by decide

-- Third review. Checks use current answers. Inferences for study only.
-- Maharam explains why a lost prozbul is plausible by pointing to easy access to ordinary judges. The printed Sema describes witnesses recording a transfer already made. Neither establishes that mailing a declaration to distant judges meets R. Yechiel’s requirement of addressing them directly.
-- מהר״ם מסביר את הנאמנות בטענת אבדן פרוזבול בקלות המסירה גם לדיינים רגילים. הסמ״ע בדפוס מתאר עדים המתעדים מסירה שכבר נעשתה. אין מכאן ראיה שמשלוח הצהרה לדיינים רחוקים מקיים את דרישת הפנייה הישירה לדעת ר׳ יחיאל.
-- Me'irat Einayim on Shulchan Arukh, Choshen Mishpat 67:40
-- Teshuvot Maharam, Lemberg Edition 198:1
-- Wilhermsdorf 1670–71 · Sema on CM 67:21, 58b, last line
-- The printed preference for judges’ signatures concerns the court’s document. Ketzot explains its force as a judicial act. Even with the judges present, a declaration signed only by the lender raises a different question. R. Yechiel’s reported formula does not say whether writing it silently suffices.
-- העדפת חתימת הדיינים בדפוס עוסקת בשטר בית הדין. הקצות מבאר את כוחו כמעשה בית דין. גם בפני הדיינים נותר לדון בכתב המלוה בלי חתימתם. בנוסח המובא בשם ר׳ יחיאל לא נתבאר אם די לכתבו בשתיקה.
-- Ketzot HaChoshen on Shulchan Arukh, Choshen Mishpat 67:6:1
-- Wilhermsdorf 1670–71 · CM 67:21, 59a, upper left
-- The printed procedure before witnesses includes a spoken request. Gra explains why one view needs three witnesses when the court is absent. Urim tentatively connects that number to the status of their written evidence. Neither attributes the power to transfer by letter alone to Mordechai.
-- בסדר המסירה בפני עדים שבדפוס נאמר שהמלוה מבקש מהם להעיד בפיו. הגר״א מסביר מדוע לדעה אחת צריך שלושה עדים בהיעדר בית הדין. האורים מציע לתלות מספר זה במעמד עדותם הכתובה. אין כאן ייחוס למרדכי של מסירה במכתב בלבד.
-- Beur HaGra on Shulchan Arukh, Choshen Mishpat 67:36
-- Urim VeTumim, Urim 67:41
-- Wilhermsdorf 1670–71 · CM 67:21, 58b, bottom of the main text
-- Sema reads the printed alternatives as records drawn up by judges or by witnesses. Maharam invokes the scholars’ easy procedure to explain credibility. Even if Mordechai dispenses with the judges’ presence, neither text addresses a scholar silently handing them his own writing.
-- הסמ״ע מפרש את שתי החלופות שבדפוס כתיעוד בידי הדיינים או בידי העדים. מהר״ם מסתמך על קלות המסירה לתלמידי חכמים לעניין נאמנות. גם אם המרדכי מוותר על נוכחות הדיינים, לא נתבאר מה דינו של חכם המגיש להם את כתבו בשתיקה.
-- Me'irat Einayim on Shulchan Arukh, Choshen Mishpat 67:40
-- Teshuvot Maharam, Lemberg Edition 198:1
-- Wilhermsdorf 1670–71 · Sema on CM 67:21, 58b, last line
-- Wilhermsdorf 1670–71 · CM 67:21, 59a, upper left
theorem thirdReview :
    (run 2)[0]? = some .yes ∧
    (run 3)[0]? = some .yes ∧
    (run 2)[1]? = some .yes ∧
    (run 3)[1]? = some .yes := by decide

-- Fourth review. Checks use current answers. Inferences for study only.
-- The printed Mordechai places R. Yechiel’s difficulty in a dispute about a lost prozbul. Distance casts doubt on the lender’s account. Rashi’s wording addresses the judges directly. Neither specifies whether an authenticated letter accomplishes that address.
-- במרדכי בדפוס קושיית ר׳ יחיאל באה בתוך דיון בטענת אבדן פרוזבול. המרחק מקשה על נאמנות המלוה. בנוסח רש״י פונים ישירות לדיינים. לא נתבאר אם מכתב מזוהה מקיים את הפנייה.
-- Chatam Sofer’s form identifies the handwriting and adds the judges’ certification, so the letter alone remains untested.
-- בנוסח החתם סופר מזהים את כתב היד ומוסיפים אישור דיינים, כך שאין בו מבחן למכתב לבדו.
-- Rashi on Gittin 37a:6:2
-- Responsa Chatam Sofer, Choshen Mishpat 113:4
-- Mordechai on Gittin · Amsterdam 5618, 148b, upper section, R. Yechiel · HebrewBooks 46559, p. 291
-- Mordechai on Gittin · Amsterdam 5618, 148b, lower section, distant court · HebrewBooks 46559, p. 291
-- R. Yechiel’s distance objection falls away in court. Rashba asks whether speaking suffices without writing. Yam shel Shelomoh describes speaking the formula before the judges as equivalent to a written prozbul.
-- בפני הדיינים אין מקום לקושיית המרחק של ר׳ יחיאל. הרשב״א שואל אם די בדיבור בלי כתיבה. בים של שלמה מתוארת אמירת הנוסח בפניהם כשוות ערך לפרוזבול כתוב.
-- Ran attributes legal force to the formal instrument. Equating the lender’s silent note with that instrument requires a separate premise.
-- הר״ן מייחס את הפעולה לשטר עצמו. זיהוי פתק שכתב המלוה בשתיקה עם השטר טעון ראיה נוספת.
-- Rashba on Gittin 37a:3
-- Yam shel Shelomoh on Gittin 4:42:2
-- Teshuvot HaRan 77:5
-- Mordechai on Gittin · Amsterdam 5618, 148b, upper section, R. Yechiel · HebrewBooks 46559, p. 291
-- Mordechai on Gittin · Amsterdam 5618, 148b, lower section, distant court · HebrewBooks 46559, p. 291
-- After citing Rome, Mordechai expressly allows naming distant judges. Peninei Halakhah describes the lender writing a transfer to a distant court with two witnesses signing. That supplies a documented route beyond the model’s bare declaration. Rashi’s direct address to the court supplies a further contrast with a letter naming distant judges.
-- לאחר שהביא את דין רומי המרדכי מתיר במפורש לנקוב בשמות דיינים רחוקים. בפניני הלכה המלוה כותב מסירה לבית דין רחוק ושני עדים חותמים. דרך זו מוסיפה תיעוד על ההצהרה שבשאלה. הפנייה הישירה לבית הדין ברש״י מחדדת את ההבדל ממכתב הנוקב בשמות דיינים רחוקים.
-- Removing the two signatures also removes the safeguard in that procedure. Chatam Sofer instead adds judicial certification.
-- בהשמטת שתי החתימות נשמט האישור שבאותו הליך. בנוסח החתם סופר נוסף אישור הדיינים.
-- Responsa Chatam Sofer, Choshen Mishpat 113:4
-- Peninei Halakhah, Shemitah and Yovel 6:6:5
-- Rashi on Gittin 37a:6:2
-- Mordechai on Gittin · Amsterdam 5618, 148b, lower section, formula following the Rome passage · HebrewBooks 46559, p. 291
-- Mordechai’s printed formula tells us whom the lender may name. Rosh cites the scholars’ reciprocal declarations to show that debt remission applied in Babylonia. He gives no test for a silent writing handed over in court.
-- הנוסח שבמרדכי מלמד בשמות מי רשאי המלוה לנקוב. הרא״ש מביא את מסירת החכמים זה לזה להוכיח ששמיטת כספים נהגה בבבל. אין בדבריו מבחן למסירת כתב בשתיקה בבית הדין.
-- Speech can stand in for the formal document. The converse claim that any writing can stand in for speech does not follow.
-- מכך שאמירה יכולה למלא את מקום השטר אין להסיק שכל כתב יכול למלא את מקום האמירה.
-- Rashba on Gittin 37a:3
-- Yam shel Shelomoh on Gittin 4:42:2
-- Teshuvot HaRosh 77:2:1
-- Mordechai on Gittin · Amsterdam 5618, 148b, lower section, formula following the Rome passage · HebrewBooks 46559, p. 291
theorem fourthReview :
    (run 2)[0]? = some .yes ∧
    (run 3)[0]? = some .yes ∧
    (run 2)[1]? = some .yes ∧
    (run 3)[1]? = some .yes := by decide

-- Fifth review. Checks use current answers. Inferences for study only.
-- R. Baruch Paz, Prozbul before a standing court (5782), §§2–4
-- הרב ברוך פז, נוסח פרוזבול תשפ״ב בבית דין קבוע, סעיפים ב–ד
-- ודינו כאילו המלוה אמר דברים אלו לפני בית הדין בעצמו, וזה מועיל לכל השיטות.
-- https://www.yeshiva.org.il/Psakim/File/13815
-- We apply R. Baruch Paz §4 to R. Yechiel’s requirement of direct address. The willing judges actually receive the scholar’s handwritten transfer in time. Paz counts that delivery as addressing them in person. We combine Meiri’s notification model and Rivash’s evidentiary reading of the signed record with the scholar’s exemption discussed by Paz. On this reading the transfer takes effect on receipt.
-- אנו מחילים את סברת הרב ברוך פז בסעיף ד על דרישת ר׳ יחיאל לפנייה ישירה. הדיינים המסכימים מקבלים בעוד מועד את נוסח המסירה בכתב ידו של תלמיד החכם. הרב פז מחשיב מסירה זו כאמירה בפניהם. אנו מצרפים את לשון ההודעה במאירי ואת דברי הריב״ש על השטר כראיה לפטור תלמיד החכם הנדון אצל הרב פז. בקריאה זו המסירה מועילה בהגיע הכתב.
-- Paz §2 describes R. Yechiel as requiring a face-to-face declaration. Paz §4 cites Chatam Sofer, but §113 takes the letter as a request and requires the court to draw up a prozbul. That stricter test gives no for the letter alone.
-- בסעיף ב הרב פז מתאר את דעת ר׳ יחיאל כמחייבת מסירה פנים אל פנים. בסעיף ד הוא מציין לחתם סופר, אך בתשובה קי״ג המכתב נחשב בקשה ובית הדין נדרש לכתוב פרוזבול. לפי מבחן מחמיר זה אין די במכתב לבדו.
-- Teshuvot HaRivash 382:4
-- Meiri on Gittin 33a:1
-- Pitchei Teshuva on Shulchan Arukh, Even HaEzer 120:18
-- Responsa Chatam Sofer, Choshen Mishpat 113:2
-- Rivash §382 to Ran · Constantinople 1546–47, lower right, declaration · HebrewBooks 25011, p. 389
-- Chatam Sofer CM §113 · Vienna 5622, 45b, top right, receipt
-- The scholar writes the declaration in front of the judges. R. Yechiel’s location requirement is met. Meiri grounds the scholars’ concession in their understanding. On Rivash’s distinction between act and evidence, we apply R. Baruch Paz §4 and count the deliberate written statement as the act.
-- תלמיד החכם כותב את נוסח המסירה לעיני הדיינים ומקיים את דרישת המקום של ר׳ יחיאל. המאירי תולה את ההקלה לתלמידי חכמים בהבנתם. לפי הבחנת הריב״ש בין המעשה לראיה אנו מיישמים את דברי הרב ברוך פז בסעיף ד ומחשיבים את הכתיבה המכוונת כמעשה המסירה.
-- Rivash says “said”. Chatam Sofer entertains a speech requirement. Beit Shmuel records disagreement over written instructions for divorce, where Paz identifies an additional requirement of specific intent.
-- הריב״ש אומר ״שאמר״. החתם סופר מעלה אפשרות שצריך דיבור. בית שמואל מביא מחלוקת על הוראות בכתב לגט, שם מדגיש הרב פז את הדרישה הנוספת של כתיבה לשמה.
-- Teshuvot HaRivash 382:4
-- Meiri on Gittin 37a:4
-- Beit Shmuel 120:8
-- Rivash §382 to Ran · Constantinople 1546–47, lower right, declaration · HebrewBooks 25011, p. 389
-- Chatam Sofer CM §113 · Vienna 5622, 45b, top right, possibility of required speech
-- Penei Yehoshua uses the very Rome passage invoked by Mordechai to say that a lender in Rome can write the formula to judges in Jerusalem. Rivash distinguishes the declaration from its later proof. With actual delivery, R. Baruch Paz §4 supplies the further premise that the scholar’s own writing counts as declaration.
-- הפני יהושע לומד מאותו מאמר בירושלמי שהביא המרדכי כי מלוה ברומי יכול לכתוב את נוסח המסירה לדיינים שבירושלים. הריב״ש מבחין בין ההצהרה לראיה עליה. כשהכתב מגיע בפועל, דברי הרב ברוך פז בסעיף ד מספקים את ההנחה הנוספת שכתב ידו של תלמיד החכם נחשב כהצהרה.
-- Bach explains a spoken transfer before witnesses. Penei Yehoshua could mean a formal document. Chatam Sofer requires the judges to draw one up. Only the additional equivalence of writing and speech supports the lender’s letter alone.
-- הב״ח מסביר מסירה בעל פה בפני עדים. ייתכן שהפני יהושע מתאר שטר ערוך כדין. החתם סופר דורש מהדיינים לערוך שטר כזה. רק בתוספת ההנחה שכתיבה כאמירה יש יסוד למכתב המלוה לבדו.
-- Teshuvot HaRivash 382:4
-- Meiri on Gittin 33a:1
-- Penei Yehoshua on Gittin 36b:4
-- Bach, Choshen Mishpat 67:22:1
-- Responsa Chatam Sofer, Choshen Mishpat 113:2
-- Rivash §382 to Ran · Constantinople 1546–47, lower right, purpose of signatures · HebrewBooks 25011, p. 389
-- Chatam Sofer CM §113 · Vienna 5622, 45b, top right, receipt
-- Penei Yehoshua’s reading of the Rome passage allows writing even from afar. Here the judges see the scholar write. Combining Meiri on the scholar’s understanding, Rivash on the function of signatures and R. Baruch Paz §4 on written address, we count this as a declaration under Mordechai’s reading.
-- לפי קריאת הפני יהושע במאמר על רומי אפשר לכתוב אפילו מרחוק. כאן הדיינים רואים את תלמיד החכם כותב. בצירוף דברי המאירי על הבנת החכם, הריב״ש על תפקיד החתימות והרב ברוך פז בסעיף ד על פנייה בכתב, אנו מחשיבים זאת כהצהרה לפי קריאת המרדכי.
-- The divorce analogy in Pitchei Teshuva concerns exceptional hardship. Paz’s broader argument rests on the absence of a special writing requirement here. If speech itself is indispensable, presence cannot replace it.
-- ההשוואה לגט בפתחי תשובה עוסקת בעיגון קשה. ההרחבה של הרב פז נשענת על כך שכאן אין דין כתיבה לשמה. אם הדיבור עצמו מעכב, נוכחות אינה תחליף לו.
-- Teshuvot HaRivash 382:4
-- Meiri on Gittin 37a:4
-- Penei Yehoshua on Gittin 36b:4
-- Beit Shmuel 120:8
-- Pitchei Teshuva on Shulchan Arukh, Even HaEzer 120:18
-- Rivash §382 to Ran · Constantinople 1546–47, lower right, purpose of signatures · HebrewBooks 25011, p. 389
-- Chatam Sofer CM §113 · Vienna 5622, 45b, top right, possibility of required speech
theorem fifthReview :
    (run 2)[0]? = some .yes ∧
    (run 3)[0]? = some .yes ∧
    (run 2)[1]? = some .yes ∧
    (run 3)[1]? = some .yes := by decide

theorem checked : certificate 2 run
    [[.no, .yes],
     [.yes, .yes],
     [.yes, .yes],
     [.yes, .yes]]
    true [0, 0, 0, 0] = true := by decide

end Machloket.cm_67_20

namespace Machloket.cm_67_20

/- A scholar's own written declaration reaches willing judges in time.
   Paz §4 treats its delivery as addressing them in person. Compare the
   stricter hypothesis that R. Yechiel requires physical presence even
   when the court receives the letter. This is a sensitivity test only. -/
def physicalPresence (present written : Bool) : Answer :=
  if present then position0 present written else .no

theorem remoteWritingOnly (present written : Bool) :
    (position0 present written ≠ physicalPresence present written ↔
        present = false ∧ written = true) ∧
    (position0 present written ≠ position1 present written ↔
        present = false ∧ written = false) := by
  cases present <;> cases written <;> decide

end Machloket.cm_67_20
