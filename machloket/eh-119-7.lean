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

namespace Machloket.eh_119_7

-- After she remarries, is there clear permission for the town’s only two Jewish households to live this way? / לאחר שנישאה לאחר, האם יש היתר ברור לשתי המשפחות היהודיות היחידות בעיירה לגור כך?
-- For the distant homes assume a public road between them. In this model suspicion comes only from repeated business visits to the new husband. If its basis is unknown or independently supported, the permission remains open. Chelkat Mechokek’s caution falls short of an absolute ban. / בבתים מרוחקים מניחים שרשות הרבים מפרידה ביניהם. במודל החשד נובע רק מביקורי מסחר חוזרים אצל הבעל השני. אם מקור החשד אינו ידוע או שיש לו ביסוס נוסף, שאלת ההיתר נשארת פתוחה. הסתייגות החלקת מחוקק אינה איסור מוחלט.
-- f0 = Distant houses as in the responsum instead of one courtyard / בתים מרוחקים כבתשובה במקום חצר משותפת
-- f1 = There is already suspicion about the former spouses / כבר יש חשד בנוגע לבני הזוג לשעבר

-- Terumat HaDeshen / תרומת הדשן (direct) · Terumat HaDeshen, Part I 243
-- יראה דאין איסור בדבר במה שהם דרים בעניין זה
def position0 (f0 _f1 : Bool) : Answer :=
  (if f0 then .yes else .no)

-- Chelkat Mechokek / חלקת מחוקק (direct) · Chelkat Mechokek 119:21
-- נראה דאין להקל בפשיטות בזה
def position1 (_f0 _f1 : Bool) : Answer :=
  .no

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

-- First review. Checks use current answers. Inferences for study only.
-- Chelkat Mechokek questions the residence arrangement at §21 yet accepts the proof for occasional visits at §24. Taz worries about private signals during visits. The printed Arukh HaShulchan distinguishes occasional entry from lingering. In another case Rivash separately weighs public access and actual familiarity. None extends Terumat HaDeshen’s permission for distant homes to a couple already under suspicion.
-- החלקת מחוקק מפקפק בהיתר המגורים בס״ק כא אך מקבל את הראיה לביקור אקראי בס״ק כד. הט״ז חושש לרמיזות בביקור. ערוך השולחן הנדפס מבחין בין כניסה אקראית לשהייה. במקרה אחר הריב״ש שוקל בנפרד מעבר רבים וקרבה בפועל. אין מכאן ראיה שתרומת הדשן התיר מגורים בבתים רחוקים כשכבר יצא חשד על בני הזוג.
-- Chelkat Mechokek 119:24
-- Turei Zahav on Shulchan Arukh, Even HaEzer 119:19
-- Teshuvot HaRivash 360:3
-- Teshuvot HaRivash 360:4
-- Arukh HaShulchan · EH 119:31, p. 7, left · PDF 380
theorem reviewedAnswers :
    (run 3)[0]? = some .yes := by decide

-- Further review. Checks use current answers. Inferences for study only.
-- In the very next responsum Terumat HaDeshen treats defiance of a husband’s specific warning as evidence of greater risk in seclusion. Rumor alone establishes neither warning nor defiance. Beit Yosef and B’Mareh HaBazak discuss visits. Arukh HaShulchan qualifies his general permission for a public passage in the next printed paragraph. Where only these two households are Jewish, crossing the street must be conspicuous. These distinctions leave Terumat HaDeshen’s view of residence under suspicion open.
-- בתשובה הסמוכה תרומת הדשן מחמיר בייחוד כשהאישה עברה על קינוי מפורש של בעלה. רינון לבדו אינו מעיד על קינוי או על הפרתו. הבית יוסף ובמראה הבזק דנים בביקורים. בסעיף הבא בדפוס ערוך השולחן מסייג את ההיתר במבוי מפולש. כשאין יהודים מלבדם נדרשת חצייה ניכרת של הרחוב. אין מכאן הכרעה בדעת תרומת הדשן על מגורים כשכבר יש חשד.
-- Terumat HaDeshen, Part I 244:2
-- Beit Yosef, Even HaEzer 119:18:1
-- B'Mareh HaBazak Volume IX 45:8
-- Arukh HaShulchan, Even HaEzer 119:27
-- Arukh HaShulchan · EH 119:28, p. 7, lower right, crossing the street · PDF 380
theorem furtherReview :
    (run 3)[0]? = some .yes := by decide

