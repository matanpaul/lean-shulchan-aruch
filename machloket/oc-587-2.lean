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

namespace Machloket.oc_587_2

-- When the blower exits the pit mid-blast, does the listener have reason to repeat because of possible echo? / כשהתוקע יוצא מן הבור באמצע התקיעה, האם יש לשומע טעם לחזור ולשמוע מחשש הברה?
-- Assume the first day. A follower never gets ahead of the shofar. For the precautionary view, uncertainty means genuine doubt about hearing the full blast, beyond a slight delay alone. The lenient view presumes direct sound in this direction. The second-day test concerns doubt only. / מניחים יום ראשון. היוצא בעקבות התוקע אינו מקדים את השופר. בדעה המחמירה הספק הוא חשש ממשי לשמיעת התקיעה בשלמותה מעבר לשיהוי מזערי בלבד. המקילים מניחים שבכיוון זה נשמע קול שופר. ההשוואה ליום השני נוגעת לספק בלבד.
-- f0 = The listener stays inside instead of following the blower out / השומע נשאר בבור במקום לצאת עם התוקע
-- f1 = Direct sound is uncertain instead of confirmed throughout / יש ספק אם נשמע קול שופר ממש במקום ודאות לאורך כל התקיעה

-- Lenient view / דעת המקילים (reported) · Mishnah Berurah 587:10
-- דדוקא מבפנים לחוץ נשמע קול הברה אבל לא מבחוץ לפנים
def position0 (_f0 _f1 : Bool) : Answer :=
  .no

-- Mishnah Berurah · precaution / משנה ברורה · לחומרא (direct) · Mishnah Berurah 587:10
-- לתקוע שנית בלי ברכה אם אינו ברור להם שקול שופר שמעו
def position1 (_f0 f1 : Bool) : Answer :=
  (if f1 then .yes else .no)

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

-- First review. Checks use current answers. Inferences for study only.
-- On the lenient reading, following means the listener’s ears never emerge ahead of the shofar. Bach allows sound to travel down into the pit. The printed Magen Avraham puts the shofar first. We infer no new echo concern from following in that order, even without independent confirmation. A listener who gets ahead is outside this inference.
-- בקריאה המקילה אוזני השומע היוצא בעקבות התוקע אינן מקדימות את השופר. הב״ח מכשיר קול הבא מבחוץ לבור, ובדפוס המגן אברהם השופר יוצא תחילה. מכאן הסקנו שאין חשש הברה נוסף בסדר זה גם בלי אימות עצמאי. מי שהקדים לצאת אינו בכלל ההסקה.
-- Bach, Orach Chayim 587:1:1
-- Magen Avraham 587:3
-- Magen Avraham 587:3 · Jerusalem 5721, OC III, PDF 265, upper left
-- Arukh HaShulchan OC 587:8 · HB 9102, PDF 294, left
-- Mishnah Berurah §9 distinguishes simultaneous exit from the shofar emerging first. Kaf HaChayim’s account of leaving together assumes direct sound. The instruction to repeat concerns those who stayed below. Uziel’s amplified sound tests the source of the sound, without deciding uncertainty during a moving listener’s exit.
-- המשנה ברורה בס״ק ט מבחין בין יציאה יחד לבין הקדמת השופר. כף החיים מניח שביציאה יחד נשמע קול שופר. ההוראה לחזור נאמרה בנשארים למטה. הרב עוזיאל בודק את מקור הקול בהגברה ואינו מכריע בספק בשעת יציאת השומע.
-- Mishnah Berurah 587:9
-- Kaf HaChayim on Shulchan Arukh, Orach Chayim 587:14:1
-- Mishpetei Uziel, Volume I, Orach Chayim 21:8
-- Arukh HaShulchan OC 587:8 · HB 9102, PDF 294, left
theorem reviewedAnswers :
    (run 2)[0]? = some .no ∧
    (run 2)[1]? = some .yes := by decide

-- Further review. Checks use current answers. Inferences for study only.
-- Sha’ar HaTziyun §13 questions an instantaneous switch to echo when the shofar leads by a hairbreadth. That gap alone gives no reason to repeat. Following also allows a longer interval below the rim. Taz §3 warns of distortion even on the way down. Losing part of the blast matters, whereas a distinct later echo in Biur Halacha and reproduced sound in Uziel are different events. Without the length of the gap or a clear hearing report, the precaution cannot be assigned to every follower.
-- שער הציון יג תמה על שינוי מיידי לקול הברה כשהשופר מקדים כחוט השערה. מפער כזה בלבד אין להסיק חזרה. אך ההולך בעקבות התוקע עשוי להשתהות למטה זמן רב יותר. הט״ז בס״ק ג חושש לבלבול גם בירידה לבור. חסרון חלק מהתקיעה מעכב. הד נפרד מאוחר בביאור הלכה וקול משוחזר במשפטי עוזיאל הם עניינים אחרים. בלי משך הפער או בירור השמיעה אין לייחס חומרא לכל היוצאים בעקבותיו.
-- Mishnah Berurah 587:7
-- Mishnah Berurah 587:14
-- Biur Halacha 587:1:2
-- Turei Zahav on Shulchan Arukh, Orach Chayim 587:3
-- Mishpetei Uziel, Volume IX, Orach Chayim 2:38
-- Sha’ar HaTziyun 587:13 · Mishnah Berurah VI, Shoneh Halakhot, p. 123, foot · HebrewBooks 14166, PDF 125
-- Taz 587:1 · Jerusalem 5721, OC III, PDF 265, upper right
theorem furtherReview :
    (run 2)[1]? = some .yes := by decide

