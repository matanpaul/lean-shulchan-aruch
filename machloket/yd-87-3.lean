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

namespace Machloket.yd_87_3

-- For meat in almond milk, does this arrangement meet the reading’s standard for avoiding a misleading appearance? / בבשר בחלב שקדים, האם הסידור עומד בדרישת השיטה למניעת מראית עין?
-- No display means almonds are unavailable. Maharshal names the rim for poultry. We extend this to beef if Shakh’s comparison includes placement. LaKelal VeLaPerat uses a tentative reading of Rema for beef. / בלי סימן מניחים שאין שקדים. המהרש״ל מזכיר את שפת הקערה בעוף. אנו מחילים זאת על בהמה בהנחה שהשוואת הש״ך כוללת את מקום ההנחה. בכלל ופרט מובאת קריאה מסופקת ברמ״א לגבי בשר בהמה.
-- f0 = Poultry instead of beef / עוף במקום בשר בהמה
-- f1 = Visible almonds on the rim / שקדים גלויים על שפת הקערה
-- f2 = Visible almonds in the milk / שקדים גלויים בתוך החלב

-- Maharshal via Taz / מהרש״ל בט״ז (reported) · Turei Zahav on Shulchan Arukh, Yoreh De'ah 87:4
-- לאסור לאכול בשר עוף בחלב של שקדים אא"כ הניחו משקדים אצלו
def position0 (_f0 f1 _f2 : Bool) : Answer :=
  (if f1 then .yes else .no)

-- Rema / רמ״א (reported) · Turei Zahav on Shulchan Arukh, Yoreh De'ah 87:4
-- משא"כ בבשר עוף בחלב שהוא דרבנן
def position1 (f0 f1 f2 : Bool) : Answer :=
  (if f0 then .yes else (if f1 then .yes else (if f2 then .yes else .no)))

-- Taz / ט״ז (direct) · Turei Zahav on Shulchan Arukh, Yoreh De'ah 87:4
-- במקום שאין לו שקדים אין לאסור בשביל זה האכילה
def position2 (_f0 _f1 _f2 : Bool) : Answer :=
  .yes

-- Be’er Sheva / באר שבע (direct) · Be'er Sheva 17:2
-- בשפת הקערה למעלה
def position3 (_f0 f1 _f2 : Bool) : Answer :=
  (if f1 then .yes else .no)

-- LaKelal VeLaPerat / לכלל ולפרט (direct) · LaKelal VeLaPerat, Volume II, 16 Kashrut 13:6
-- שר"ל בתוכו
def position4 (f0 f1 f2 : Bool) : Answer :=
  (if f0 then (if f1 then (if f2 then .yes else .no) else .no) else (if f2 then .yes else .no))

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1) (mask.testBit 2),
   position1 (mask.testBit 0) (mask.testBit 1) (mask.testBit 2),
   position2 (mask.testBit 0) (mask.testBit 1) (mask.testBit 2),
   position3 (mask.testBit 0) (mask.testBit 1) (mask.testBit 2),
   position4 (mask.testBit 0) (mask.testBit 1) (mask.testBit 2)]