-- Third review. Checks use current answers. Inferences for study only.
-- Yam shel Shelomoh quotes Terumat HaDeshen’s permission for distant homes without mentioning prior suspicion. Rashi explains the ordinary concern about familiar signals. Chatam Sofer distinguishes nearby homes, and the printed Arukh HaShulchan discusses how remarriage affects the required distance. Whether Terumat HaDeshen still permits these two Jewish households to stay far apart in town when the former spouses are already under suspicion remains open.
-- ים של שלמה מביא את היתר תרומת הדשן לבתים רחוקים בלי להזכיר חשד קודם. רש״י מסביר את החשש הרגיל מהיכרות ברמזים. החתם סופר מבחין בקירוב בתים וערוך השולחן בדפוס דן בהשפעת נישואיה על המרחק הנדרש. לא הוכרע אם תרומת הדשן מתיר לשתי המשפחות היהודיות היחידות לדור במרחק בעיר גם כשכבר יש חשד בין הגרושים.
-- Yam shel Shelomoh on Ketubot 2:53:1
-- Responsa Chatam Sofer, Even HaEzer 2:124:8
-- Rashi on Ketubot 27b:20:1
-- Arukh HaShulchan, Even HaEzer 119:25
-- Arukh HaShulchan · EH 119:26, p. 6, lower left · PDF 379
theorem thirdReview :
    (run 3)[0]? = some .yes := by decide

-- Fourth review. Checks use current answers. Inferences for study only.
-- In §222 Terumat HaDeshen seeks another authority’s assent before permitting a wife to remain with her husband after serious allegations. In §209 he treats established misconduct as relevant to intent. Neither case specifies what mere suspicion changes for two distant households. Ba’er Hetev reports Chelkat Mechokek’s caution.
-- בפסקים וכתבים רכב תרומת הדשן מתנה את הסכמתו להתיר אישה לבעלה אחרי האשמות חמורות בהסכמת חכם נוסף. בסימן רט הוא מתחשב בפריצות מוכחת בבירור הכוונה. אין משם שיעור להשפעת חשד בלבד על מגורים בשני בתים רחוקים. באר היטב מביא את הסתייגות החלקת מחוקק.
-- The printed Arukh HaShulchan resists extending the restriction to a marriage between their children, where the concern is future contact. That leaves prior suspicion untested.
-- ערוך השולחן בדפוס אינו מרחיב את הגזרה לנישואי ילדיהם מחשש לקשר עתידי. שאלת החשד הקודם נשארת פתוחה.
-- Terumat HaDeshen, Part II 222:1
-- Terumat HaDeshen, Part I 209:2
-- Ba'er Hetev on Shulchan Arukh, Even HaEzer 119:14
-- Arukh HaShulchan, Even HaEzer 119:29
-- Arukh HaShulchan · EH 119:29, p. 7, top left · PDF 380
theorem fourthReview :
    (run 3)[0]? = some .yes := by decide

