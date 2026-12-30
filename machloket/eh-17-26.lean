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

namespace Machloket.eh_17_26

-- On day four, does the cold alone overcome the time limit for facial identification? / ביום הרביעי, האם הקור לבדו מתגבר על מגבלת הזמן לזיהוי הפנים?
-- On land, frost assumes freezing from death. After recovery from water, even severe frost and ice seen the next morning give no observation of freezing at removal. There is no testimony of unchanged features or independent identifying marks. / ביבשה מניחים בקור עז קפיאה משעת המיתה. בהוצאה מהמים, גם בקור עז וכשנמצא קפוא בבוקר, לא ראו קפיאה בשעת ההוצאה. אין עדות שלא השתנו פניו ואין סימני זיהוי עצמאיים.
-- f0 = Severe frost persisted and the body was found frozen solid / שרר קור עז ברציפות והגופה נמצאה קפואה כאבן
-- f1 = Recovered from water and first examined the next morning, instead of remaining on land / הגופה הוצאה מהמים ונבדקה לראשונה למחרת בבוקר, במקום שהייה ביבשה בלבד

-- Beit Shmuel / בית שמואל (direct) · Beit Shmuel 17:78
-- בימי הקור מעידין עליו אפילו אחר כמה ימים
def position0 (f0 f1 : Bool) : Answer :=
  (if f0 then (if f1 then .no else .yes) else .no)

-- Pitchei Teshuva · possible explanation / פתחי תשובה · הסבר אפשרי (direct) · Pitchei Teshuva on Shulchan Arukh, Even HaEzer 17:113
-- אולי בעת שהוציאוהו לא היה נקרש
def position1 (f0 f1 : Bool) : Answer :=
  (if f0 then (if f1 then .no else .yes) else .no)

-- Land objection via Mishpetei Uziel / הקושיה ביבשה במשפטי עוזיאל (reported) · Mishpetei Uziel, Volume I, Yoreh De'ah 6:20
-- אבל ביבשה אע"ג דצפדתו צינה אין מעידין אחר שלשה ימים
def position2 (_f0 _f1 : Bool) : Answer :=
  .no

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1),
   position2 (mask.testBit 0) (mask.testBit 1)]

-- First review. Checks use current answers. Inferences for study only.
-- Beit Shmuel §78 assumes freezing prevented change. At §§80 and 82 he worries about delay after removal from water, even an uncertain delay. Ran and Rivash discuss the first hour. A body frozen the next morning leaves the onset unknown. Beit Shmuel does not say which premise governs that combination.
-- בית שמואל בס״ק עח מניח שהקפיאה מנעה שינוי. בס״ק פ ופב הוא חושש לשיהוי אחרי העלייה מן המים, אף בספק. הר״ן והריב״ש דנים בשעה הראשונה. מציאת הגוף קפוא בבוקר אינה קובעת מתי קפא. בית שמואל אינו מכריע איזה שיקול קובע בצירוף הזה.
-- Beit Shmuel 17:80
-- Beit Shmuel 17:82
-- Teshuvot HaRan 71:5
-- Teshuvot HaRivash 378:2
-- Jerusalem 5720 · Beit Shmuel 17:78, 41a, left · PDF 87
-- Jerusalem 5720 · Beit Shmuel 17:80, 41b, upper right · PDF 88
-- Pitchei Teshuva proposes that Chelkat Mechokek accepts Mas’at Binyamin and hesitated because freezing might have begun late after removal. On that hypothesis alone, uninterrupted freezing on land from death removes the timing objection and gives a conditional yes. Pitchei Teshuva leaves the explanation tentative.
-- פתחי תשובה מציע שהחלקת מחוקק מסכים למשאת בנימין וחשש שהקפיאה החלה באיחור לאחר ההוצאה מן המים. לפי השערה זו בלבד, קפיאה רצופה ביבשה משעת המיתה מסירה את חשש האיחור ומכאן הסקנו תשובה חיובית מותנית. פתחי תשובה משאיר את ההסבר בצריך עיון.
-- Beit Shmuel 17:80
-- Teshuvot HaRan 71:5
-- Jerusalem 5720 · Beit Shmuel 17:78, 41a, left · PDF 87
-- Jerusalem 5720 · Pitchei Teshuva 17:113, 41a, left margin · PDF 87
-- On the next printed page, Teshuvot LaShoel explains that Etzei Arazim credits the water alone for preservation in the Jordan. Ritva likewise distinguishes immersion from delay on land. We infer that frost alone cannot cover an overnight gap after removal on that reading. The proposed defense based on freezing on land belongs to LaShoel’s alternative.
-- בעמוד הבא בתשובות לשואל מתבאר שלפי עצי ארזים ההיתר במעשה הירדן נשען על שימור המים בלבד. גם הריטב״א מבחין בין שהייה במים לשיהוי ביבשה. לפי קריאה זו הסקנו שאין די בכפור לבדו לאחר לילה מחוץ למים. ההסבר המסתמך על קפיאה ביבשה שייך להצעה החלופית של בעל תשובות לשואל.
-- Ritva on Yevamot 121a:3
-- Ritva on Yevamot 121a:4
-- Teshuvot HaRivash 378:2
-- Teshuvot LaShoel §9 · Vilna 1929, 16b, right, Etzei Arazim reading · HebrewBooks 474, p. 38
-- Teshuvot LaShoel §9 · Vilna 1929, 16b, right, alternative reading · HebrewBooks 474, p. 38
theorem reviewedAnswers :
    (run 3)[0]? = some .no ∧
    (run 1)[1]? = some .yes ∧
    (run 3)[2]? = some .no := by decide

