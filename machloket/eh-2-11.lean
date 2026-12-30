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

namespace Machloket.eh_2_11

-- For a father with children, does the sibling risk bar marriage in a second, distinct region? / האם חשש נישואי אח ואחות אוסר על אב לילדים לשאת אישה במדינה אחרת?
-- Tashbetz focuses on possible offspring. For Beit Meir’s proposal we take concurrent marriages as the defining condition even past childbearing age. This extension by analogy depends on how one defines the class. / התשב״ץ מתמקד באפשרות להוליד. בהצעת בית מאיר אנו רואים בנישואין מקבילים את התנאי הקובע גם כשהאישה כבר אינה יכולה ללדת. ההיקש תלוי בהגדרת הגזרה.
-- f0 = The first marriage ended in divorce / הנישואין הראשונים הסתיימו בגירושין
-- f1 = The second woman is past childbearing age / האישה השנייה פסקה מללדת

-- Tashbetz / תשב״ץ (direct) · Sefer HaTashbetz, Part III 142:4
-- אם כן הכל תלוי בבנים ולא באשה
def position0 (_f0 f1 : Bool) : Answer :=
  (if f1 then .no else .yes)

-- Beit Meir’s proposal / הצעת בית מאיר (direct) · Beit Meir on Shulchan Arukh, Even HaEzer 2:9
-- על הרוב מוליך בניו הקטנים עמו
def position1 (f0 _f1 : Bool) : Answer :=
  (if f0 then .no else .yes)

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

-- First review. Checks use current answers. Inferences for study only.
-- Beit Meir’s printed reason for excluding divorce is that the children usually move with their father. Tosafot similarly discusses taking a pregnant wife home. Chatam Sofer explains the preventive aim in a waiting-period case. None says whether Beit Meir would exempt a concurrent marriage to a woman past childbearing age. Tashbetz’s explicit exception remains his own.
-- בית מאיר מנמק את ההקלה לאחר גירושין בכך שלרוב הילדים עוברים עם האב. גם תוספות דנים בהולכת האישה ההרה לעירו. החתם סופר מסביר את מטרת המניעה בדין הבחנה. אין כאן תשובה לשאלה אם בית מאיר יקל בנישואין לאישה שפסקה מללדת כשעודנו נשוי לראשונה. ההיתר המפורש הוא של התשב״ץ.
-- Tosafot on Yevamot 37b:9:1
-- Responsa Chatam Sofer, Even HaEzer 1:5:13
-- Jerusalem 5720 · Beit Meir EH 2:11, 2a, left, before §3 · PDF 345
theorem reviewedAnswers :
    (run 2)[1]? = some .yes := by decide

-- Further review. Checks use current answers. Inferences for study only.
-- Meiri identifies the risk as children born to both wives. Rosh also fears abandonment of the first wife. Chiddushei Hilkhot Niddah tests a girl too young to conceive and suggests the decree may apply uniformly. The printed Beit Shmuel questions a different exception for well-known scholars. None establishes whether Beit Meir limits the decree to a second wife who can bear children.
-- המאירי תולה את החשש בלידת ילדים משתי הנשים. הרא״ש חושש גם לעיגון הראשונה. חידושי הלכות נדה מעלה במקרה של קטנה שאינה ראויה ללדת את הסברה שלא חילקו בגזירה. בית שמואל בדפוס מפקפק בחריג אחר הנוגע לחכמים מפורסמים. לא התברר אם בית מאיר מגביל את הגזירה לאישה שנייה הראויה ללדת.
-- Meiri on Yoma 18b:1
-- Teshuvot HaRosh 43:7:2
-- Chiddushei Hilkhot Niddah on Shulchan Arukh, Yoreh De'ah 192:1
-- Beit Shmuel 2:23
-- Jerusalem 5720 · Beit Shmuel EH 2:23, 7a, upper left · PDF 19
theorem furtherReview :
    (run 2)[1]? = some .yes := by decide

-- Third review. Checks use current answers. Inferences for study only.
-- The printed Beit Meir weighs Maharam of Padua’s argument that a betrothal produces no children to support. He leaves the reading of Rabbenu Gershom’s ban unsettled. Rivash and the printed Arukh HaShulchan require even an elderly woman to wait before remarriage. Arukh HaShulchan exempts a prepubescent girl in the rare case of a mistaken marriage. Neither analogy settles whether Beit Meir allows two ongoing marriages in different regions when the second wife can no longer conceive.
-- בית מאיר בדפוס דן בסברת מהר״ם פדובה שאין חשש לתקנת הבנים בארוסה ומסיים בצריך עיון בפירוש חרם דרבנו גרשום. בגזרת ההבחנה הריב״ש וערוך השולחן בדפוס מחייבים גם זקנה להמתין. ערוך השולחן פוטר קטנה במקרה הנדיר שנישאה בטעות. משתי ההשוואות אין הכרעה אם בית מאיר מתיר לקיים שתי נשים בשתי מדינות כשהשנייה עברה את גיל הלידה.
-- Beit Meir on Shulchan Arukh, Even HaEzer 1:4
-- Responsa Maharam of Padua 14:8
-- Teshuvot HaRivash 202:2
-- Arukh HaShulchan, Even HaEzer 13:8
-- Jerusalem 5720 · Beit Meir EH 1:4, 1a, lower left · PDF 343
-- Arukh HaShulchan · EH 13:2, p. 73, left · PDF 72
theorem thirdReview :
    (run 2)[1]? = some .yes := by decide