-- First review. Checks use current answers. Inferences for study only.
-- Taz reports Maharshal’s requirement as “beside it”. Both the heading and the body in Yam Shel Shlomo refer specifically to chicken. We found no instruction here from Maharshal for beef with visible almonds inside alone.
-- הט״ז כותב בשם המהרש״ל ״אצלו״. בים של שלמה הן הכותרת והן גוף הסימן עוסקים בתרנגולת. לא מצאנו כאן הוראה של המהרש״ל לבשר בהמה כשהשקדים נראים בפנים בלבד.
-- Siftei Kohen on Shulchan Arukh, Yoreh De'ah 87:6:1
-- LaKelal VeLaPerat, Volume II, 16 Kashrut 13:7
-- Yam Shel Shlomo, Fürth · Chullin 8:52, 73a, upper right · heading
-- Yam Shel Shlomo, Fürth · Chullin 8:52, 73a, upper right · body
-- For chicken with almonds only inside, the printed heading gives a yes. It says “inside or alongside”. The body says “inside and alongside”, also quoted by Shakh. R. Yitzchak Nissim reads that as requiring both, giving a no. The page alone cannot establish who wrote the heading. Taz’s shorter report leaves the choice between readings open.
-- בתרנגולת עם שקדים בפנים בלבד התשובה לפי הכותרת בדפוס היא כן, שכן נאמר ״בתוכן או בצידן״. בגוף הסימן נאמר ״בתוכן ובצידן״, וכך גם בש״ך. ר׳ יצחק נסים קורא זאת כדרישה לשני המקומות ולכן תשובתו לא. מן הדף לבדו אי אפשר לקבוע מי חיבר את הכותרת. הנוסח המקוצר שבט״ז משאיר את הבחירה בין הקריאות פתוחה.
-- Siftei Kohen on Shulchan Arukh, Yoreh De'ah 87:6:1
-- LaKelal VeLaPerat, Volume II, 16 Kashrut 13:7
-- LaKelal VeLaPerat, Volume II, 16 Kashrut 13:8
-- Yam Shel Shlomo, Fürth · Chullin 8:52, 73a, upper right · heading
-- Yam Shel Shlomo, Fürth · Chullin 8:52, 73a, upper right · body
-- Jerusalem 5718 · YD II, p. 378, Shakh 87:6, right · PDF 112
-- For beef, the printed Rema says “beside the milk”. R. Akiva Eiger tests this wording against fish scales. Rav Pealim stresses recognizability. Taz’s concession, reported in Kaf HaChayim, concerns unavailable almonds or inability to place them. None settles whether visible almonds inside alone meet both authors’ own wording when rim placement is possible.
-- בבשר בהמה לשון הרמ״א בדפוס היא ״אצל החלב״. רעק״א בוחן את הלשון ביחס לקשקשי דגים. רב פעלים מדגיש את ההיכר. ההקלה של הט״ז המובאת בכף החיים עוסקת במי שחסרים לו שקדים או שאינו יכול להניחם. אין כאן הכרעה לשיטת הרמ״א והט״ז אם די בשקדים נראים בפנים כשאפשר להניחם בשפה.
-- Rabbi Akiva Eiger on Shulchan Arukh, Yoreh De'ah 66:6
-- Responsa Rav Pealim, Volume III, Orach Chayim 11:2
-- Kaf HaChayim on Shulchan Arukh, Yoreh De'ah 87:26:1
-- Jerusalem 5718 · YD II, p. 378, Rema 87:3, upper center · PDF 112
-- In §7 R. Nissim returns to Maharshal’s chicken example and prefers the conjunctive reading. Applying that argument to poultry rules out no almonds, rim alone and inside alone. Section 8 reports Brit Melach allowing the side alone. We model R. Nissim’s preferred reading of §7 separately from that report.
-- באות ז ר׳ נסים חוזר לדוגמת התרנגולת של המהרש״ל ומעדיף את הקריאה המחייבת את שני המקומות. לפי קריאה זו בעוף אין די בהיעדר שקדים, בשפה לבדה או בפנים לבדם. באות ח הוא מביא את ברית מלח המתיר מן הצד בלבד. אנו מדגימים את ההעדפה שבאות ז בנפרד מן הדעה המובאת באות ח.
-- Siftei Kohen on Shulchan Arukh, Yoreh De'ah 87:6:1
-- LaKelal VeLaPerat, Volume II, 16 Kashrut 13:7
-- LaKelal VeLaPerat, Volume II, 16 Kashrut 13:8
-- Jerusalem 5718 · YD II, p. 378, Shakh 87:6, right · PDF 112
-- Jerusalem 5718 · YD II, p. 378, Rema 87:3, upper center · PDF 112
-- With visible almonds both inside and on the rim, the chicken dish satisfies both parts of R. Nissim’s preferred reading of Maharshal. This inference assumes the rim serves as “alongside”.
-- כשהשקדים נראים גם בפנים וגם על השפה מתקיימים בעוף שני חלקי הקריאה שר׳ נסים מעדיף בדברי המהרש״ל. ההסקה מניחה שהשפה נחשבת ״בצידן״.
-- Siftei Kohen on Shulchan Arukh, Yoreh De'ah 87:6:1
-- LaKelal VeLaPerat, Volume II, 16 Kashrut 13:7
-- Jerusalem 5718 · YD II, p. 378, Shakh 87:6, right · PDF 112
-- Yam Shel Shlomo, Fürth · Chullin 8:52, 73a, upper right · body
theorem reviewedAnswers :
    (run 4)[0]? = some .no ∧
    (run 5)[0]? = some .no ∧
    (run 4)[1]? = some .yes ∧
    (run 4)[2]? = some .yes ∧
    (run 1)[4]? = some .no ∧
    (run 3)[4]? = some .no ∧
    (run 5)[4]? = some .no ∧
    (run 7)[4]? = some .yes := by decide