-- Further review. Checks use current answers. Inferences for study only.
-- Arukh HaShulchan infers that even very cold air fails to protect after removal from water. Rivash explains the first-hour concern and Chatam Sofer tests when frost began in another case. The printed Beit Shmuel combines grounds where the first sighting may have been within an hour. He never says whether a body found frozen the next morning proves preservation from removal.
-- ערוך השולחן מסיק שאף קור עז אינו מועיל לאחר ההוצאה מהמים. הריב״ש מסביר את חשש השיהוי מעבר לשעה והחתם סופר בוחן במקרה אחר מתי החל הכפור. בית שמואל בדפוס מצרף שיקולים כשייתכן שראוהו בתוך השעה הראשונה. לא נתברר בדבריו אם גוף שנמצא קפוא למחרת מעיד על שימור מרגע ההוצאה.
-- Beit Shmuel 17:84
-- Beit Shmuel 17:86
-- Teshuvot HaRivash 377:5
-- Responsa Chatam Sofer, Even HaEzer 1:73:17
-- Arukh HaShulchan, Even HaEzer 17:197
-- Arukh HaShulchan · EH 17:197, p. 131, upper left · PDF 130
-- Jerusalem 5720 · Beit Shmuel EH 17:84, 42a, center, near the end of §84 · PDF 89
theorem furtherReview :
    (run 3)[0]? = some .no := by decide

-- Third review. Checks use current answers. Inferences for study only.
-- Mas’at Binyamin prints Ra’avan’s warning against delay after removal from water alongside his discussion of freezing. Beit Shmuel §90 considers requiring even two witnesses to view the body immediately if physical change is the concern. Chelkat Mechokek draws the line at one hour and Chatam Sofer questions a delay of over eighteen hours. None establishes for Beit Shmuel that finding the body frozen next morning proves it froze in time.
-- במשאת בנימין בדפוס מובאת אזהרת הראב״ן מפני שהייה לאחר העלייה מן המים לצד הדיון בקפיאה. בית שמואל בס״ק צ מציע שאם החשש הוא לשינוי הגוף גם שני עדים צריכים לראות לאלתר. חלקת מחוקק קובע גבול של שעה והחתם סופר מקשה על שהייה של יותר מי״ח שעות. עדיין אין ראיה שלבית שמואל מציאת הגוף קפוא למחרת מוכיחה שקפא בעוד מועד.
-- Beit Shmuel 17:90
-- Chelkat Mechokek 17:49
-- Responsa Chatam Sofer, Even HaEzer 1:48:10
-- Mas’at Binyamin §104 citing Ra’avan · Metz 1776, 80a, upper left · HebrewBooks 19553, p. 163
theorem thirdReview :
    (run 3)[0]? = some .no := by decide

-- Fourth review. Checks use current answers. Inferences for study only.
-- The printed Beit Shmuel §79 accepts an unchanged appearance after long immersion, citing Bach. Bach’s presumption holds while the body is in water. Tosafot Rid and Ramban address the separate danger of change upon removal. Beit Shmuel does not say that the next morning’s frozen state rules out a change during that interval.
-- בית שמואל בדפוס בס״ק עט מקבל מראה שלא השתנה גם אחרי שהייה ממושכת במים ומפנה לב״ח. הב״ח מניח שלא חל שינוי כל עוד הגוף במים. תוספות רי״ד והרמב״ן דנים בחשש לשינוי אחרי ההוצאה. בית שמואל אינו אומר שקפיאה הניכרת בבוקר שוללת שינוי בפרק הזמן הזה.
-- Even the stronger protection of ice in §78 helps only if it began before the face changed. Continuous frost does not date the freezing of this body.
-- אפילו מעלת הקפיאה שבס״ק עח מועילה רק אם קדמה לשינוי הפנים. קור עז רצוף אינו קובע מתי קפא הגוף הזה.
-- Beit Shmuel 17:79
-- Teshuvot Bayit Chadash, HaYeshanot 75:4
-- Tosafot Rid on Yevamot 121a:1
-- Chiddushei Ramban on Yevamot 121a:1
-- Jerusalem 5720 · Beit Shmuel EH 17:79, 41a, upper left · PDF 87
theorem fourthReview :
    (run 3)[0]? = some .no := by decide

