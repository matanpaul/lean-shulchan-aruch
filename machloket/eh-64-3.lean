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

namespace Machloket.eh_64_3

-- Are first marital relations permitted at the chosen time despite the risk of hurried slaughter? / האם מצד החשש שימהר לשחוט מותר לבעול בתחילה במועד שנבחר?
-- Assume the feast is still to be served. We read the students’ decree as applying by night of the week, even if the individual preparations are finished. The Sunday wedding custom is separate. / מניחים שהסעודה טרם הוגשה. אנו קוראים את גזרת התלמידים לפי הלילה בשבוע, גם אם במקרה המסוים הסתיימו ההכנות. מנהג הנישואין ביום ראשון הוא עניין נפרד.
-- f0 = Saturday night instead of Friday night / מוצאי שבת במקום ליל שבת
-- f1 = All feast preparations finished before Shabbat / כל הכנות הסעודה הסתיימו לפני שבת

-- Students of Rabbeinu Yonah / תלמידי רבנו יונה (reported) · Shita Mekubetzet on Ketubot 5a:6
-- ומ"מ למדנו דבמוצאי שבת אסור גזרה שמא ישחוט בן עוף
def position0 (f0 _f1 : Bool) : Answer :=
  (if f0 then .no else .yes)

-- R. Meir Halevi / ר׳ מאיר הלוי (reported) · Shita Mekubetzet on Ketubot 5a:6
-- כל שכן דבמוצאי שבת מותר
def position1 (_f0 _f1 : Bool) : Answer :=
  .yes

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

-- First review. Checks use current answers. Inferences for study only.
-- Rashba considers a feast already held. Rosh allows a feast on either night. Chatam Sofer distinguishes a feast on a different day from the chuppah, and Shoel uMeshiv discusses distraction. A feast fully prepared but still to be served is a separate test. The students’ reason for fearing delay weakens, yet they give no explicit waiver of the decree.
-- הרשב״א דן גם בסעודה שכבר התקיימה. הרא״ש מתיר סעודה בשני הלילות. החתם סופר מבחין בין יום החופה ליום אחר, והשואל ומשיב דן בטרדה. סעודה שהוכנה במלואה ועדיין לא הוגשה היא מקרה נפרד. החשש לדחיית ההכנות נחלש אך תלמידי רבנו יונה לא קבעו חריג מפורש לגזירה.
-- Rashba on Ketubot 7a:1
-- Rosh on Ketubot 1:10:1
-- Shoel uMeshiv Mahadura II 1:41:2
-- Chidushei Chatam Sofer on Ketubot, Mahadurah Tanina 7a:6
-- Jerusalem 5720 · EH 64:3, 104b, center · PDF 214
-- Jerusalem 5720 · Beit Shmuel 64:4, 104b, lower center · PDF 214
theorem reviewedAnswers :
    (run 3)[0]? = some .no := by decide

-- Further review. Checks use current answers. Inferences for study only.
-- On Ketubot 3a the students explicitly count a fully prepared feast toward the bride’s celebration. On 5a their separate Saturday-night decree has no such proviso. Shita Yeshana worries about guest numbers. Yam shel Shelomoh still bars Saturday-night weddings, while Penei Yehoshua proposes allowing planned ones. The printed Arukh HaShulchan §7 treats the preparation requirement separately. Uziel’s discussion of when enactments lapse cautions against inferring the students’ exception.
-- בכתובות ג ע״א תלמידי רבנו יונה מקבלים הכנה מלאה מראש לעניין שמחת הכלה. בגזירת מוצאי שבת בדף ה ע״א לא הזכירו סייג כזה. שיטה ישנה חוששת לאומדן מספר הסועדים. ים של שלמה עדיין אוסר נישואין במוצאי שבת ופני יהושע מציע להתיר כשנקבעו מראש. ערוך השולחן בדפוס דן בסעיף ז בחובת ההכנה בנפרד. הדיון במשפטי עוזיאל בביטול תקנות מבהיר מדוע קשה להסיק שתלמידי רבנו יונה התירו כאן.
-- Shita Mekubetzet on Ketubot 3a:19
-- Yam shel Shelomoh on Ketubot 1:7:1
-- Penei Yehoshua on Ketubot 5a:3
-- Mishpetei Uziel, Volume IX, Yoreh De'ah 30:12
-- Arukh HaShulchan, Even HaEzer 64:7
-- Shita Mekubetzet on Ketubot 5a:4
-- Arukh HaShulchan · EH 64:7, p. 208, center right · PDF 371
theorem furtherReview :
    (run 3)[0]? = some .no := by decide