-- Further review. Checks use current answers. Inferences for study only.
-- Darkhei Moshe identifies the report about Maharshal as something he heard about poultry. The printed Taz repeats that example. Extending the need for a sign to beef would still leave its precise location unstated.
-- דרכי משה מוסר ששמע על שיטת המהרש״ל בעוף. הט״ז בדפוס חוזר על דוגמה זו. גם אם מחילים את הצורך בהיכר על בשר בהמה, אין כאן הוראה היכן בדיוק להניח את השקדים.
-- Darkhei Moshe, Yoreh De'ah 66:9:1
-- Ba'er Hetev on Shulchan Arukh, Yoreh De'ah 87:6
-- Jerusalem 5718 · YD II, p. 378, Taz 87:4, upper left · PDF 112
-- For poultry, both Darkhei Moshe and Ba’er Hetev use the same “beside it” as Taz. Rashi places the scales in the blood in the parallel case. The short reports leave open whether Maharshal also requires almonds on the side.
-- בעוף גם דרכי משה ובאר היטב נוקטים ״אצלו״ כמו הט״ז. במקרה המקביל רש״י מזכיר קשקשים בתוך הדם. הדיווחים המקוצרים משאירים פתוחה את השאלה אם המהרש״ל דורש שקדים גם בצד.
-- Darkhei Moshe, Yoreh De'ah 66:9:1
-- Rashi on Keritot 21b:17:1
-- Ba'er Hetev on Shulchan Arukh, Yoreh De'ah 87:6
-- Jerusalem 5718 · YD II, p. 378, Taz 87:4, upper left · PDF 112
-- Jerusalem 5718 · YD II, 66:9, upper center · PDF 13
-- Rema refers to the printed fish-blood rule, where scales in the liquid suffice. In discussing legumes R. Uziel expressly cites Rema on beef and takes any recognizable sign to suffice. On that reading, also supported by R. Nissim’s tentative explanation, visible almonds in the milk alone qualify. Rema does not expressly compare placements.
-- הרמ״א מפנה לדין דם דגים שבדפוס, שבו די בקשקשים בתוך הנוזל. בדיונו בקטניות הרב עוזיאל מצטט במפורש את הרמ״א בבשר בהמה ומסיק שדי בכל סימן היכר. לפי קריאה זו, הנתמכת גם בהצעת ר׳ נסים, די בשקדים גלויים בחלב לבדם. הרמ״א אינו משווה במפורש בין מקומות ההנחה.
-- Rashi on Keritot 21b:17:1
-- Mishpetei Uziel, Volume I, Orach Chayim 17:7
-- Jerusalem 5718 · YD II, 66:9, upper center · PDF 13
-- Pitchei Teshuva reads Taz’s concession as covering beef too. In print the concession addresses an arrangement already made or inability to place almonds. It does not settle the preferred placement when both options are available. R. Uziel names Rema here.
-- פתחי תשובה מבין שהקלת הט״ז חלה גם בבשר בהמה. בדפוס הט״ז מקל בדיעבד או כשאי אפשר להניח שקדים. אין בכך הכרעה היכן להניחם לכתחילה כששתי האפשרויות זמינות. הרב עוזיאל מזכיר כאן את הרמ״א.
-- Mishpetei Uziel, Volume I, Orach Chayim 17:7
-- Pitchei Teshuva on Shulchan Arukh, Yoreh De'ah 87:10
-- Jerusalem 5718 · YD II, p. 378, Taz 87:4, left, conclusion · PDF 112
theorem furtherReview :
    (run 4)[0]? = some .no ∧
    (run 5)[0]? = some .no ∧
    (run 4)[1]? = some .yes ∧
    (run 4)[2]? = some .yes := by decide

