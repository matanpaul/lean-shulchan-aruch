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

namespace Machloket.cm_334_4

-- Must the parent pay the full teaching rate without an idle-worker assessment for the sick pupil’s absence? / האם על ההורה לשלם שכר לימוד מלא ללא שומת פועל בטל על היעדרות התלמיד החולה?
-- Teaching has begun. The parent knew the risk and could have warned the teacher. Shared knowledge follows CM 334:4. For Chatam Sofer the fee buys a place in the group lesson, with no time or effort saved if it continues. “No” can mean assessment or loss of pay. / הלימוד כבר התחיל. ההורה ידע על הסיכון ויכול היה להודיע למלמד. בידיעה משותפת הולכים לפי חו״מ של״ד ד. בקריאתנו בחתם סופר השכר הוא בעד מקום בשיעור הקבוצתי. בהמשך השיעור לא נחסך זמן או טורח. ״לא״ עשוי לציין שומה או הפסד שכר.
-- f0 = This teacher demonstrably prefers leisure to teaching / ידוע שמלמד זה מעדיף בטלה על הוראה
-- f1 = The teacher also knew the risk when hired / גם המלמד ידע על הסיכון בשעת השכירות
-- f2 = The same group lesson continued at full effort instead of the teacher resting / אותו שיעור קבוצתי נמשך במלוא המאמץ במקום שהמלמד ישב בטל

-- Rashba via Taz / רשב״א בט״ז (reported) · Turei Zahav on Shulchan Arukh, Choshen Mishpat 334:4
-- ואם לאו נותן לו שכרו כפועל בטל
def position0 (f0 f1 f2 : Bool) : Answer :=
  (if f0 then (if f1 then .no else (if f2 then .yes else .no)) else (if f1 then .no else .yes))

-- Chatam Sofer · CM 176 / חתם סופר · חו״מ קעו (direct) · Responsa Chatam Sofer, Choshen Mishpat 176:4
-- דנותן לו שכרו משלם דיותר נח
def position1 (f0 f1 f2 : Bool) : Answer :=
  (if f0 then (if f1 then .no else (if f2 then .yes else .no)) else (if f1 then .no else .yes))

-- Rema · CM 335:1 / רמ״א · של״ה א (direct) · Shulchan Arukh, Choshen Mishpat 335:1
-- שנוח לו בבטול אינו נותן לו אלא כשאר פועל בטל
def position2 (f0 f1 f2 : Bool) : Answer :=
  (if f0 then (if f1 then .no else (if f2 then .yes else .no)) else (if f1 then .no else .yes))

-- Arukh HaShulchan / ערוך השולחן (direct) · Arukh HaShulchan, Choshen Mishpat 335:5
-- אמנם גם בזה כשיש לו עוד תלמידים הרי אינו הולך בטל
def position3 (f0 f1 f2 : Bool) : Answer :=
  (if f0 then (if f1 then .no else (if f2 then .yes else .no)) else (if f1 then .no else .yes))

-- Riva via Maharam / ריב״א במהר״ם (reported) · Teshuvot Maharam, Lemberg Edition 470:1
-- שהיה יכול אביו להודיע למלמד שכן דרכו יתן לו כפועל בטל
def position4 (_f0 _f1 _f2 : Bool) : Answer :=
  .no

-- R. Yoel via Rosh / רבנו יואל ברא״ש (reported) · Rosh on Bava Metzia 6:3:1
-- ויהיב ליה שכרו משלם ולא כפועל בטל
def position5 (f0 f1 f2 : Bool) : Answer :=
  (if f0 then (if f1 then .no else (if f2 then .yes else .no)) else (if f1 then .no else .yes))

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1) (mask.testBit 2),
   position1 (mask.testBit 0) (mask.testBit 1) (mask.testBit 2),
   position2 (mask.testBit 0) (mask.testBit 1) (mask.testBit 2),
   position3 (mask.testBit 0) (mask.testBit 1) (mask.testBit 2),
   position4 (mask.testBit 0) (mask.testBit 1) (mask.testBit 2),
   position5 (mask.testBit 0) (mask.testBit 1) (mask.testBit 2)]