-- Fifth review. Checks use current answers. Inferences for study only.
-- We read Beit Shmuel’s frost exception through the Mas’at Binyamin he cites. Beit Ephraim §14 applies that argument to a delay after recovery. Ice observed after transport cannot establish when freezing began. He treats uncertainty about ice at recovery as a doubtful delay. Beit Shmuel §82 treats doubtful delay strictly. Combining these readings, with no independent marks under §83, we infer that frost and ice seen the next morning alone do not suffice. Noda BiYehudah also distinguishes looking unchanged from proof of timing.
-- אנו קוראים את חריג הקור של הבית שמואל על פי המשאת בנימין שהוא מביא. בית אפרים בסימן יד מחיל את הסברה על שהייה אחרי הוצאה מהמים. הקרח שנצפה לאחר ההעברה אינו מוכיח מתי החלה הקפיאה. הוא מדמה ספק קפיאה בשעת ההוצאה לספק שהייה. הבית שמואל מחמיר בספק שהייה בס״ק פב. בצירוף שתי הקריאות ובלי סימנים עצמאיים כבס״ק פג הסקנו שאין די בקור ובקרח שנראה למחרת בבוקר. גם הנודע ביהודה מבחין בין מראה שלא השתנה לראיית הזמן.
-- Lemberg 1818 · Title page and folios 39a–b (PDF)
-- לבוב תקע״ח · השער ודף לט משני צדדיו (PDF)
-- https://matanpaul.github.io/lean-shulchan-aruch/beit-ephraim-1818.pdf
-- The Lemberg text confirms all three passages. The author permits reliance here with additional testimony and identifying signs. On 39b both copies also read אח״כ (“afterwards”) in the later comparison of doubts. The transcript omits that word. Uncertain freezing and uncertain delay are compared, but differ in weight. Our example lacks that corroboration.
-- דפוס לבוב מאשר את שלוש המובאות. המחבר מתיר במקרה שלו בצירוף עדות נוספת וסימנים. בשני העותקים בדף לט ע״ב מופיעה גם המילה ״אח״כ״ בהמשך ההשוואה בין הספקות. המילה חסרה בתעתיק. המחבר מדמה ספק קפיאה לספק שהייה אך מבחין בין משקלם. בדוגמה שלנו חסרות הראיות המסייעות.
-- Beit Shmuel 17:83
-- Noda BiYehudah I, Even HaEzer 40:5
-- Noda BiYehudah I, Even HaEzer 40:7
-- Jerusalem 5720 · EH 17:26, Beit Shmuel §82, center of page width, above Be’er Hetev · PDF 88
-- Jerusalem 5720 · Beit Shmuel EH 17:82, 42a, upper left, continuation · PDF 89
-- Beit Ephraim · Lemberg 1818, title page · HebrewBooks 15099, PDF 1
-- Beit Ephraim · Lemberg 1818, EH §14, 39a, left, ice after transport · HebrewBooks 15099, PDF 85
-- Beit Ephraim · Lemberg 1818, EH §14, 39b, left, uncertain delay · HebrewBooks 15099, PDF 86
-- Beit Ephraim · Lemberg 1818, EH §14, 39b, left, supporting testimony · HebrewBooks 15099, PDF 86
-- Beit Ephraim · Lemberg 1818, EH §14, 39b, left, second copy, further comparison · HebrewBooks 19558, PDF 85
-- Beit Ephraim EH I §14 · digital transcription, Or Breslev, PDF 206
-- Beit Ephraim EH I §14 · digital transcription, Or Breslev, PDF 209
-- Beit Ephraim EH I §14 · digital transcription, Or Breslev, PDF 209
theorem fifthReview :
    (run 3)[0]? = some .no := by decide

theorem checked : certificate 2 run
    [[.no, .no, .no],
     [.yes, .yes, .no],
     [.no, .no, .no],
     [.no, .no, .no]]
    true [1, 1, 1, 1] = true := by decide

end Machloket.eh_17_26