-- Third review. Checks use current answers. Inferences for study only.
-- In the fish example Maharshal explicitly allows scales inside or alongside. Be’er Sheva uses that example to justify a visible topping on bread. Neither passage attributes a rule about almonds inside beef dishes to Maharshal. His report in Taz concerns poultry.
-- בדוגמת הדגים המהרש״ל מתיר במפורש קשקשים בפנים או בצד. באר שבע לומד ממנה על סימן גלוי מעל הפת. אין באלה ייחוס למהרש״ל של דין שקדים בפנים בבשר בהמה. הדיווח בט״ז מתייחס לעוף.
-- Be'er Sheva 32:14
-- Kaf HaChayim on Shulchan Arukh, Yoreh De'ah 87:25:1
-- Yam Shel Shlomo, Fürth · Chullin 8:52, 73a, upper right, fish scales
-- Jerusalem 5718 · YD II, p. 378, Taz 87:5, left, poultry concern · PDF 112
-- Taz §5 quotes Maharshal’s special fear that diners will think poultry with milk is permitted. Be’er Sheva likewise sees added risk with poultry. This could explain why the fish alternative becomes a conjunction in the chicken passage, but neither report says the added risk requires two placements.
-- הט״ז בס״ק ה מביא מהמהרש״ל חשש מיוחד שיחשבו שעוף בחלב מותר. גם באר שבע מחמיר בחשש בעוף. ייתכן שבכך מוסבר המעבר מ״או״ בדגים לוי״ו החיבור בתרנגולת, אך אין כאן קביעה שהחשש הנוסף מצריך שני מקומות.
-- Turei Zahav on Shulchan Arukh, Yoreh De'ah 87:5
-- Be'er Sheva 17:3
-- Kaf HaChayim on Shulchan Arukh, Yoreh De'ah 87:25:1
-- Yam Shel Shlomo, Fürth · Chullin 8:52, 73a, upper right, fish scales
-- Jerusalem 5718 · YD II, p. 378, Taz 87:5, left, poultry concern · PDF 112
-- Taz endorses Rema in §4. In §5 he restates the preferred practice as putting almonds “there”. Taking this as the same recognizable sign already accepted for Rema, we infer that visible almonds in the milk suffice for beef. Peri Megadim proposes the rim to explain how one might mark the cooking pot. “There” alone leaves placement ambiguous.
-- הט״ז מסכים לדברי הרמ״א בס״ק ד. בס״ק ה הוא חוזר על הדרישה לכתחילה בלשון ״להניח שם שקדים״. אם זה אותו היכר שקיבלנו בקריאת הרמ״א, אנו מסיקים שדי בבשר בהמה בשקדים גלויים בתוך החלב. הפרי מגדים מציע את השפה כדי להסביר כיצד יסמנו את סיר הבישול. המילה ״שם״ לבדה אינה קובעת היכן.
-- Turei Zahav on Shulchan Arukh, Yoreh De'ah 87:5
-- Peri Megadim on Yoreh De'ah, Siftei Da'at 87:7:1
-- Jerusalem 5718 · YD II, p. 378, Taz 87:4, left, approval of Rema · PDF 112
-- Jerusalem 5718 · YD II, p. 378, Taz 87:5, left, almond milk · PDF 112
theorem thirdReview :
    (run 4)[0]? = some .no ∧
    (run 5)[0]? = some .no ∧
    (run 4)[2]? = some .yes := by decide