-- First review. Checks use current answers. Inferences for study only.
-- We apply Rema’s separate group rationale when the lesson takes exactly the same effort. Beit Yosef says one lesson reaches all. Shakh measures the saving from actual rest. Here there is no such saving, even if the teacher would have preferred it. This reading limits Rema’s later preference clause to an actual break. He does not explicitly combine the two facts.
-- החלנו את טעם הרמ״א ללימוד בחבורה כשהמאמץ לא השתנה. בבית יוסף דיבור אחד מועיל לכולם, ובש״ך השומה היא על מנוחה בפועל. כאן לא נחסך עמל גם אם המלמד היה מעדיף לנוח. בקריאה זו סייג ההעדפה חל כשיש בטלה בפועל. הרמ״א לא צירף את שני הפרטים במפורש.
-- Beit Yosef, Choshen Mishpat 334:5:1
-- Siftei Kohen on Shulchan Arukh, Choshen Mishpat 333:8:1
-- Me'irat Einayim on Shulchan Arukh, Choshen Mishpat 335:5
-- Jerusalem 5720 · CM III, Rema 335:1, 27b, center left · PDF 434
-- Riva’s warning clause already calls for an idle-worker assessment. The preference for rest affects the valuation described by Shakh. We infer no exemption from that assessment when the teacher actually rests. Maharsham explains why the parent bears the loss, a separate question.
-- בתנאי האזהרה של ריב״א כבר נדרשת שומת פועל בטל. ההעדפה לנוח משפיעה על השומה שבש״ך. כשהמלמד אכן נח אין להסיק פטור מן השומה. המהרש״ם מבאר שאלה אחרת, מדוע ההפסד על ההורה.
-- Siftei Kohen on Shulchan Arukh, Choshen Mishpat 333:8:1
-- Teshuvot Maharsham Volume III 374:5
-- Maharam · Berlin 1891, I §521, p. 70, middle · Riva
-- Maharsham focuses on the parent’s knowledge. That cannot decide how Chatam Sofer treats contrary evidence about preference or whether R. Yoel regards harm from idleness as independent of personal taste. The wage measure stays open for each.
-- המהרש״ם מתמקד בידיעת האב. אין בכך הכרעה כיצד החתם סופר מתייחס לראיה על העדפה הפוכה, או אם לדעת רבנו יואל הנזק מן הבטלה אינו תלוי ברצון המלמד. שיעור השכר נשאר פתוח לשניהם.
-- Siftei Kohen on Shulchan Arukh, Choshen Mishpat 333:8:1
-- Teshuvot Maharsham Volume III 374:5
-- Jerusalem 5720 · CM III, Rema 335:1, 27b, center left · PDF 434
-- The Warsaw question stipulates payment even for withdrawal. Its answer also gives an independent group argument. This is a parallel to the Rashba passage in Taz, with a different contract. We cannot transfer that argument to Taz’s report for either preference.
-- בשאלה שבדפוס ורשה התנו על תשלום אף בחזרה. בתשובה יש גם נימוק עצמאי מצד הלימוד בחבורה. זו מקבילה לדברי הרשב״א שבט״ז בתנאי חוזה שונים. אין לייחס את הנימוק לדיווח הט״ז באף אחת משתי ההעדפות.
-- Teshuvot haRashba Meyuchas LehaRamban 1:2
-- Beit Yosef, Choshen Mishpat 334:5:1
-- Responsa attributed to Ramban §1 · Warsaw 1883, 2a, upper right
-- A continuing class removes the rest that Riva would value. It also changes the premise of R. Yoel’s argument from weakness and Chatam Sofer’s analogy to a missed mitzvah. Sema warns that pupils may require different effort. Even holding effort fixed, the separate group argument cannot be attributed to any of these three for either preference.
-- בשיעור נמשך אין מנוחה לשום לפי ריב״א. משתנה גם הבסיס לטעם החולשה של רבנו יואל ולמשל המצווה שהוחמצה אצל החתם סופר. הסמ״ע מעיר שטורח התלמידים עשוי להיות שונה. גם במאמץ זהה אין לייחס את טעם החבורה הנפרד לשלושתם, תהא ההעדפה אשר תהא.
-- Beit Yosef, Choshen Mishpat 334:5:1
-- Teshuvot haRashba Meyuchas LehaRamban 1:2
-- Me'irat Einayim on Shulchan Arukh, Choshen Mishpat 335:5
-- Jerusalem 5720 · CM III, Rema 335:1, 27b, center left · PDF 434
-- Responsa attributed to Ramban §1 · Warsaw 1883, 2a, upper right
-- Maharam · Berlin 1891, I §521, p. 70, middle · Riva
theorem reviewedAnswers :
    (run 5)[2]? = some .yes ∧
    (run 1)[4]? = some .no ∧
    (run 1)[1]? = some .no ∧
    (run 1)[5]? = some .no ∧
    (run 4)[0]? = some .yes ∧
    (run 5)[0]? = some .yes ∧
    (run 4)[1]? = some .yes ∧
    (run 5)[1]? = some .yes ∧
    (run 4)[4]? = some .no ∧
    (run 5)[4]? = some .no ∧
    (run 4)[5]? = some .yes ∧
    (run 5)[5]? = some .yes := by decide