-- Third review. Checks use current answers. Inferences for study only.
-- The printed Chelkat Mechokek allows the bride and family to waive three days of preparation. Ritva discounts the risk after a Friday feast. Chatam Sofer considers a forgotten item a minor distraction. Radbaz quotes Rivash on delaying seclusion. Hafla’ah connects the bar to a case with bread already baked, yet distinguishes the meal for first intercourse from the wedding feast. None records a Saturday-night exception for a fully prepared feast in the students’ name.
-- חלקת מחוקק בדפוס מתיר לכלה ולקרוביה למחול על שלושת ימי הטורח. הריטב״א אינו חושש אחרי סעודה שנערכה ביום שישי. החתם סופר ממעיט בטרדת פריט שנשכח. הרדב״ז מביא בשם הריב״ש מנהג לדחות את הייחוד. ההפלאה קושר את האיסור למי שפתו אפויה ומבחין בין סעודת ביאה לסעודת נישואין. אין כאן היתר בשם תלמידי רבנו יונה לבעול במוצאי שבת כשהכול מוכן.
-- Ritva on Ketubot 3a:6
-- Chidushei Chatam Sofer on Ketubot, Mahadurah Tanina 5a:5
-- Teshuvot HaRadbaz Volume 3 931:2
-- Chelkat Mechokek 64:5
-- Haflaah on Ketubot 5a:1
-- Jerusalem 5720 · Chelkat Mechokek EH 64:5, upper right · PDF 215
theorem thirdReview :
    (run 3)[0]? = some .no := by decide

-- Fourth review. Checks use current answers. Inferences for study only.
-- Ramban offers a case where the wedding and meal already took place. Shita Mekubetzet on 7a includes a meal in the Shabbat permission. Bach distinguishes meals before and after first intercourse. A Saturday-night meal prepared on Friday still awaits serving, and the students never specify whether an individual couple can remove the decree by preparing early.
-- הרמב״ן מציע שהנישואין והסעודה כבר התקיימו. שיטה מקובצת בדף ז כולל גם סעודה בהיתר של שבת. הב״ח מבחין בין סעודות שלפני בעילת מצווה ולאחריה. סעודה שהוכנה ביום שישי למוצאי שבת עדיין לא נערכה, והתלמידים אינם מפרשים אם הכנה מוקדמת של זוג מסוים מוציאה אותו מן הגזרה.
-- The printed Arukh HaShulchan relies on the bride taking charge of the feast. Finishing early does not imply that change.
-- ערוך השולחן בדפוס תולה את ההיתר בכך שהכלה מכינה את הסעודה. הכנה מוקדמת לבדה אינה מעידה על כך.
-- Chiddushei Ramban on Ketubot 7a:1
-- Shita Mekubetzet on Ketubot 7a:13
-- Teshuvot Bayit Chadash, HaChadashot 55:2
-- Arukh HaShulchan, Even HaEzer 64:11
-- Arukh HaShulchan · EH 64:11, p. 209, upper right · PDF 372
theorem fourthReview :
    (run 3)[0]? = some .no := by decide

-- Fifth review. Checks use current answers. Inferences for study only.
-- We read the students’ decree by night of the week. In print they ask how Friday can be allowed and Saturday night barred. The expectation of unfinished work explains that distinction in advance. Here the feast still awaits serving. On 3a they expressly credit prior preparation for a different rule. Here we infer that individual preparation leaves the Saturday-night restriction in force. Rashi and Ritva explain how easily distraction could lead to slaughter.
-- אנו קוראים את גזרת התלמידים לפי הלילה בשבוע. בדפוס הם שואלים איך ייתכן להתיר בליל שבת ולאסור במוצאי שבת. ההנחה שיותיר מלאכה מסבירה את ההבדל מראש. כאן הסעודה טרם הוגשה. בדף ג הם מתחשבים במפורש בהכנה מראש לדין אחר. כאן אנו מסיקים שהכנה פרטית אינה מבטלת את האיסור במוצאי שבת. רש״י והריטב״א מסבירים כיצד הטרדה עלולה להביא בקלות לשחיטה.
-- An individual-risk reading would allow a fully prepared meal. Shoel uMeshiv considers dispensing with a meal by consent. That is a different case and the students never specify this exception.
-- לפי קריאה התלויה בחשש הפרטי היה מקום להתיר בסעודה מוכנה לגמרי. שואל ומשיב דן בוויתור בהסכמה על הסעודה עצמה. זה מקרה אחר, והתלמידים אינם מפרשים חריג להכנה מראש.
-- Ritva on Ketubot 5a:1
-- Shoel uMeshiv Mahadura II 4:132:1
-- Rashi on Ketubot 5a:4:1
-- Shita Mekubetzet · Jerusalem 1952, Ketubot 5a, 24a, left, students of Rabbeinu Yonah · HebrewBooks 14108, p. 46
-- Shita Mekubetzet · Jerusalem 1952, Ketubot 5a, 24a, left, reason for the decree · HebrewBooks 14108, p. 46
theorem fifthReview :
    (run 3)[0]? = some .no := by decide

theorem checked : certificate 2 run
    [[.yes, .yes],
     [.no, .yes],
     [.yes, .yes],
     [.no, .yes]]
    true [1, 1, 3, 3] = true := by decide

end Machloket.eh_64_3