-- Fourth review. Checks use current answers. Inferences for study only.
-- Maharshal singles out a greater risk with poultry. Yad Avraham extends the beef precaution to similar-looking game. That argues for a sign where appearances coincide, yet gives no reason to transfer the exact placement from chicken to beef.
-- המהרש״ל מייחד חשש יתר לעוף. יד אברהם מרחיב את הזהירות בבשר בהמה לחיה מפני הדמיון. יש בכך יסוד להיכר כשיש דמיון במראה, אך אין יסוד להעתקת מיקום השקדים דווקא מתרנגולת לבהמה.
-- Arukh HaShulchan distinguishes serving from cooking. Be’er Sheva warns that a diner may mistake one for the other. Neither specifies Maharshal’s placement for beef.
-- ערוך השולחן מבחין בין הגשה לבישול ובאר שבע חושש שהרואה יחליף ביניהם. שניהם אינם מפרשים היכן מניחים את השקדים בבהמה למהרש״ל.
-- Yad Avraham on Shulchan Arukh, Yoreh Deah 87:5
-- Be'er Sheva 17:5
-- Yam Shel Shlomo, Fürth · Chullin 8:52, 73a, upper right, closing rationale
-- Arukh HaShulchan · YD 87:16, I, p. 55, left, preparation · PDF 405
-- R. Nissim rejects a label on a container left behind when the drink is served. Visible almonds in the milk survive that test. Peri Megadim still recommends placing almonds alongside at a banquet. Neither test resolves whether Taz’s report preserves both placements in Maharshal’s chicken passage.
-- רבי יצחק נסים דוחה כיתוב על אריזה שאינה מוגשת עם המשקה. שקדים גלויים בחלב עוברים מבחן זה. הפרי מגדים עדיין ממליץ בסעודה גדולה להניח שקדים אצלו. לא נתברר אם לשון הט״ז משמרת את שני המקומות שבגוף דברי המהרש״ל בתרנגולת.
-- Yad Ephraim reports distinctive serving dishes as an even stronger sign in another setting. That tests visibility without deciding whether Maharshal requires a second sign.
-- יד אפרים מביא כלים מיוחדים כהיכר חזק יותר בהגשה אחרת. זה מבחן לנראות שאינו מכריע אם המהרש״ל מצריך סימן נוסף.
-- Yad Ephraim on Shulchan Arukh, Yoreh De'ah 87:4
-- LaKelal VeLaPerat, Volume II, 16 Kashrut 13:9
-- Peri Megadim on Yoreh De'ah, Siftei Da'at 87:6:1
-- Yam Shel Shlomo, Fürth · Chullin 8:52, 73a, upper right, closing rationale
theorem fourthReview :
    (run 4)[0]? = some .no ∧
    (run 5)[0]? = some .no := by decide