-- Further review. Checks use current answers. Inferences for study only.
-- Rashba I §1042 distinguishes a departing pupil from an idle teacher. The teacher is still teaching. With the same effort and no replacement fee to offset, we infer no idle-worker deduction in either setting. Even a teacher who prefers rest got none. This combines §1042 with the individual test in §§643 and 1157. The printed Taz cites 1190. In Vienna the matching teacher passage is at 1157, while 1190 concerns another subject. The Tur’s rule on recurring illness explains why the parent bears the loss here.
-- הרשב״א א אלף מב דן בתלמיד שעזב ומדגיש שהמלמד עדיין מלמד. כשאין חיסכון בעבודה ואין שכר מתלמיד חלופי לקיזוז, הסקנו שאין ניכוי כפועל בטל בשני המצבים. אף מי שמעדיף מנוחה לא נח. זו הרכבה עם המבחן האישי בתרמג ובאלף קנז. בדפוס הט״ז הציון אלף קצ. בדפוס וינה הדיון במלמד באלף קנז ואילו אלף קצ עוסק בנושא אחר. עצם החיוב במחלה נלקח בנפרד מן הטור.
-- Tur, Choshen Mishpat 334:5
-- Rashba I · Vienna 1812, §1042, lower right · PT98
-- Rashba I · Vienna 1812, §1157, left · PT120
-- Rashba I · Vienna 1812, §643, lower right · PT31
-- Jerusalem 5720 · CM III, Taz 334:4, 27a, left margin · PDF 433
-- Rashba I · Vienna 1812, §1190, left, between §§1189 and 1191 · PT134
-- The Tur names R. Yoel on recurring illness and continues with full pay because idleness causes forgetting. Prisha expressly excepts a known preference for idleness. Reading the Rosh’s report through that gloss, we infer a reduced rate when the teacher actually rests. Maharam’s Lemberg text credits the weakness analogy to R. Shmuel and separately cites R. Yoel on risk. The qualification belongs to Prisha.
-- הטור מביא את ר׳ יואל בדין חולי רגיל וממשיך בתשלום מלא משום שכחה. הפרישה מחריג במפורש מי שידוע שנוח לו יותר בבטלה. לפי פירוש זה בדברי הרא״ש הסקנו ניכוי כשהמלמד נח בפועל. במהדורת לבוב המהר״ם מביא את דימוי החולשה בשם ר׳ שמואל ואת חלוקת הסיכון בשם ר׳ יואל בנפרד. הסייג הוא של הפרישה.
-- Tur, Choshen Mishpat 334:5
-- Tur, Choshen Mishpat 334:6
-- Prisha, Choshen Mishpat 334:6:1
-- Teshuvot Maharam, Lemberg Edition 157:3
-- Rashba I · Vienna 1812, §643, lower right · PT31
-- Maharam in Cremona cites R. Yoel on who bears a recurring illness. Drisha’s teacher may choose other pupils to further his own study. Here the same class continues by contract. Neither source decides whether that alone earns the missing pupil’s full fee, with or without a preference for rest. Rashba’s express argument in §1042 is a parallel.
-- המהר״ם בקרימונה מביא את ר׳ יואל בשאלת ההפסד בחולי רגיל. בדרישה המלמד יכול לבחור תלמידים אחרים לצורך לימודו. כאן אותו שיעור נמשך מכוח ההסכם. אין הכרעה אם די בכך לקבל את מלוא שכר התלמיד החסר בין שמעדיף בטלה ובין שלא. הנימוק המפורש באלף מב הוא של הרשב״א.
-- Drisha, Choshen Mishpat 334:6:1
-- Teshuvot Maharam, Lemberg Edition 157:3
-- Teshuvot Maharam, Cremona Edition 2:1
-- Rashba I · Vienna 1812, §1042, lower right · PT98
-- Riva’s printed case ties the lost day to the father’s failure to warn. It measures an actual interruption. Maharam’s separate discussion of predictable illness helps assign the loss but supplies no rate for uninterrupted teaching. Whether rest would have been welcome or unwelcome, Riva does not say if the pupil’s absence alone counts as a lost day.
-- בדפוס דברי ריב״א ביטול אותו יום נובע מהעדר הודעה מצד האב. הדיון הנפרד של המהר״ם בחולי צפוי מסייע בחלוקת ההפסד אך אינו קובע שכר להוראה רצופה. בין שנוח למלמד לנוח ובין שלא, אין בדברי ריב״א הכרעה אם די בהיעדר התלמיד כדי להחשיב את היום כבטל.
-- Teshuvot Maharam, Cremona Edition 2:1
-- Tur, Choshen Mishpat 334:5
-- Maharam · Berlin 1891, I §521, p. 70, middle · Riva
-- Chatam Sofer §161 distinguishes ordinary guarding from keeping a pupil attentive. This explains the value of hiring this teacher. It does not tell us how to price leisure he actually prefers in §176. Prisha supplies an explicit exception in a different commentary. Applying it here would require another premise.
-- בחתם סופר קסא מובחן שומר רגיל ממי שדואג לקשב התלמיד. בכך מתבאר ערכה של שכירת מלמד זה. עדיין אין שיעור לניכוי על בטלה הרצויה לו בסימן קעו. החריג המפורש בפרישה טעון הנחה נוספת כדי להחילו כאן.
-- Responsa Chatam Sofer, Choshen Mishpat 161:7
-- Prisha, Choshen Mishpat 334:6:1
-- Vienna 5622 · Chatam Sofer CM §161, 61b, right
-- Under §161 supervision can be specific to one child. Teaching the others at full effort therefore need not preserve the entire service purchased for the absent child. Unlike Rashba §1042, §161 addresses a ban on teaching. Neither preference setting determines whether Chatam Sofer would deduct anything from this family’s fee.
-- בסימן קסא השימור עשוי להיות אישי לכל ילד. לכן גם הוראה לאחרים במלוא המאמץ עשויה להחסיר מן השירות שנשכר לתלמיד הנעדר. בסימן קסא מדובר בגזירה על הלימוד ואילו הרשב״א באלף מב דן בתלמיד שעזב. בשתי אפשרויות ההעדפה לא הוכרע אם החתם סופר ינכה משכר המשפחה הזאת.
-- Responsa Chatam Sofer, Choshen Mishpat 161:7
-- Drisha, Choshen Mishpat 334:6:1
-- Vienna 5622 · Chatam Sofer CM §161, 61b, right
-- Rashba I · Vienna 1812, §1042, lower right · PT98
theorem furtherReview :
    (run 4)[0]? = some .yes ∧
    (run 5)[0]? = some .yes ∧
    (run 1)[5]? = some .no ∧
    (run 4)[5]? = some .yes ∧
    (run 5)[5]? = some .yes ∧
    (run 4)[4]? = some .no ∧
    (run 5)[4]? = some .no ∧
    (run 1)[1]? = some .no ∧
    (run 4)[1]? = some .yes ∧
    (run 5)[1]? = some .yes := by decide