-- Fifth review. Checks use current answers. Inferences for study only.
-- The Venice index highlights two Jewish households and entry into the other home. Tosafot distinguish the distance standard from the small-village exception based on likely visits. Terumat HaDeshen’s separate ruling on witnesses to seclusion already presumes familiarity after marriage. Suspicion adds a fact beyond that ordinary familiarity.
-- המפתח בדפוס ונציה מבליט את מיעוט היהודים ואת הכניסה לבית האחר. תוספות מבחינים בין שיעור המרחק לחריג בכפר קטן המבוסס על תדירות הביקורים. בפסקים וכתבים תרומת הדשן מניח לעניין עדי ייחוד שלבו גס בגרושתו מן הנישואין. חשד מוסיף פרט על הקִרבה הרגילה הזאת.
-- If distance alone controlled, permission would persist. If suspicion indicated more frequent contact, the village rationale might apply. The index records no test for suspicion.
-- אם המרחק לבדו קובע, ההיתר יעמוד בעינו. אם החשד מעיד על קשר תכוף יותר, ייתכן שיחול טעם הכפר. במפתח אין מבחן לחשד.
-- Tosafot on Ketubot 28a:1:1
-- Tosafot on Ketubot 28a:1:2
-- Terumat HaDeshen, Part II 37:1
-- Terumat HaDeshen · Venice 1519, index to §243, lower right · HebrewBooks 11932, p. 118
theorem fifthReview :
    (run 3)[0]? = some .yes := by decide

-- Sixth review. Checks use current answers. Inferences for study only.
-- The Venice text of §243 permits residence across a public road. Arukh HaShulchan explains Rema’s rule by the visibility of crossing it. In §222 Terumat HaDeshen discounts a rumor after marriage when deciding whether she may remain married. Yet because the public took the prohibition for granted, he withholds permission unless another authority expressly agrees. In §226 he rejects mere hearsay about betrothal. Neither sets the threshold for keeping former spouses apart.
-- בדפוס ונציה בסימן רמג מותר לגור משני צדי רשות הרבים. ערוך השולחן מסביר את דברי הרמ״א בכך שהחצייה ניכרת לעוברים ושבים. בפסקים וכתבים רכב תרומת הדשן דוחה קול שלאחר הנישואין לעניין איסורה על בעלה. מאחר שבעיני הציבור כבר הוחזקה באיסור הוא מתנה את ההיתר בהסכמה מפורשת של חכם נוסף. ברכו אינו חושש לקול הברה על קידושין. אין בדבריו שיעור לחשד המחייב הרחקה בין גרושים.
-- If the suspicion arose solely from permitted business visits to the new husband, Rema’s treatment of discredited testimony favors permission by analogy. The Gra reports a challenge to the proof for visits. If the report instead indicates frequent contact, distance may offer little protection. The Lean download tests both readings. They agree on every other setting.
-- אם החשד נבע רק מביקורי מסחר מותרים אצל הבעל השני, יש מקום להקל בהיקש לדברי הרמ״א על קול שמקורו בעדויות חסרות תוקף. הגר״א מביא פקפוק אף בראיה להיתר הביקורים. אם החשד מעיד על קשר תכוף, ייתכן שאין די במרחק. בקובץ Lean נבדקות שתי הקריאות. הן מסכימות בכל שאר המצבים.
-- Shulchan Arukh, Even HaEzer 119:7
-- Arukh HaShulchan, Even HaEzer 119:28
-- Beur HaGra on Shulchan Arukh, Even HaEzer 119:20
-- Terumat HaDeshen, Part II 226:1
-- Responsa of Rema 12:4
-- Terumat HaDeshen · Venice 1519, §243, left column · HebrewBooks 11932, p. 272
-- Pesakim u-Ketavim · Venice 1519, §222, right column · HebrewBooks 11932, p. 80
-- Pesakim u-Ketavim · Venice 1519, §226, right column · HebrewBooks 11932, p. 83
theorem sixthReview :
    (run 3)[0]? = some .yes := by decide