-- Fifth review. Checks use current answers. Inferences for study only.
-- In §100 Maharshal treats poultry with milk as a Torah prohibition too. But §52 singles out an extra risk of error with poultry, and his rim instruction in §102 again names chicken. Shakh distinguishes serving from cooking. Rabbeinu Gershom’s scales in the blood and Rav Pealim’s raisins in water support an internal sign without fixing Maharshal’s rule for beef.
-- בסימן ק המהרש״ל רואה גם בעוף בחלב איסור תורה. אך בסימן נב הוא מייחד חשש נוסף לטעות בעוף, ובסימן קב הוא מזכיר שוב תרנגולת בהוראה להניח בשפה. הש״ך מבחין בין הגשה לבישול. הקשקשים בדם אצל רבנו גרשום והצימוקים במים אצל רב פעלים תומכים בהיכר בפנים בלי להכריע את דין הבהמה למהרש״ל.
-- The common prohibition favors one rule. The extra concern about poultry could explain a stricter display there alone. Neither passage states where almonds must go with beef.
-- האיסור המשותף תומך בכלל אחיד. החשש הנוסף בעוף עשוי להסביר דרישת היכר מחמירה דווקא בו. בשני הקטעים לא פורש היכן להניח שקדים בבשר בהמה.
-- Rabbeinu Gershom on Keritot 21b:13
-- Responsa Rav Pealim, Volume III, Orach Chayim 11:3
-- Siftei Kohen on Shulchan Arukh, Yoreh De'ah 87:7:1
-- Arukh HaShulchan, Yoreh De'ah 87:16
-- Yam shel Shelomoh on Chullin 8:52:2
-- Yam shel Shelomoh on Chullin 8:102:2
-- Yam shel Shelomoh on Chullin 8:100:2
-- Arukh HaShulchan · YD 87:16, I, p. 55, left, serving beef · PDF 405
-- Yam Shel Shlomo, Fürth · Chullin 8:52, 73a, upper right, closing rationale
-- Yam Shel Shlomo, Fürth · Chullin 8:102, 84b, left, closing reference to §52
-- For chicken we read Taz’s short report through Maharshal’s own restatement. The heading of §52 gives alternatives and the body uses a conjunction. In the Fürth print §102 explicitly refers back to §52 and requires almonds on the rim of the bowl. The Stettin text agrees. We infer that almonds inside alone fail this test.
-- בתרנגולת אנו קוראים את קיצור הט״ז לפי דברי המהרש״ל עצמו במקום אחר. בכותרת סימן נב נאמר ״או״ ובגוף הסימן וי״ו החיבור. בדפוס פיורדא בסימן קב המהרש״ל מפנה במפורש לסימן נב ומצריך שקדים בשפת הקערה. כך גם בנוסח שטטין. מכאן הסקנו ששקדים בפנים בלבד אינם מספיקים.
-- Bach’s “there” and Rav Pealim’s analogy leave room for an internal sign. Although §52 points forward to §101, the explicit return reference is in §102 and specifies the rim.
-- לשון ״שם״ בב״ח ומשלו של רב פעלים משאירים מקום להיכר בפנים. אף שסימן נב מפנה קדימה לסימן קא, ההפניה המפורשת בחזרה נמצאת בסימן קב ומציינת את שפת הקערה.
-- Responsa Rav Pealim, Volume III, Orach Chayim 11:3
-- Bach, Yoreh De'ah 87:4:1
-- Yam shel Shelomoh on Chullin 8:52:1
-- Yam shel Shelomoh on Chullin 8:52:2
-- Yam shel Shelomoh on Chullin 8:102:2
-- Yam Shel Shlomo, Fürth · Chullin 8:52, 73a, upper right, closing rationale
-- Jerusalem 5718 · YD II, Shakh 87:6, right, Purim setting · PDF 112
-- Yam Shel Shlomo, Fürth · Chullin 8:102, 84b, left, closing reference to §52
theorem fifthReview :
    (run 4)[0]? = some .no ∧
    (run 5)[0]? = some .no := by decide