-- Third review. Checks use current answers. Inferences for study only.
-- Chatam Sofer §176 first tests deception even without financial loss, then deals with payment. In §164 he calls income forgone during working hours a demonstrable loss, while sacrificing private study time does not itself command a fee. Proof that this teacher enjoys rest says nothing about alternative income. Neither passage tells us whether that preference defeats the full-rate analogy in §176.
-- החתם סופר בקעו בוחן תחילה אונאת דברים גם בלא הפסד ממון ורק אחר כך דן בתשלום. בקסד הפסד פרנסה בשעות העבודה הוא שכר בטלה דמוכח, ואילו הפסד לימודו הפרטי כשלעצמו אינו מזכה בשכר. העדפת מנוחה אינה מלמדת על פרנסה חלופית. לא הוכרע אם היא דוחה את הדימוי לשכר מלא בקעו.
-- Responsa Chatam Sofer, Choshen Mishpat 176:3
-- Responsa Chatam Sofer, Choshen Mishpat 164:3
-- Vienna 5622 · Chatam Sofer CM §176, 66a, right column
-- Chatam Sofer CM §164 · Vienna 5622, 62b, upper right
-- The class still occupies the entire teaching hour. In §§164 and 166 a community supports a scholar for being available to all. That model would preserve compensation with one fewer pupil. Section 166 expressly distinguishes communal office from ordinary hiring, however. It leaves a single family’s share of this private lesson undetermined.
-- השיעור עודנו תופס את כל שעת ההוראה. בקסד ובקסו הציבור מפרנס חכם כדי שיהיה פנוי לכל. לפי טעם זה חסרון תלמיד אחד לא יפחית משכרו. אולם בקסו החתם סופר מבחין בין משרת ציבור לשכירות פועל. חלקה של משפחה אחת בשיעור פרטי נשאר בספק.
-- Responsa Chatam Sofer, Choshen Mishpat 164:3
-- Responsa Chatam Sofer, Choshen Mishpat 164:4
-- Responsa Chatam Sofer, Choshen Mishpat 166:2
-- Chatam Sofer CM §164 · Vienna 5622, 62b, upper right
-- The teacher wanted rest but received none. In §96 the travelers cannot add a claim for lost time where no business was interrupted. That concerns an extra claim. Here the question is a deduction from agreed pay. Section 164 can explain why the hour retains value, without deciding whether the absent pupil’s family must pay for it in full.
-- המלמד רצה לנוח אך לא נח. בסימן צו הנוסעים אינם זכאים לתוספת שכר בטלה כשלא הפסידו עסק אחר. כאן מדובר בניכוי משכר מוסכם. סימן קסד עשוי להסביר מדוע לשעה נותר ערך אך אינו מכריע אם משפחת הנעדר חייבת בכל השכר.
-- Responsa Chatam Sofer, Choshen Mishpat 96:13
-- Responsa Chatam Sofer, Choshen Mishpat 164:3
-- Chatam Sofer CM §164 · Vienna 5622, 62b, upper right
-- The end of the Berlin answer tests the availability of other employment when the parent withdraws. The Prague responsum distinguishes a timed engagement from an undertaking to finish a book. An existing class is neither a new job nor proof that the service to this child was completed. Riva’s measure for a cancelled day cannot simply settle an uninterrupted hour.
-- סוף התשובה בדפוס ברלין בוחן אפשרות להשתכר במקום אחר כשהאב חוזר בו. בתשובה מדפוס פראג מבחינים בין שכירות לזמן לקבלה לסיים ספר. כיתה קיימת אינה עבודה חדשה ואינה מוכיחה שהשירות לילד זה הושלם. מדין ריב״א ליום שבוטל אין הכרעה בשעה שנלמדה במלואה.
-- Teshuvot Maharam, Prague Edition 477:1
-- Teshuvot HaRivash 476:2
-- Maharam · Berlin 1891, I §521, p. 70, middle · Riva
-- Sema measures what the worker would surrender to rest. Here the teacher wanted a break but saved no effort. Riva’s assessment could therefore produce the full amount. Yet the Cremona answer treats the child as holding a claim to instruction even after a parental waiver. The text does not say whether to assess the particular service lost or the teacher’s total exertion. An assessment yielding full pay would still be an assessment.
-- הסמ״ע שם כמה היה הפועל מוותר כדי לנוח. כאן המלמד רצה לנוח אך לא חסך מאמץ. שומת ריב״א עשויה אפוא להגיע למלוא הסכום. אולם בתשובה שבדפוס קרימונה הזכות ללימוד היא גם של הקטן אפילו לאחר מחילת האב. לא נתברר אם שמים את השירות האישי שחסר או את כלל הטורח. גם שומה המגיעה לשכר מלא עדיין שומה היא.
-- Teshuvot Maharam, Cremona Edition 125:2
-- Teshuvot Maharam, Prague Edition 477:1
-- Me'irat Einayim on Shulchan Arukh, Choshen Mishpat 333:7
-- Maharam · Berlin 1891, I §521, p. 70, middle · Riva
-- Rosh 6:2, like Sema §13, offsets wages earned in a replacement job. Here the other pupils were already paying and no fee replaces the absent pupil’s. Under R. Yoel’s reported rule in 6:3 the unfamiliar teacher would receive full pay even if idle. Following Tashbetz I §64’s explicit argument from nine pupils versus ten, we infer the same when all the work continues. The group extension is Tashbetz’s argument.
-- הרא״ש ו ב, כמו הסמ״ע בס״ק יג, מקזז שכר שנמצא בעבודה חלופית. כאן שאר התלמידים כבר שילמו ואין שכר חדש במקום שכר הנעדר. לפי דברי ר׳ יואל ברא״ש ו ג המלמד שלא הכיר בחולי מקבל שכר מלא אפילו כשבטל. בעקבות הקל וחומר בתשב״ץ א סד מתשעה תלמידים ועשרה הסקנו כך גם כשכל העבודה נמשכת. טיעון הקבוצה הוא של התשב״ץ.
-- Rosh on Bava Metzia 6:2:1
-- Sefer Mitzvot Gadol, Positive Commandments 89
-- Me'irat Einayim on Shulchan Arukh, Choshen Mishpat 333:13
-- Rosh · Bava Metzia 6:2, Nehardea edition, p. 55, right · PDF 308
-- Rosh · Bava Metzia 6:3, Nehardea edition, p. 55, lower left · PDF 308
-- Tashbetz I §64 · Lemberg 5651, right column, before the teacher’s illness · HebrewBooks 1381, PDF 54
-- Prisha’s exception to the reported full rate raises the question of a teacher who prefers rest. We limit that exception to an actual break. The class still takes the same effort, and Rosh 6:2 supplies no replacement wage to deduct. On Tashbetz’s equal-effort rationale the amount stays full even here. This extends the reported rule under those assumptions. The Rosh does not discuss this preference in a continuing class.
-- חריג הפרישה לשכר המלא מעורר את שאלת המלמד המעדיף בטלה. הגבלנו את החריג למנוחה בפועל. הטורח בשיעור נותר בעינו ואין שכר חלופי לקיזוז לפי הרא״ש ו ב. על פי נימוק הטורח השווה שבתשב״ץ הסקנו תשלום מלא גם כאן. זו הרחבה מותנית של הדין המובא ברא״ש. הרא״ש אינו דן בהעדפה זו בשיעור שנמשך.
-- Rosh on Bava Metzia 6:2:1
-- Teshuvot HaRivash 476:2
-- Sefer Mitzvot Gadol, Positive Commandments 89
-- Me'irat Einayim on Shulchan Arukh, Choshen Mishpat 333:7
-- Me'irat Einayim on Shulchan Arukh, Choshen Mishpat 333:13
-- Rosh · Bava Metzia 6:2, Nehardea edition, p. 55, right · PDF 308
-- Rosh · Bava Metzia 6:3, Nehardea edition, p. 55, lower left · PDF 308
-- Tashbetz I §64 · Lemberg 5651, right column, before the teacher’s illness · HebrewBooks 1381, PDF 54
theorem thirdReview :
    (run 1)[1]? = some .no ∧
    (run 4)[1]? = some .yes ∧
    (run 5)[1]? = some .yes ∧
    (run 4)[4]? = some .no ∧
    (run 5)[4]? = some .no ∧
    (run 4)[5]? = some .yes ∧
    (run 5)[5]? = some .yes := by decide