-- Seventh review. Checks use current answers. Inferences for study only.
-- R. Azaria Ariel · Communication between former spouses, closing discussion
-- הרב עזריה אריאל · תקשורת בין גרושים, בסוף התשובה
-- גם ראיית התרומת הדשן מפסחים קי ע״ב היא לגבי מצב תדיר
-- https://www.yeshiva.org.il/ask/106029
-- Yes, if the suspicion rests solely on the business visits already described in §243. The two homes are distant, with a public road between them. Reuven repeatedly visits Shimon, the new husband. The question says one or two hours and the reply says two or three. Terumat HaDeshen distinguishes these visits from dealings with the former wife herself. We infer that an accusation based on the same visits adds no new obstacle to residence. He never expressly rules on prior suspicion.
-- כן, אם החשד נובע רק מביקורי המסחר שכבר תוארו בסימן רמג. הבתים מרוחקים ורשות הרבים מפרידה ביניהם. ראובן נכנס פעמים רבות אל שמעון, הבעל השני. בשאלה נאמר שעה או שעתיים ובתשובה שעתיים או שלוש. תרומת הדשן מבדיל בין ביקורים אלו לבין משא ומתן עם הגרושה עצמה. אנו מסיקים שרינון הנובע מאותם ביקורים אינו מוסיף מניעה למגורים. המחבר לא פסק במפורש במקרה של חשד קודם.
-- Venice · Both title pages, §§242–244 and Pesakim §209 (PDF)
-- ונציה · שני השערים, סימנים רמב–רמד ופסקים סימן רט (PDF)
-- https://matanpaul.github.io/lean-shulchan-aruch/terumat-hadeshen-venice.pdf
-- R. Ariel notes that the visits in Pesachim were daily. Rashbam places them in a shop, weakening the analogy to a private house. The public road is a separate ground for residence. Chelkat Mechokek §21 cautions even about slight suspicion. His §25 accepts a charitable explanation for a gift to a former wife, while the Gra stresses the challenge to the contact itself. Neither settles this housing case.
-- הרב אריאל מציין שבפסחים הביקורים היו בכל יום. הרשב״ם ממקם אותם בחנות, ולכן ההשוואה לבית פרטי חלשה יותר. רשות הרבים היא נימוק נפרד לעניין המגורים. החלקת מחוקק בס״ק כא חושש אפילו לקצת רינון. בס״ק כה הוא מקבל הסבר של צדקה למתן כסף לגרושה, ואילו הגר״א מדגיש את השאלה על עצם המגע. מכאן אין הכרעה בדין המגורים.
-- §242 concerns loss of a ketubah. §244 concerns defying a specific warning. In II §209 the judge has grounds to believe an accusation. Ritva discusses sanctions, and Meiri addresses a marriage after seclusion. None sets the threshold for this housing restriction.
-- סימן רמב עוסק בהפסד כתובה ורמד בעבירה על קינוי מפורש. בפסקים רט יש לדיין יסוד להאמין לטענה. הריטב״א דן בענישה והמאירי בקיום הנישואין לאחר ייחוד. אין בהם קביעת סף לחשד בדין המגורים.
-- Shevut Yaakov I §96 distinguishes entry from seclusion in another case. At a brit, Shoel VeNishal I EH §36 distinguishes entry from direct dealings but upholds the mother’s refusal. B’Mareh HaBazak IX §45 cautions that even necessary contact about children can look social.
-- שבות יעקב א צו מבדיל במקרה אחר בין כניסה לייחוד. בעניין ברית מילה שואל ונשאל א אה״ע לו מבחין בין כניסה למשא ומתן ישיר, ובכל זאת מקבל את התנגדות האם. במראה הבזק ט מה מזהירים שגם מפגש נחוץ בעניין הילדים עלול להיראות חברתי.
-- Terumat HaDeshen, Part I 243:1
-- Terumat HaDeshen, Part I 243:2
-- Terumat HaDeshen, Part I 242:2
-- Terumat HaDeshen, Part II 209:1
-- Ritva on Kiddushin 81a:3
-- Meiri on Kiddushin 81a:3
-- Rashbam on Pesachim 110b:7:2
-- Turei Zahav on Shulchan Arukh, Even HaEzer 119:16
-- Chelkat Mechokek 119:25
-- Etz Yosef on Vayikra Rabbah 34:14:26
-- Beur HaGra on Shulchan Arukh, Even HaEzer 119:23
-- Turei Zahav on Shulchan Arukh, Even HaEzer 22:8
-- Chelkat Mechokek 22:13
-- B'Mareh HaBazak Volume IX 45:6
-- B'Mareh HaBazak Volume IX 45:7
-- Terumat HaDeshen · Venice, Bomberg, title page · HebrewBooks 11932, p. 107
-- Terumat HaDeshen · Venice 1519, §243, question and answer, left · HebrewBooks 11932, p. 272
-- Terumat HaDeshen · Venice 1519, §243, lower left, direct dealings · HebrewBooks 11932, p. 272
-- Terumat HaDeshen · Venice 1519, end of §242, upper left · HebrewBooks 11932, p. 272
-- Terumat HaDeshen · Venice 1519, §244, upper right · HebrewBooks 11932, p. 273
-- Pesakim u-Ketavim · Venice, title page · HebrewBooks 11932, p. 1
-- Pesakim u-Ketavim · Venice 1519, §209, right column · HebrewBooks 11932, p. 69
-- Chelkat Mechokek · Kraków 1669, EH 119:21, left column · HebrewBooks 43206, p. 208
-- Chelkat Mechokek · Kraków 1669, EH 119:25, left column · HebrewBooks 43206, p. 208
-- Vayikra Rabbah · Lemberg 1874, §34, left column · HebrewBooks 37459, p. 102
-- Shoel VeNishal · Djerba 5712, I EH §36, first paragraph of answer · HebrewBooks 1903, p. 290
-- Shevut Yaakov · Halle, I §96, fol. 35a, right column · HebrewBooks 19534, p. 71
-- Shevut Yaakov · Halle, title page · HebrewBooks 19534, p. 1
theorem seventhReview :
    (run 3)[0]? = some .yes := by decide