-- Third review. Checks use current answers. Inferences for study only.
-- Read §§10 and 16 together. In §10 those leaving together heard direct sound throughout. In §16 even a valid beginning fails if only echo reaches the listener at the end. A doubtful interval below the rim could call for repetition without a blessing by analogy to §§10 and 15. Peri Megadim’s argument from inevitable delay assumes the lenient direction of travel, as Kaf HaChayim explains. Tashbetz discusses two sounds from one blower, without fixing when echo begins. Following alone establishes neither a significant delay nor an invalid ending.
-- בס״ק י היוצאים יחד שמעו קול שופר לאורך כל התקיעה. בס״ק טז גם התחלה כשרה אינה מועילה כשבסוף נשמעה רק הברה. שהייה למטה שיש בה ספק שמיעה עשויה לחייב חזרה בלא ברכה בהיקש לס״ק י וטו. ראיית הפרי מגדים מכך שאי אפשר לצמצם נסמכת על השיטה המקילה בקול מבחוץ פנימה כמבואר בכף החיים. התשב״ץ דן בשני קולות מתוקע אחד ואינו קובע מתי מתחילה הברה. עצם היציאה בעקבות התוקע אינה מוכיחה שהייה ניכרת או סוף פסול.
-- Mishnah Berurah 587:16
-- Mishnah Berurah 587:15
-- Peri Megadim on Orach Chayim, Eshel Avraham 587:4:1
-- Sefer HaTashbetz, Part III 306:2
-- Kaf HaChayim on Shulchan Arukh, Orach Chayim 587:13:1
-- Mishnah Berurah 587:10 · Shoneh Halakhot VI, p. 123, right · HebrewBooks 14166, PDF 125
-- Mishnah Berurah 587:16 · Shoneh Halakhot VI, p. 124, left · HebrewBooks 14166, PDF 126
theorem thirdReview :
    (run 2)[1]? = some .yes := by decide

-- Fourth review. Checks use current answers. Inferences for study only.
-- Assume the first day and genuine doubt about hearing direct sound through the end. Mishnah Berurah 585:5 calls for another blast without a blessing in doubt. At 588:3 and 12 a good beginning cannot substitute for the whole blast. We apply those rules to a listener who follows the blower out. Shoel uMeshiv tests a partial blast in a pit. Be’er Yitzchak explains the priority of a doubtful Torah obligation.
-- מניחים יום ראשון וספק ממשי אם נשמע קול שופר עד סוף התקיעה. במשנה ברורה תקפ״ה ה חוזר ותוקע מספק בלי ברכה. בתקפ״ח ג ויב תחילה כשרה אינה ממלאת את מקום התקיעה השלמה. החלת הדינים על היוצא בעקבות התוקע היא הסקה שלנו. השואל ומשיב בוחן חלק מתקיעה בבור ובאר יצחק מבאר את עדיפות הספק במצווה מן התורה.
-- The same printed paragraph exempts a second-day doubt. A hairbreadth delay by itself does not establish the genuine doubt assumed here (Sha’ar HaTziyun 587:13).
-- באותו ס״ק אין חוזרים בספק ביום השני. פער של חוט השערה כשלעצמו אינו יוצר את הספק הממשי שהנחנו כאן לפי שער הציון תקפ״ז יג.
-- Mishnah Berurah 585:5
-- Mishnah Berurah 588:3
-- Mishnah Berurah 588:12
-- Shoel uMeshiv Mahadura III 1:12:1
-- Be'er Yitzchak, Yoreh De'ah 13:14
-- Mishnah Berurah 585:5 · Shoneh Halakhot VI, p. 113, across both columns · HebrewBooks 14166, PDF 115
theorem fourthReview :
    (run 2)[1]? = some .yes := by decide

theorem checked : certificate 2 run
    [[.no, .no],
     [.no, .no],
     [.no, .yes],
     [.no, .yes]]
    true [2, 3, 2, 3] = true := by decide

end Machloket.oc_587_2

namespace Machloket.oc_587_2

/- Mishnah Berurah 585:5 distinguishes the days for a genuine doubt.
   This comparison changes only the ground for repetition. A known
   invalid blast is outside its domain. The table uses the first day. -/
def repeatForDoubt (firstDay doubt : Bool) : Answer :=
  if firstDay && doubt then .yes else .no

theorem dayAndHearing (stayed doubt : Bool) :
    position1 stayed doubt = repeatForDoubt true doubt ∧
    repeatForDoubt false doubt = .no ∧
    (repeatForDoubt true doubt ≠ repeatForDoubt false doubt ↔ doubt = true) := by
  cases stayed <;> cases doubt <;> decide

end Machloket.oc_587_2