-- Fourth review. Checks use current answers. Inferences for study only.
-- Chatam Sofer §176 expressly takes the teacher’s preference from the end of CM 334. In print Rema points forward and Sema §13 identifies the next gloss as the details of this very rule. Reading the cited premise with CM 335:1, we infer an assessment when the teacher demonstrably prefers rest and actually rests. Chatam Sofer himself discusses an eager mohel.
-- החתם סופר בקעו מפנה במפורש לסוף שלד בטעם העדפת המלמד. בדפוס הרמ״א מפנה להמשך והסמ״ע בס״ק יג מציין שפרטי דין זה בהגהה הבאה. מקריאת הנימוק עם של״ה א הסקנו שומה כשהמלמד מעדיף בטלה בבירור ואף נח בפועל. החתם סופר עצמו דן במוהל הלהוט למול.
-- Section 91 distinguishes an agreed fee from valuation. A fixed fee by itself does not settle a cancelled hour. If §176 uses only a general presumption, the earlier open answer stands.
-- בסימן צא מובחן שכר מוסכם משומה. קציבת השכר לבדה אינה מכריעה בשעה שבוטלה. אם בקעו מדובר רק בחזקה כללית, השאלה נשארת פתוחה כבעיון הקודם.
-- Responsa Chatam Sofer, Choshen Mishpat 91:11
-- B'Mareh HaBazak Volume IV 138:21
-- Me'irat Einayim on Shulchan Arukh, Choshen Mishpat 334:13
-- Shulchan Arukh, Choshen Mishpat 334:4
-- Jerusalem 5720 · CM III, Rema 334:4, 27a, center · PDF 433
-- Sema 334:13 · Jerusalem 5720, CM III, 27a, below the main text · PDF 433
-- Assume the parent bought a share of the same lesson and the teacher has the usual preference. Sema 334:13 sends this very case to Rema 335:1, which expressly includes teaching other pupils. Taking the rule cited in Chatam Sofer §176 with that detail, we infer full pay. The group extension is our reading through Rema.
-- מניחים שההורה שכר חלק באותו שיעור ושלמלמד ההעדפה הרגילה. הסמ״ע שלד יג מפנה את פרטי הדין לרמ״א של״ה א הכולל במפורש הוראת תלמידים אחרים. בקריאת הדין המצוטט בחתם סופר קעו עם פרט זה הסקנו שכר מלא. ההרחבה לכיתה היא קריאתנו על פי הרמ״א.
-- Section 108 distinguishes the promise to each scholar from a shared sum. A contract for personal supervision, as discussed in §161, would require a separate inquiry.
-- בסימן קח מובחנת ההבטחה לכל לומד מסכום משותף. הסכם לשימור אישי מן הסוג הנידון בקסא טעון בירור נפרד.
-- Responsa Chatam Sofer, Choshen Mishpat 108:2
-- Responsa Chatam Sofer, Choshen Mishpat 108:4
-- Me'irat Einayim on Shulchan Arukh, Choshen Mishpat 336:2
-- Me'irat Einayim on Shulchan Arukh, Choshen Mishpat 334:13
-- Shulchan Arukh, Choshen Mishpat 334:4
-- Chatam Sofer CM · Vienna 5622, §108, 43a, lower left
-- Jerusalem 5720 · CM III, Rema 334:4, 27a, center · PDF 433
-- Sema 334:13 · Jerusalem 5720, CM III, 27a, below the main text · PDF 433
-- A preferred break never occurred. The group rule points to full pay, but the reason Chatam Sofer quotes from CM 334 assumes teaching is preferred. Sections 108 and 135 distinguish the terms of hiring and protect compensation for services delivered. Neither decides whether the individual preference or the uninterrupted class controls.
-- המנוחה הרצויה לא התקיימה. מדין הקבוצה עולה שכר מלא, אך הנימוק שהחתם סופר מצטט משלד מניח שהמלמד מעדיף ללמד. בסימנים קח וקלה נבחנת לשון השכירות ונשמר השכר על שירות שניתן. לא הוכרע מה גובר, ההעדפה האישית או רציפות השיעור.
-- Treating the exception as limited to actual rest would answer yes. Applying that reconciliation to Chatam Sofer requires a further inference beyond his citation.
-- אם החריג מוגבל למנוחה בפועל התשובה חיובית. ייחוס יישוב זה לחתם סופר מצריך הסקה נוספת מעבר להפניה שבדבריו.
-- Responsa Chatam Sofer, Choshen Mishpat 108:4
-- Responsa Chatam Sofer, Choshen Mishpat 135:3
-- Responsa Chatam Sofer, Choshen Mishpat 135:6
-- Me'irat Einayim on Shulchan Arukh, Choshen Mishpat 336:2
-- Me'irat Einayim on Shulchan Arukh, Choshen Mishpat 334:13
-- Shulchan Arukh, Choshen Mishpat 334:4
-- Chatam Sofer CM · Vienna 5622, §108, 43a, lower left
-- Chatam Sofer CM · Vienna 5622, §135, 53a, right
-- Sema 334:13 · Jerusalem 5720, CM III, 27a, below the main text · PDF 433
-- Both Lemberg §470 and Berlin §521 make the pupil the subject of “is prevented” and then address the father’s opportunity to warn. We read the assessment as attached to the lost instruction for this child. Rashi distinguishes assessment from automatic full pay. Shakh also applies assessment after commencement even without a lost alternative job. We therefore infer no entitlement to skip assessment.
-- בדפוס לבוב תע ובברלין תקכא הנושא של ״יתבטל״ הוא התינוק ואחר כך נזכרת יכולת האב להודיע. אנו מייחסים את השומה להפסד ההוראה לילד זה. רש״י מבחין בין שומה לשכר מלא מאליו. גם הש״ך מחיל שומה לאחר התחלה אף כשלא הפסיד עבודה חלופית. לכן הסקנו שאין זכות לדלג על השומה.
-- The counterexample is Tashbetz’s class of nine instead of ten. Equal effort may make the deduction zero. That still permits Riva’s valuation method.
-- כנגד זה עומדים תשעה במקום עשרה בתשב״ץ. ייתכן שטורח שווה יאפס את הניכוי ועדיין יש מקום לדרך השומה של ריב״א.
-- Siftei Kohen on Shulchan Arukh, Choshen Mishpat 333:7:1
-- Meiri on Bava Metzia 76b:1
-- Rashi on Bava Metzia 76b:10:4
-- B'Mareh HaBazak Volume IV 138:21
-- Maharam §470 · reprint of Lemberg 1860, 49a, upper left · HebrewBooks 1137, PDF 108
-- Maharam · Berlin 1891, I §521, p. 70, middle · Riva
-- The two printings attach the warning clause to the pupil’s interruption. They do not ask whether the teacher would have welcomed a break. Applying that wording to this pupil’s share, we retain Riva’s assessment even when the teacher prefers rest. Meiri measures the amount saved. B’Mareh HaBazak likewise distinguishes the assessment from replacement earnings.
-- בשני הדפוסים ההודעה נוגעת לביטול התינוק ואין שאלה אם המלמד היה שמח לנוח. בהחלת הלשון על חלקו של ילד זה השארנו את שומת ריב״א אף כשהמלמד מעדיף בטלה. המאירי דן בשיעור החיסכון ובמראה הבזק מבדילים בין השומה לשכר חלופי.
-- No break occurred. The answer concerns the need to assess, and never establishes a positive deduction. Neither printing expressly addresses a continuing class.
-- בפועל לא נח. התשובה נוגעת לצורך בשומה ואין בה הוכחה שיש לנכות סכום כלשהו. בשני הדפוסים אין דיון מפורש בכיתה שממשיכה ללמוד.
-- Siftei Kohen on Shulchan Arukh, Choshen Mishpat 333:7:1
-- Meiri on Bava Metzia 76b:1
-- B'Mareh HaBazak Volume IV 138:21
-- Maharam §470 · reprint of Lemberg 1860, 49a, upper left · HebrewBooks 1137, PDF 108
-- Maharam · Berlin 1891, I §521, p. 70, middle · Riva
theorem fourthReview :
    (run 1)[1]? = some .no ∧
    (run 4)[1]? = some .yes ∧
    (run 5)[1]? = some .yes ∧
    (run 4)[4]? = some .no ∧
    (run 5)[4]? = some .no := by decide