theorem checked : certificate 2 run
    [[.no, .no],
     [.yes, .no],
     [.no, .no],
     [.yes, .no]]
    true [1, 1, 3, 3] = true := by decide

end Machloket.eh_119_7

namespace Machloket.eh_119_7

/- The sixth review left the source of suspicion unspecified. The seventh
   tests one narrower reading. A report adds no independent fact when it
   concerns only §243's business visits to the second husband. -/
inductive Basis where
  | visitsOnly | unspecified | independentConcern | directBusiness

/-- Clear permission for the homes alone under the proposed reading.
    Even direct business does not by itself decide a separate housing question. -/
def homes (distant suspicion : Bool) (basis : Basis) : Answer :=
  if !distant then .no
  else if !suspicion then .yes
  else match basis with
    | .visitsOnly => .yes
    | _ => .unknown

/-- Test the dealings separately. The reported visits are with the new husband. -/
def dealings (basis : Basis) : Answer :=
  match basis with
  | .visitsOnly => .yes
  | .directBusiness => .no
  | _ => .unknown

def sixth (distant suspicion : Bool) : Answer :=
  if distant then (if suspicion then .unknown else .yes) else .no

theorem preservesSixth (d s : Bool) :
    homes d s .unspecified = sixth d s ∧
    homes d s .visitsOnly = position0 d s ∧
    (position0 d s ≠ sixth d s ↔ d = true ∧ s = true) := by
  cases d <;> cases s <;> decide

theorem scope :
    homes true true .visitsOnly = .yes ∧
    homes true true .independentConcern = .unknown ∧
    homes true true .directBusiness = .unknown ∧
    dealings .directBusiness = .no ∧ dealings .visitsOnly = .yes ∧
    run 3 = [.yes, .no] := by decide

/-- Without the new premise both possible completions are still distinguishable. -/
theorem alternative :
    homes true true .unspecified = .unknown ∧
    opposition ((run 3).set 0 .yes) = true ∧
    opposition ((run 3).set 0 .no) = false := by decide

end Machloket.eh_119_7