-- Sixth review. Checks use current answers. Inferences for study only.
-- Shakh reports Maharshal’s display, then adds in print that Be’er Sheva ruled likewise. Be’er Sheva §17 argues separately for caution with poultry, yet as Mishneh LaMelech quotes him, the same rim requirement applies all the more to beef. Yad Ephraim describes the stricter practice as using the rim “even for poultry”. Reading Shakh’s comparison as covering placement, we apply Maharshal’s §102 rim rule to beef too. Visible almonds in the milk alone fall short.
-- הש״ך מביא את תיאור ההיכר של המהרש״ל ומוסיף בדפוס שכך פסק גם באר שבע. באר שבע בסימן יז מנמק בנפרד את החשש בעוף, ובכל זאת, כפי שמצטטו המשנה למלך, אותה דרישה להניח בשפה חלה כל שכן בבהמה. יד אפרים מתאר את מנהג המחמירים להניח בשפה ״אפילו בבשר עוף״. בקריאה שלפיה השוואת הש״ך כוללת את מקום ההנחה, אנו מחילים את דין השפה של המהרש״ל בסימן קב גם על בהמה. שקדים גלויים בחלב לבדם אינם מספיקים.
-- Shakh could mean only that both require a sign. Maharshal counts poultry too as a Torah prohibition in §100, yet §52 singles it out for special concern. He never expressly places almonds for beef.
-- ייתכן שהש״ך משווה רק בעצם הצורך בהיכר. בסימן ק המהרש״ל רואה גם בעוף איסור תורה, אך בסימן נב הוא מייחד לעוף חשש נוסף. אין בדבריו הוראת מיקום מפורשת בבהמה.
-- Yad Ephraim on Shulchan Arukh, Yoreh De'ah 87:23
-- Mishneh LaMelech on Mishneh Torah, Forbidden Foods 6:1:1
-- Be'er Sheva 17:4
-- Jerusalem 5718 · YD II, Shakh 87:6, right, addendum after Maharshal · PDF 112
-- Yam Shel Shlomo, Fürth · Chullin 8:100, 84a, lower left, heading
theorem sixthReview :
    (run 4)[0]? = some .no := by decide

theorem checked : certificate 3 run
    [[.no, .no, .yes, .no, .no],
     [.no, .yes, .yes, .no, .no],
     [.yes, .yes, .yes, .yes, .no],
     [.yes, .yes, .yes, .yes, .no],
     [.no, .yes, .yes, .no, .yes],
     [.no, .yes, .yes, .no, .no],
     [.yes, .yes, .yes, .yes, .yes],
     [.yes, .yes, .yes, .yes, .yes]]
    true [0, 1, 2, 3, 4, 5, 2, 3] = true := by decide

end Machloket.yd_87_3

namespace Machloket.yd_87_3

/- Yam Shel Shlomo, Chullin 8:52, fol. 73a. Compare the printed heading
   (בתוכן או בצידן) with the conjunction in the body (בתוכן ובצידן).
   These are two readings of a poultry example. They do not decide who
   supplied the heading or what Taz intended by his shorter report. -/

def heading (rim inside : Bool) : Answer :=
  if rim || inside then .yes else .no

def conjunction (rim inside : Bool) : Answer :=
  if rim && inside then .yes else .no

theorem onePlacementSeparates (rim inside : Bool) :
    (heading rim inside ≠ conjunction rim inside ↔ rim ≠ inside) ∧
    position4 true rim inside = conjunction rim inside := by
  cases rim <;> cases inside <;> decide

/-- In 8:102 Maharshal revisits the chicken example of 8:52 and names
    the rim. That reference directly concerns poultry. With almonds only
    at the rim this reading also differs from requiring both places. -/
theorem rimReading (rim inside : Bool) :
    position0 true rim inside = (if rim then .yes else .no) ∧
    (position0 true rim inside ≠ heading rim inside ↔ rim = false ∧ inside = true) ∧
    (position0 true rim inside ≠ conjunction rim inside ↔ rim = true ∧ inside = false) := by
  cases rim <;> cases inside <;> decide

/-- Conditional on reading Shakh’s comparison to Be’er Sheva as including
    placement, the rim determines the result for both meats. -/
theorem sharedRim (poultry rim inside : Bool) :
    position0 poultry rim inside = (if rim then .yes else .no) := by
  cases poultry <;> cases rim <;> cases inside <;> decide

theorem insideOnly :
    position0 true false true = .no ∧ position0 false false true = .no ∧
    heading false true = .yes ∧ conjunction false true = .no := by decide

end Machloket.yd_87_3