-- Fifth review. Checks use current answers. Inferences for study only.
-- Assume the fee bought a place in this group hour and the teacher saved no time or effort, including supervision. In §176 the teacher analogy starts with work that was unavailable. In §1 Chatam Sofer denies that an unavoidable interruption itself counts as performance. Here the teacher actually gave the entire lesson. Sema distinguishes a completed errand from unworked hours. Netivot deducts for effort saved. Arukh HaShulchan requires actual idleness or easier work. On this reading of the service purchased, we infer full pay without valuing a break the teacher never got.
-- נניח שהשכר נקבע בעד מקום בשיעור הקבוצתי הזה ולא נחסכו למלמד זמן או טורח, לרבות בהשגחה. בסימן קעו ההשוואה למלמד מתחילה כשאין מלאכה לפועל. בסימן א החתם סופר שולל את זיהוי האונס עצמו עם ביצוע המלאכה. כאן המלמד העביר את כל השיעור בפועל. הסמ״ע מבחין בין שליחות שהושלמה לשעות בטלה. הנתיבות מנכה את הטורח שנחסך. ערוך השולחן מצריך בטלה בפועל או הקלה בלימוד. לפי הגדרה זו של השירות הסקנו שכר מלא בלי לשום מנוחה שלא היתה.
-- If the parent bought personal supervision (§161), teaching the others does not deliver it. Even equal effort could then produce full pay only after assessment. Chatam Sofer never decides this combination explicitly.
-- אם ההורה שכר השגחה אישית (סימן קסא), הוראת האחרים אינה מספקת אותה. גם במאמץ שווה ייתכן שיוחלט על שכר מלא רק לאחר שומה. החתם סופר אינו מכריע בצירוף זה במפורש.
-- Responsa Chatam Sofer, Choshen Mishpat 1:5
-- Me'irat Einayim on Shulchan Arukh, Choshen Mishpat 335:8
-- Netivot HaMishpat, Beurim on Shulchan Arukh, Choshen Mishpat 335:2
-- Arukh HaShulchan, Choshen Mishpat 334:8
-- Chatam Sofer CM · Vienna 5622, §1, 1b, right, the shipowner
-- Chatam Sofer CM · Vienna 5622, §176, 66a, right, the opening of the wage comparison
theorem fifthReview :
    (run 5)[1]? = some .yes := by decide