-- Fourth review. Checks use current answers. Inferences for study only.
-- Rashi’s son and daughter cannot both be born to this father in the two regions if the second wife cannot conceive. She’ilat Yaavetz invokes local recognition in a different relationship. The printed Arukh HaShulchan challenges Beit Meir’s assumption that the children move with their father after divorce. None tells us whether Beit Meir also exempts a concurrent marriage on grounds of age.
-- הבן והבת שמתאר רש״י אינם יכולים להיוולד לאב זה בשתי המדינות אם השנייה אינה יכולה ללדת. שאילת יעב״ץ דן בהיכרות מקומית בפילגש. ערוך השולחן בדפוס מקשה על הנחת בית מאיר שהילדים עוברים עם אביהם אחרי גירושין. אין כאן הכרעה אם בית מאיר מחריג גם נישואין במקביל משום גיל השנייה.
-- In EH 13 Beit Meir considers extending a nursing safeguard uniformly to pregnant women. Loss of one risk alone does not secure an exception.
-- בסימן יג בית מאיר דן בהחלה אחידה של גזרת ההנקה על מעוברות. ביטול טעם אחד אינו מבטיח חריג.
-- Rashi on Yoma 18b:3:1
-- Sheilat Yaavetz, Volume II 15:4
-- Arukh HaShulchan, Even HaEzer 1:24
-- Beit Meir on Shulchan Arukh, Even HaEzer 13:9
-- Arukh HaShulchan · EH 1:24, p. 9, upper left · PDF 8
theorem fourthReview :
    (run 2)[1]? = some .yes := by decide

-- Fifth review. Checks use current answers. Inferences for study only.
-- In the opening comment of EH 1, Beit Meir tests a reason for marriage by asking if it applies even in old age. Tosafot Yeshanim bring the women back with the travelers, avoiding separate households. Neither passage shows that Beit Meir tests the second wife’s fertility once the two households remain in different regions.
-- בתחילת סימן א בית מאיר בוחן אם הטעם לנישואין שייך אף בזקנה. בתוספות ישנים הנשים חוזרות עם הנוסעים, כך שאין שני בתים נפרדים. אין מכאן ראיה שבית מאיר בודק אם השנייה יכולה ללדת כשהבתים נשארים בשתי מדינות.
-- The sibling risk disappears. Yet B’Mareh HaBazak records a uniform-rule objection in another marriage safeguard involving an elderly woman. We need the scope of this particular decree.
-- חשש נישואי אחים מתבטל. אולם במראה הבזק מביאים סברת לא פלוג בתקנה אחרת הקשורה לנישואי זקנה. דרוש בירור היקף הגזרה המסוימת הזאת.
-- Beit Meir on Shulchan Arukh, Even HaEzer 1:1
-- Tosafot Yeshanim on Yoma 18b:1
-- B'Mareh HaBazak Volume IV 82:6
-- Jerusalem 5720 · Beit Meir EH 1, first comment, upper right · PDF 343
theorem fifthReview :
    (run 2)[1]? = some .yes := by decide

-- Sixth review. Checks use current answers. Inferences for study only.
-- Yes, by inference from Beit Meir’s proposal. He excludes divorce even when children actually stay behind, since that is atypical. His nursing discussion likewise follows usual practice. A woman unable to nurse falls outside the nursing restriction, yet while pregnant she still counts as pregnant. In the ketubah case he keeps married women in one class despite contrary evidence about consummation. Here age leaves both marriages in force. The model therefore keeps this couple within his proposed class. He never rules on this age case.
-- כן, כהיסק מהצעת בית מאיר. הוא מוציא גירושין מכלל הגזרה גם כשהילדים נשארו בפועל אצל האם, מפני שאין זה שכיח. גם בדיון על מסירה למינקת הוא הולך אחר הרוב. אישה שצמקו דדיה אינה בכלל מיניקה, אך בהריונה היא עדיין בכלל מעוברת. לעניין כתובה הוא כולל את הנשואות בדין אחד גם כשיש עדים שלא נבעלה. כאן גיל האישה אינו משנה את קיומם של שני הנישואין במקביל. המודל כולל אפוא את המקרה בגזרה לפי הצעתו. בית מאיר לא פסק במפורש במקרה של זקנה.
-- Past childbearing, the sibling risk disappears entirely. The Tashbetz would exclude her. Beit Meir also considers whether an exception is visible during pregnancy. Mishpetei Uziel includes an elderly woman and B’Mareh HaBazak requires waiting even with certainty, but both address the separate three-month waiting period.
-- משפסקה מללדת חשש נישואי אחים בטל לגמרי, ולתשב״ץ היא מותרת. בית מאיר גם שוקל אם החריג ניכר בזמן ההיריון. משפטי עוזיאל כולל זקנה ובמראה הבזק מחייבים המתנה אף בוודאות, אך שניהם דנים בגזרת שלושת חודשי ההבחנה.
-- Beit Meir on Shulchan Arukh, Even HaEzer 13:12
-- Beit Meir on Shulchan Arukh, Even HaEzer 55:1
-- Mishpetei Uziel, Volume VII, Even HaEzer 21:20
-- B'Mareh HaBazak Volume IX 44:5
-- Beit Meir · Lemberg 1860, EH 2:11, left, before §3 · HebrewBooks 36279, p. 5
-- Beit Meir · Lemberg 1860, EH 13, on a pregnant woman, right · HebrewBooks 36279, p. 26
-- Beit Meir · Lemberg 1860, EH 55, right, below center · HebrewBooks 36279, p. 74
theorem sixthReview :
    (run 2)[1]? = some .yes := by decide

theorem checked : certificate 2 run
    [[.yes, .yes],
     [.yes, .no],
     [.no, .yes],
     [.no, .no]]
    true [1, 1, 2, 1] = true := by decide

end Machloket.eh_2_11
