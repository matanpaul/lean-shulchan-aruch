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
-- Chelkat Mechokek challenges straightforward permission even for distant homes, especially with suspicion. His caution does not establish a categorical ban. Separate entrances are untested. / חלקת מחוקק מפקפק בהיתר פשוט אף בבתים מרוחקים, בייחוד כשיש חשד. פקפוקו אינו קובע איסור מוחלט. אין כאן הכרעה על כניסות נפרדות.
-- f0 = Distant houses as in the responsum instead of one courtyard / בתים מרוחקים כבתשובה במקום חצר משותפת
-- f1 = There is already suspicion about the former spouses / כבר יש חשד בנוגע לבני הזוג לשעבר

-- Terumat HaDeshen / תרומת הדשן (direct) · Terumat HaDeshen, Part I 243
-- יראה דאין איסור בדבר במה שהם דרים בעניין זה
def position0 (f0 f1 : Bool) : Answer :=
  (if f0 then (if f1 then .unknown else .yes) else .no)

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
    (run 3)[0]? = some .unknown := by decide

-- Further review. Checks use current answers. Inferences for study only.
-- In the very next responsum Terumat HaDeshen treats defiance of a husband’s specific warning as evidence of greater risk in seclusion. Rumor alone establishes neither warning nor defiance. Beit Yosef and B’Mareh HaBazak discuss visits. Arukh HaShulchan qualifies his general permission for a public passage in the next printed paragraph. Where only these two households are Jewish, crossing the street must be conspicuous. These distinctions leave Terumat HaDeshen’s view of residence under suspicion open.
-- בתשובה הסמוכה תרומת הדשן מחמיר בייחוד כשהאישה עברה על קינוי מפורש של בעלה. רינון לבדו אינו מעיד על קינוי או על הפרתו. הבית יוסף ובמראה הבזק דנים בביקורים. בסעיף הבא בדפוס ערוך השולחן מסייג את ההיתר במבוי מפולש. כשאין יהודים מלבדם נדרשת חצייה ניכרת של הרחוב. אין מכאן הכרעה בדעת תרומת הדשן על מגורים כשכבר יש חשד.
-- Terumat HaDeshen, Part I 244:2
-- Beit Yosef, Even HaEzer 119:18:1
-- B'Mareh HaBazak Volume IX 45:8
-- Arukh HaShulchan, Even HaEzer 119:27
-- Arukh HaShulchan · EH 119:28, p. 7, lower right, crossing the street · PDF 380
theorem furtherReview :
    (run 3)[0]? = some .unknown := by decide

-- Third review. Checks use current answers. Inferences for study only.
-- Yam shel Shelomoh quotes Terumat HaDeshen’s permission for distant homes without mentioning prior suspicion. Rashi explains the ordinary concern about familiar signals. Chatam Sofer distinguishes nearby homes, and the printed Arukh HaShulchan discusses how remarriage affects the required distance. Whether Terumat HaDeshen still permits these two Jewish households to stay far apart in town when the former spouses are already under suspicion remains open.
-- ים של שלמה מביא את היתר תרומת הדשן לבתים רחוקים בלי להזכיר חשד קודם. רש״י מסביר את החשש הרגיל מהיכרות ברמזים. החתם סופר מבחין בקירוב בתים וערוך השולחן בדפוס דן בהשפעת נישואיה על המרחק הנדרש. לא הוכרע אם תרומת הדשן מתיר לשתי המשפחות היהודיות היחידות לדור במרחק בעיר גם כשכבר יש חשד בין הגרושים.
-- Yam shel Shelomoh on Ketubot 2:53:1
-- Responsa Chatam Sofer, Even HaEzer 2:124:8
-- Rashi on Ketubot 27b:20:1
-- Arukh HaShulchan, Even HaEzer 119:25
-- Arukh HaShulchan · EH 119:26, p. 6, lower left · PDF 379
theorem thirdReview :
    (run 3)[0]? = some .unknown := by decide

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
    (run 3)[0]? = some .unknown := by decide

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
    (run 3)[0]? = some .unknown := by decide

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
    (run 3)[0]? = some .unknown := by decide

-- Hypothetical completions only. Does this row contain opposing answers?
theorem openEffect_0_3 :
    (run 3)[0]? = some .unknown ∧
    opposition ((run 3).set 0 .yes) = true ∧
    opposition ((run 3).set 0 .no) = false := by decide

theorem checked : certificate 2 run
    [[.no, .no],
     [.yes, .no],
     [.no, .no],
     [.unknown, .no]]
    true [1, 1, 1, 1] = true := by decide

end Machloket.eh_119_7

namespace Machloket.eh_119_7

/- Two hypothetical ways to apply the visibility rationale of §243.
   They test what the single suspicion flag leaves unspecified.
   Neither completion is attributed to Terumat HaDeshen.
   A negative answer means no clear permission in this test. -/
def residenceTest (distant suspicion evidenceOfFrequentContact : Bool) : Answer :=
  if distant && !(suspicion && evidenceOfFrequentContact) then .yes else .no

theorem agreesWhereKnown (distant suspicion contact : Bool)
    (known : position0 distant suspicion ≠ .unknown) :
    residenceTest distant suspicion contact = position0 distant suspicion := by
  cases distant <;> cases suspicion <;> cases contact <;> first | rfl | exact absurd rfl known

theorem missingDistinction (distant suspicion : Bool) :
    (residenceTest distant suspicion false ≠ residenceTest distant suspicion true ↔
     position0 distant suspicion = .unknown) := by
  cases distant <;> cases suspicion <;> decide

end Machloket.eh_119_7