theorem checked : certificate 3 run
    [[.yes, .yes, .yes, .yes, .no, .yes],
     [.no, .no, .no, .no, .no, .no],
     [.no, .no, .no, .no, .no, .no],
     [.no, .no, .no, .no, .no, .no],
     [.yes, .yes, .yes, .yes, .no, .yes],
     [.yes, .yes, .yes, .yes, .no, .yes],
     [.no, .no, .no, .no, .no, .no],
     [.no, .no, .no, .no, .no, .no]]
    true [0, 0, 0, 0, 4, 5, 4, 5] = true := by decide

end Machloket.cm_334_4

namespace Machloket.cm_334_4

/- The second column models Chatam Sofer. Mask 1 sets preference for rest,
   no knowledge of the risk and no continuing group lesson. The statements
   below test only what follows from the encoded constraints. Neither
   completion is an attribution or an additional vote. -/

def current (i : Nat) := position1 (i.testBit 0) (i.testBit 1) (i.testBit 2)

/-- The fourth review left the combined setting open. -/
def fourth (i : Nat) := if i = 5 then .unknown else current i

/-- Prior to the Sema cross-reference, masks 1 and 4 were also open. -/
def recorded (i : Nat) := if i = 1 ∨ i = 4 then .unknown else fourth i

def compatible (candidate : Nat → Answer) : Prop :=
  ∀ i, recorded i ≠ .unknown → candidate i = recorded i

def fillOne (a : Answer) (i : Nat) := if i = 1 then a else recorded i

theorem preservesRecorded (a : Answer) : compatible (fillOne a) := by
  intro i known
  by_cases h : i = 1
  · subst i
    exact (known rfl).elim
  · simp [fillOne, h]

theorem preferenceUnderdetermined :
    recorded 0 = .yes ∧ recorded 1 = .unknown ∧
    compatible (fillOne .yes) ∧ compatible (fillOne .no) ∧
    fillOne .yes 1 ≠ fillOne .no 1 :=
  ⟨rfl, rfl, preservesRecorded _, preservesRecorded _, by decide⟩

/-- The disagreement on the usual facts persists even if this one gap
    is filled either way. It compares Riva and R. Yoel as reported. -/
theorem ordinaryRate :
    position4 false false false = .no ∧
    position5 false false false = .yes ∧ opposition (run 0) = true := by decide

/-- Test our extension of R. Yoel via Tashbetz I §64. On a continuing
    lesson of unchanged effort, only prior knowledge changes this rate.
    We read Riva's assessment as following the individual pupil’s loss
    of instruction. The amount deducted could be zero. Our reading of
    Chatam Sofer assumes the fee buys the entire shared lesson. -/
theorem continuingClass (prefersRest knewRisk : Bool) :
    position5 prefersRest knewRisk true = (if knewRisk then .no else .yes) ∧
    position1 prefersRest knewRisk true = (if knewRisk then .no else .yes) ∧
    position4 prefersRest false true = .no := by
  cases prefersRest <;> cases knewRisk <;> decide

/-- The two fourth-review inferences left the combined setting undecided.
    These are possible completions, not additional attributed positions. -/
def groupReading (a : Answer) (i : Nat) := if i = 5 then a else fourth i

theorem preservesFourth (a : Answer) (i : Nat) (known : fourth i ≠ .unknown) :
    groupReading a i = fourth i := by
  by_cases h : i = 5
  · subst i
    exact (known rfl).elim
  · simp [groupReading, h]

theorem combinedPreference :
    fourth 1 = .no ∧ fourth 4 = .yes ∧ fourth 5 = .unknown ∧ current 5 = .yes ∧
    groupReading .yes 5 ≠ groupReading .no 5 := by decide

/-- Under the group-hour premise, a preference for rest changes our
    reading only when the teacher actually rests and did not know the risk. -/
theorem preferenceMatters (knewRisk continues : Bool) :
    (position1 true knewRisk continues ≠ position1 false knewRisk continues ↔
      knewRisk = false ∧ continues = false) := by
  cases knewRisk <;> cases continues <;> decide

end Machloket.cm_334_4
