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

/- Separate comparison of preventive distance rules. This does not supply
   an answer in Terumat HaDeshen's name. "yes" concerns geography alone.
   No inference about misconduct, permission to visit or authority to evict. -/
inductive Grounds where
  | indications | courtFindsSeclusion | specificPair

inductive Area where
  | roadOnly | sameNeighborhood | separateWithNoContact

def distanceRule (g : Grounds) (a : Area) : Answer :=
  match g, a with
  | .indications, _ | _, .roadOnly => .unknown
  | _, .sameNeighborhood => .no
  | _, .separateWithNoContact => .yes

def distances : List Answer :=
  [Grounds.indications, .courtFindsSeclusion, .specificPair].flatMap fun g =>
    [Area.roadOnly, .sameNeighborhood, .separateWithNoContact].map (distanceRule g)

theorem roadInsufficient (g : Grounds) :
    distanceRule g .roadOnly = .unknown ∧ homes true true .independentConcern = .unknown := by
  cases g <;> decide

theorem separateQuestions :
    distanceRule .specificPair .separateWithNoContact = .yes ∧
    homes true true .independentConcern = .unknown ∧
    dealings .independentConcern = .unknown := by decide

/-- In Nachalat Avot EH §31, assuming his corroborating circumstances
    and denial, can the man be displaced from the shared neighborhood?
    Bareli's reading permits earlier action when the court finds risk. -/
inductive Tenancy where
  | unexpired | renewal

def displacement : Tenancy → Answer
  | .unexpired => .no
  | .renewal => .yes

theorem leaseBoundary :
    displacement .unexpired = .no ∧ displacement .renewal = .yes := by decide

/- First question: does this precedent direct separate neighborhoods?
   Second question: a different, narrower proposition in each example.
   The complaint rows assume EH 178:20. Its application to former spouses
   is an analogy. No row supplies a new answer for §243. -/
inductive EvidenceCase where
  | pursuit | neighbors | reputation | eyewitness | stigma | retelling | entry
  | lock | bypass | warning | familiarity | meals
  deriving DecidableEq

namespace EvidenceCase

def separation : EvidenceCase → Answer
  | .pursuit | .neighbors | .reputation | .eyewitness => .yes
  | _ => .unknown

def localQuestion : EvidenceCase → Answer
  | .pursuit => .no       -- punish on her statement alone
  | .neighbors => .no     -- compel him to leave on the denied report alone
  | .reputation => .yes   -- compel him when already established as suspect
  | .eyewitness => .yes   -- court acted on one witness in the reported Be’i Chayei case
  | .stigma => .no        -- disputed report suffices for the order in Mayim HaChayim
  | .retelling => .no     -- independent second source
  | .entry => .no         -- compromising on Eiger’s proposed distinction
  | .lock => .no          -- consensus on the lock alone
  | .bypass => .no        -- all crossings must be public
  | .warning => .yes      -- private warning to the husband in OC §35
  | .familiarity => .no   -- new evidence after full marriage
  | .meals => .no         -- meals alone under Maharam Lublin’s reported view

def outcomes (e : EvidenceCase) : List Answer := [e.separation, e.localQuestion]

theorem scopeOfSeparation (e : EvidenceCase) :
    (e.separation = .yes ↔ e = .pursuit ∨ e = .neighbors ∨ e = .reputation ∨ e = .eyewitness) ∧
    e.separation ≠ .no ∧
    homes true true .independentConcern = .unknown := by
  cases e <;> decide

theorem changeInBurden :
    neighbors.separation = reputation.separation ∧
    neighbors.localQuestion = .no ∧ reputation.localQuestion = .yes ∧
    eyewitness.separation = .yes ∧ stigma.separation = .unknown ∧
    warning.localQuestion = .yes ∧ warning.separation = .unknown := by decide

end EvidenceCase

end Machloket.eh_119_7


-- EH 119:7 · Additional grounds for separation. Research inferences only.
-- Do the proposed homes meet the additional separation requirement?
-- האם הבתים המוצעים עומדים בדרישת ההרחקה הנוספת?
-- Independent clues only
-- סימנים עצמאיים בלבד
-- Court finds seclusion
-- לבית הדין נראה שהם מתייחדים
-- Rambam’s rule applies
-- מתקיים דין הנטען ברמב״ם
-- Boundaries unknown
-- רשות הרבים, גבולות לא ידועים
-- Same neighborhood
-- אותה שכונה
-- Separate areas, no contact
-- שכונות ומבואות נפרדים ללא קשר
-- Does a public road still suffice?
-- האם די ברשות הרבים?
-- Terumat HaDeshen §243 allows the two homes on its own facts. Arukh HaShulchan explains that crossing the road would attract attention. In EH 22:4, however, he calls for separation when a court concludes that the pair meet in private, even without witnesses. He names both a courtyard and a neighborhood.
-- תרומת הדשן רמג מתיר את המגורים בנסיבות שנשאל עליהן. ערוך השולחן מסביר שחציית הרחוב ניכרת לעוברים ושבים. באה״ע כב, ד הוא דורש הרחקה כשהדיינים מתרשמים שבני הזוג מתייחדים, גם בלי עדים. הוא מזכיר גם חצר וגם שכונה.
-- If a court finds that private meetings occur despite the crossing, the visibility argument loses its force. Applying that distinction here is our inference. A report with some independent support does not by itself establish that finding.
-- אם נראה לבית הדין שהשניים מתייחדים למרות החצייה הגלויה, נחלש נימוק ההרתעה. החלת ההבחנה כאן היא הסקה שלנו. חיזוק מסוים לדיווח עדיין אינו קביעה כזאת.
-- Shulchan Arukh, Even HaEzer 22:2 · במקום שנראה לבית דין דאיכא למיחש לאיסורא צריך להפרישן
-- Beur HaGra on Shulchan Arukh, Even HaEzer 22:7 · בההיא דדיים אחמתיה ואע"ג שאין עדות
-- Arukh HaShulchan, Even HaEzer 22:4 · מפרישין אותן שלא ידורו בחצר אחת ובשכונה אחת
-- Rema · Kraków 1669, EH 22:2, right column · HebrewBooks 43206, p. 68 · ומ״מ במקום שנראה לבית דין דאיכא למיחש לאיסורא צריך להפרישן
-- Arukh HaShulchan · EH 22:4, upper left · PDF 156 · מפרישין אותן שלא ידורו בחצר אחת ובשכונה אחת
-- Arukh HaShulchan · EH 119:28, right, the visible crossing · PDF 380 · בהכרח שאחד מהם יעבור דרך רוחב רה״ר
-- When the allegation concerns this pair
-- כשהחשד נוגע לשניים האלה
-- Rambam forbids sharing an alley and appearing in her neighborhood when the man is specifically implicated with her. Migdal Oz connects this to compromising conduct and a persistent report. Maggid Mishneh explains the extension to a whole alley. We test that reading only once its premise is met.
-- הרמב״ם אוסר על מי שנטען על ערווה לדור עמה במבוי אחד ולהיראות בשכונתה. מגדל עוז מקשר את הדין לדבר מכוער ולקול שאינו פוסק. המגיד משנה מסביר את הרחבת האיסור לכל המבוי. כאן נבדקת הקריאה רק בהנחה שתנאיה מתקיימים.
-- Raavad questions extending a case involving a mother-in-law to every woman. Former spouses have their own history of familiarity. Even when the homes are sufficiently separate, returning to her neighborhood for visits raises a distinct problem.
-- הראב״ד מערער על הלימוד מחמותו לכל אישה. בין גרושים יש היכרות קודמת משלהם. גם אם הבתים רחוקים דיים, החזרה לשכונתה לשם ביקורים מעוררת שאלה נפרדת.
-- Mishneh Torah, Forbidden Intercourse 2:12 · לא ידור עמה במבוי אחד ולא יראה באותה שכונה
-- Migdal Oz on Mishneh Torah, Forbidden Intercourse 2:12:1 · דמכוער הדבר דאוקימנא בקלא דלא פסיק ולא ידור עמה במבוי
-- Hasagot HaRa'avad on Mishneh Torah, Forbidden Intercourse 2:12:1 · אם אמרו בחמותו דגייסא ביה מחמת בתה יאמרו באשה אחרת
-- Maggid Mishneh on Mishneh Torah, Forbidden Intercourse 2:12:1 · מי שנטען עליה דין הוא לאסרו בכל המבוי
-- Chelkat Mechokek 21:1 · ואם חשוד על אשה פרטית שהי' ערוה לו מתרין בו שלא יעבור על פתח ביתה
-- Maaseh Rokeach on Forbidden Intercourse 2:12:1 · או הכנסה באותה שכונה תאסר אבל העברה על פתח הבית שריא
-- Arukh HaShulchan, Even HaEzer 22:3 · על פתח החשודה מלקין אותו
-- Mishneh Torah · Venice 1550, Issurei Biah 2:12, center · HebrewBooks 11792, p. 179 · לא ידור עמה במבוי אחד ולא יראה באותה שכונה
-- Chelkat Mechokek · Kraków 1669, EH 21:1, lower right · HebrewBooks 43206, p. 67 · מתרין בו שלא יעבור על פתח ביתה
-- Arukh HaShulchan · EH 22:3, lower right, limit on punishment · PDF 156 · מיירי בפנויה
-- What counts as corroboration?
-- מה נחשב סיוע לטענה?
-- In Rivash §265 a witness under oath knew only what the complainant told him. The reply rejects punishment on her statement alone yet recommends no communication and no shared neighborhood. In a separate clause the author considers a man already known for suspect conduct. Arukh HaShulchan says to remove him from her neighborhood in that stronger case.
-- בריב״ש רסה העד נשבע אך ידע רק מה שסיפרה לו המתלוננת. הריב״ש שולל ענישה על סמך דבריה לבדם ובכל זאת ממליץ למנוע דיבור ומגורים בשכונה אחת. בנפרד הוא דן במי שכבר מוחזק כחשוד. במקרה החמור יותר ערוך השולחן כותב להרחיק אותו משכונתה.
-- A second retelling supplies no independent observation. Be’er Mayim Chaim distinguishes an established reputation from ordinary hearsay. The case concerns pursuit of a married woman. It supplies a comparison for preventive action, without establishing guilt or excluding an entire town.
-- עד נוסף החוזר על דבריה אינו עד ראייה. באר מים חיים מבחין בין מי שמוחזק כחשוד לבין שמועה בעלמא. התשובה עוסקת במי שנטען שהוא רודף אחרי אשת איש. אפשר ללמוד ממנה על מניעה בלי להסיק אשמה או הרחקה מכל העיר.
-- Teshuvot HaRivash 265:2 · שלא ידע ולא ראה דבר בכל אלה רק שהיא אמרה לו
-- Teshuvot HaRivash 265:3 · לבל ידבר עמה מטוב ועד רע וכן שלא ידורו בשכונה אחת
-- Beit Yosef, Even HaEzer 22:3 · כתב הריב"ש בסי' רס"ה על אשת איש שטענה על איש אחד
-- Shulchan Arukh, Even HaEzer 178:20 · שלא ידבר עמה כלל ושלא ידורו בשכונה אחת
-- Beur HaGra on Shulchan Arukh, Even HaEzer 178:24 · ע"א בהכחשה לאו כלום
-- Arukh HaShulchan, Even HaEzer 178:32 · ולאיים עליו ולהרחיקו משכונתה
-- Be'er Mayim Chaim on Chafetz Chaim, Part One, The Prohibition Against Lashon Hara, Principle 7 4:1:1 · הרי שלא כתב בשו״ע ואם נשמע בעיר שהוא חשוד על העריות סתם אלא ואם הוא מוחזק בעיניהם
-- Rivash · Constantinople 1546–47, §265, left column, witness · HebrewBooks 25011, p. 244 · שלא ידע ולא ראה דבר בכל אלה רק שהיא אמרה לו
-- Rivash · Constantinople 1546–47, §265, lower left, reply · HebrewBooks 25011, p. 244 · לבל ידבר עמה מטוב ועד רע וכן שלא ידורו בשכונה אחת
-- Arukh HaShulchan · EH 178:32, lower left · PDF 770 · ולאיים עליו ולהרחיקו משכונתה
-- How the Rosh distinguishes the cases
-- ההבחנה בתשובות הרא״ש
-- The 1517 Constantinople printing numbers these replies 15 and 18 in part 32. Vilna numbers them 13 and 15. The first counsels distance even within an alley in a prohibited match. The second separates an earlier report of seclusion from personal knowledge of intercourse and invokes a remarried former wife.
-- בדפוס קושטא רע״ז התשובות בכלל לב ממוספרות טו ויח. בדפוס וילנה מספריהן יג וטו. בראשונה הרא״ש מצריך זהירות אף במבוי אחד במקום שאמרו שלא יכנוס. בשנייה הוא מבחין בין שמועה על ייחוד לבין ידיעה אישית על ביאה ומדמה לגרושה שנישאה לאחר.
-- The Gra explicitly connects EH 11:7 to EH 119:7. The Rosh’s examples concern proximity and service in the home. They do not define the reach of a neighborhood across a public road.
-- הגר״א מפנה במפורש מאה״ע יא, ז לקיט, ז. דוגמאות הרא״ש עוסקות בקרבה ובשירות בבית. אין בהן הגדרה של גבול השכונה משני עברי רשות הרבים.
-- Teshuvot HaRosh 32:13:2 · אפילו באותו מבוי ראוי שלא תדור כל שכן שלא תשמשנו בביתו
-- Teshuvot HaRosh 32:15:2 · ואם הוא יודע שבא עליה אסור שתדור בביתו כמו אשה שנתגרשה ונשאת לאחר
-- Beur HaGra on Shulchan Arukh, Even HaEzer 11:24 · וז"ש בסי' קי"ט ס"ז בהג"ה
-- Shulchan Arukh, Even HaEzer 11:7 · באותו מבוי לא תדור וכ"ש שלא תשמשנו
-- Beit Yosef, Even HaEzer 11:5:1 · אותם שאמרו חכמים לא יכנוס אפילו באותה מבוי ראוי שלא תדור
-- Shulchan Arukh with Chelkat Mechokek · Kraków 1669, EH 11:7, upper left · HebrewBooks 43206, p. 25 · באותו מבוי לא תדור וכ״ש שלא תשמשנו
-- Rosh · Constantinople 1517, kelal 32, printed §15, right (Vilna §13) · HebrewBooks 11615, p. 136 · מבוי ראוי שלא תדור כ״ש שלא תשמשנו בביתו
-- Rosh · Constantinople 1517, kelal 32, printed §18, lower left (Vilna §15) · HebrewBooks 11615, p. 136 · נראה לי שמותרת להיות עמו בבית
-- Rosh · Constantinople 1517, end of printed 32 §18, right (Vilna §15) · HebrewBooks 11615, p. 137 · כמו אשה שנתגרשה ונשאת לאחר
-- Rosh · Constantinople 1517, colophon, middle · HebrewBooks 11615, p. 384 · נשלמו השאלות תשובות להרב רבינו אשר ז״ל היום שלשה ושלשים לעומר שנת עזרה
-- Who moves, and when?
-- מי עובר דירה ומתי?
-- Nachalat Avot EH §31 considers a married woman’s complaint against a neighbor who denies it. A new neighbor may be barred from moving in. During an unexpired lease the author resists displacing him even with grounds for concern. At renewal, corroborating circumstances can place the burden on him.
-- נחלת אבות אה״ע לא דן בתלונת אשת איש על שכן המכחיש את דבריה. אפשר למנוע כניסה חדשה לשכונה. בתוך זמן השכירות הוא מתנגד לדחיית האיש מדירתו גם כשיש רגליים לדבר. בתום השכירות, כשיש אומדנה וסיוע לדבריה, האיש הוא שנדחה.
-- This differs from the ordinary allocation between former spouses in EH 119:11. A restriction on living near each other does not by itself decide who leaves during a lease. R. Ariel Bareli objects that the people in Rivash were already neighbors. He allows a court to require the man to leave when it sees a real risk.
-- דין זה שונה מסדר הקדימה הרגיל בין גרושים באה״ע קיט, יא. עצם חובת ההרחקה אינה מכריעה מי יצא בתוך תקופת השכירות. הרב אריאל בראלי מקשה שבריב״ש כבר היו שכנים. לדעתו בית הדין רשאי לחייב את האיש לעזוב כשיש חשש עבירה.
-- R. Ariel Bareli, Compelling a move, p. 128
-- הרב אריאל בראלי, כפייה על מעבר דירה, עמ׳ 128
-- https://asif.co.il/wp-content/uploads/2025/12/16.-125-129.pdf#page=4
-- Chelkat Mechokek 119:27 · אם היו דרים בשכירות או בחצר של שניהם
-- Beit Shmuel 119:18 · אלא היא והבעל השני נדחי' מפניו
-- Shulchan Arukh, Even HaEzer 119:11 · מי נדחה מפני מי היא נדחית מפניו ואם היה החצר שלה הוא ידחה מפניה
-- Arukh HaShulchan, Even HaEzer 119:33 · אם החצר שלה הוא נדחה מפניה
-- Nachalat Avot · Pressburg 1866, title page · HebrewBooks 1693, p. 1 · שאלות ותשובות נחלת אבות … פרעסבורג
-- Nachalat Avot · Pressburg 1866, EH §31, fol. 20a, right column, prospective rental · HebrewBooks 1693, p. 45 · אז אסור להשני לשכור ג״כ בשכונה זו
-- Nachalat Avot · Pressburg 1866, EH §31, fol. 20a, right column, unexpired lease · HebrewBooks 1693, p. 45 · ועדיין לא נשלם זמן השכירות … דאין להאמינה לדחות אותו מדירתו … אף שרגלים לדבר שאומרת אמת
-- Nachalat Avot · Pressburg 1866, EH §31, fol. 20a, right column, renewal with corroboration · HebrewBooks 1693, p. 45 · וכבר נשלם זמן השכירות … אם יש אומדנא ורגלים לדבר שהיא אומרת אמת … הוא נדחה מפניה
-- Nachalat Avot · Pressburg 1866, EH §31, fol. 20a, right column, even on denial, in a new rental · HebrewBooks 1693, p. 45 · אף שהוא כופר … והוא נדחה מפניה לענין שכירות הבית בתחילתו
namespace Machloket.eh_119_7
theorem publishedDistance :
    distances = [.unknown, .unknown, .unknown, .unknown, .no, .yes, .unknown, .no, .yes] := by decide
end Machloket.eh_119_7


-- EH 119:7 · Evidence and precautions. Research inferences only.
-- Does the cited precedent call for separate neighborhoods on these facts?
-- האם לפי המקור הנדון יש להפריד בין השכונות בנסיבות אלו?
-- She reports pursuit. He denies it.
-- היא טוענת שהוא רודף אחריה והוא מכחיש
-- In Rivash §265 the woman refused the invitation. He described their exchanges as joking. The sworn witness knew only what she had told him. EH 178:20 nevertheless directs separate neighborhoods and no conversation. That direction precedes the clause about an established reputation.
-- בריב״ש רסה האישה סירבה לעלות. האיש תיאר את השיחות כדברי צחות. העד נשבע שידוע לו רק מה שסיפרה לו. בכל זאת אה״ע קעח, כ מורה שלא ידורו בשכונה אחת ושלא ידבר עמה. הוראה זו קודמת לדיון במי שהוחזק כחשוד.
-- Mayim HaChayim EH §5 stresses that she herself complained. Protection from the man pursuing her does not imply mutual misconduct. Applying this to an allegation against a former husband is our analogy.
-- מים החיים אה״ע ה מדגיש שהאישה עצמה קובלת עליו. הצורך להגן עליה מפני הרודף אינו מעיד על עבירה משותפת. החלת הדברים על תלונה נגד גרוש היא בדרך ההשוואה.
-- Does her statement alone warrant punishment under EH 178:20?
-- האם די בדבריה כדי לייסרו לפי אה״ע קעח, כ?
-- Complaint of pursuit
-- תלונה על רדיפה
-- Teshuvot HaRivash 265:2 · והיא הבינה כונתו כי היתה לרעה ולא רצתה לעלות
-- Teshuvot HaRivash 265:3 · וכן שלא ידורו בשכונה אחת וכן אם מוחזק בעיניכם בחשוד על העריות
-- Beur HaGra on Shulchan Arukh, Even HaEzer 178:25 · והא ההיא דהוה חליף כו' מידם כו'
-- Rashi on Kiddushin 12b:9:2 · מידם הות דיימא חמתיה מיניה - חשדוה ממנו
-- Rashi on Ketubot 28a:6:3 · דגייסי בהדדי - מכירין זה את זה ברמיזות וקריצות
-- Shulchan Arukh, Even HaEzer 178:20 · שלא ידבר עמה כלל ושלא ידורו בשכונה אחת
-- Rivash · Constantinople 1546–47, §265, left column, refused invitation · HebrewBooks 25011, p. 244 · ולא רצתה לעלות
-- Rivash · Constantinople 1546–47, §265, left column, his explanation · HebrewBooks 25011, p. 244 · היו משחקים דרך צחות
-- Rivash · Constantinople 1546–47, §265, left column, two clauses · HebrewBooks 25011, p. 244 · וכן שלא ידורו בשכונה אחת … וכן אם מוחזק בעיניכם
-- Mayim HaChayim · Salonika 1846, EH §5, 41a, upper left, discussion of Rivash · HebrewBooks 1680, p. 87 · שהרי היא קובלת עליו
-- They already live in the same neighborhood
-- הם כבר גרים באותה שכונה
-- Keep the complaint and denial. Arukh HaShulchan EH 178:32 bars him from moving into her neighborhood. If both live there already, he places the burden of leaving on her in this case. He asks how the court could compel the man when he denies the report.
-- התלונה וההכחשה נשארות בעינן. ערוך השולחן אה״ע קעח, לב מונע ממנו להיכנס לגור בשכונתה. אם שניהם כבר גרים שם הוא מטיל עליה את ההרחקה במקרה זה ושואל כיצד אפשר לכפות עליו להתרחק כשהוא מכחיש.
-- Change one fact. If he is already regarded as suspect in sexual matters, the same paragraph directs his removal. A repeated story alone does not establish that status. Compare the separate lease dispute in the distance study.
-- שנו פרט אחד. אם הוא מוחזק בעיני הבריות כחשוד בעריות, אותו סעיף מורה להרחיקו. חזרה על הסיפור לבדה אינה קובעת מעמד זה. ראו בנפרד את המחלוקת על השכירות בבדיקת המרחק.
-- Does Arukh HaShulchan require him to leave on the denied complaint alone?
-- האם ערוך השולחן מחייב אותו לעזוב על סמך התלונה המוכחשת לבדה?
-- Existing neighbors
-- שכנים בהווה
-- Arukh HaShulchan, Even HaEzer 178:32 · ואם עתה דרים בשכונה אחת תרחיק היא משכונה זה
-- Arukh HaShulchan, Even HaEzer 178:32 · ואיך נכופו להרחיק והרי מכחישה
-- Arukh HaShulchan · EH 178:32, lower left, prospective home · PDF 770 · אלא שלא יכנס לדור בשכונתה
-- Arukh HaShulchan · EH 178:32, lower left, existing neighbors · PDF 770 · ואם עתה דרים בשכונה אחת תרחיק היא
-- An established reputation as well
-- כשהוא גם מוחזק כחשוד
-- Keep the existing homes and the complaint. Now assume an independently established reputation of the kind specified by Arukh HaShulchan EH 178:32. He expressly adds removal of the man from her neighborhood. Rivash himself mentions rebuke and warning in the corresponding clause.
-- אותם בתים ואותה תלונה. כעת מניחים שהוא כבר מוחזק כחשוד בעריות כמבואר בערוך השולחן אה״ע קעח, לב. ערוך השולחן מוסיף במפורש שיש להרחיקו משכונתה. הריב״ש עצמו מזכיר בפסקה המקבילה גערה ואיום.
-- The requirements about a persistent report and known enemies occur in Rivash’s quotation about sanctions. We do not import them as a witness count for a precaution, or infer guilt from a reputation.
-- התנאים של קול שאינו פוסק והעדר אויבים ידועים נאמרו בציטוט שמביא הריב״ש לעניין ענישה. אין ללמוד מהם מספר עדים הדרוש להרחקה או לקבוע אשמה לפי שמועה.
-- Does Arukh HaShulchan now require him to leave?
-- האם כעת ערוך השולחן מחייב אותו להתרחק?
-- Known reputation
-- מוחזק כחשוד
-- Arukh HaShulchan, Even HaEzer 178:32 · ראוי לגעור בו בנזיפה ולאיים עליו ולהרחיקו משכונתה
-- Teshuvot HaRivash 265:3 · ראוי לגעור בו בנזיפה ולאיים עליו
-- Rivash · Constantinople 1546–47, §265, left column, Rambam on punishment · HebrewBooks 25011, p. 244 · קול שאינו פוסק … ולא יהיו לו אויבים ידועים
-- Arukh HaShulchan · EH 178:32, lower left, established suspicion · PDF 770 · ולאיים עליו ולהרחיקו משכונתה
-- A witness describes physical intimacy
-- עד מתאר חיבוק ונישוק
-- Sdei Chemed reports that in Be’i Chayei, CM I, end of §20, one witness described embracing and kissing a neighbor’s wife. The court ordered the man to move as a precaution. Sdei Chemed sees support in Rivash §265 even where the man has no established reputation, and leaves a difficulty for further study.
-- השדי חמד מביא שבעי חיי, חו״מ א סוף סימן כ, דן בעד אחד שתיאר חיבוק ונישוק עם אשת השכן. בית הדין הורה לאיש לעקור את דירתו לשם הפרשה מאיסור. השדי חמד רואה לכך סיוע בריב״ש רסה גם כשאין האיש מוחזק כחשוד, ומסיים בצריך יישוב.
-- Sdei Chemed preserves an objection to this ruling. The reported act goes beyond entering a house together. A sighting at the door cannot answer the same question.
-- השדי חמד מביא גם השגה על פסק זה. המעשה המתואר חורג מכניסה משותפת לבית. ראיית השניים בפתח אינה מספיקה להסקה דומה.
-- Did this court act on one witness according to Sdei Chemed?
-- האם לפי השדי חמד בית דין זה פעל על פי עד אחד?
-- Observed intimacy
-- חיבוק ונישוק
-- Sdei Chemed · Divrei Chachamim, digital excerpt 49
-- שדי חמד · דברי חכמים, קטע דיגיטלי מט
-- https://bereshitpress.com/sefer/dicta-sdeichemeddivreichachamimresponsa/49
-- Teshuvot HaRivash 265:3 · אבל כדי להפרישם מאסור ראוי לצוות עליו בכח נדוי
-- Rivash · Constantinople 1546–47, §265, left column, preventive order · HebrewBooks 25011, p. 244 · וכן שלא ידורו בשכונה אחת
-- When removal would bring public disgrace
-- כשהרחקה גורמת בושת ופגם
-- In the case Sdei Chemed reports from Mayim HaChayim EH §5, a woman reported embracing and kissing involving a married woman and her father-in-law. Her account was disputed. The author objects to requiring her to stay away from his home. Such an order carries stigma and can amount to punishment.
-- במקרה שמביא השדי חמד ממים החיים אה״ע ה, אישה אחת העידה על חיבוק ונישוק בין אישה נשואה לחמיה והדבר הוכחש. המחבר מתנגד לחיובה להתרחק מבית חמיה. יש בצו כזה בושת ופגם והוא עלול להיחשב לעונש.
-- The gloss on the printed page distinguishes an order against the alleged pursuer from forcing the woman out of the home, which could increase gossip. The description of the testimony comes from Sdei Chemed. This case concerns the home, leaving the neighborhood boundary open.
-- ההגהה שבדף מבחינה בין גזירה על הנטען לכפיית האישה לצאת מהבית, שעלולה להרבות לעז. תיאור העדות מובא מהשדי חמד. הדיון הוא בבית ואין בו הכרעה בשאלת גבולות השכונה.
-- Did the author permit this stigmatizing order on the disputed account alone?
-- האם המחבר התיר את הצו שיש בו בושת ופגם על סמך הדיווח השנוי במחלוקת לבדו?
-- Disputed order
-- צו שנוי במחלוקת
-- Sdei Chemed · Divrei Chachamim, digital excerpt 62
-- שדי חמד · דברי חכמים, קטע דיגיטלי סב
-- https://bereshitpress.com/sefer/dicta-sdeichemeddivreichachamimresponsa/62
-- Shulchan Arukh, Choshen Mishpat 28:15 · אין מקבלין עדות שלא בפני בע"ד
-- Arukh HaShulchan, Choshen Mishpat 28:22 · אבל כשרוצים לענוש ולדון אחד מהם כפי הדין
-- Mayim HaChayim · Salonika 1846, EH §5, 41a, lower left, gloss on the order · HebrewBooks 1680, p. 87 · אבל לאשה הנחשדת לא גזר כן
-- Mayim HaChayim · Salonika 1846, EH §5, 41a, lower left, gloss on leaving the home · HebrewBooks 1680, p. 87 · על האשה להכריחה שתלך מן הבית
-- Several people repeat one report
-- רבים חוזרים על אותו מעשה
-- A neighbor reports seeing the pair enter a house. Everyone else learned of it from that observer. Beit Shmuel 11:9 and Arukh HaShulchan 11:5 count an allegation derived from the witnesses’ own observation only once. A rumor spread by enemies presents a further problem.
-- שכן סיפר שראה את השניים נכנסים לבית. כל השאר שמעו ממנו. בית שמואל יא, ט וערוך השולחן יא, ה מונים קול שנוצר מעדות עדי הכיעור עצמה כעניין אחד בלבד. קול שמקורו באויבים מעורר קושי נוסף.
-- EH 11 addresses a marriage and its consequences. We borrow its test of independence only. A truly separate source clears that one hurdle. Its content still needs examination.
-- אה״ע יא עוסק בדיני נישואין ותוצאותיהם. שאלנו משם רק את מבחן העצמאות. מקור נפרד באמת עובר את המבחן הזה בלבד. עדיין צריך לבחון את תוכנו.
-- Does the resulting rumor count as a second independent source?
-- האם הקול שנוצר כך נחשב למקור עצמאי שני?
-- One story repeated
-- סיפור שחוזר
-- Beit Shmuel 11:9 · הקול צריך להיות מצד אחר ולא מחמת ע"כ
-- Arukh HaShulchan, Even HaEzer 11:5 · צריך שיצא הקול שלא מחמת העידי כיעור
-- Beit Shmuel 11:12 · וקול מחמת אויבים אפי' לכתחל' מותרת לנחשד
-- Jerusalem 5720 · Beit Shmuel EH 11:9, just above Be’er Hetev · PDF 52 · הקול צריך להיות מצד אחר ולא מחמת ע״כ
-- Arukh HaShulchan · EH 11:5, lower left, continued on next page · PDF 68 · צריך שיצא הקול שלא מחמת
-- Arukh HaShulchan · EH 11:5, first line at right · PDF 69 · העידי כיעור דאל״כ חדא מלתא היא
-- Arukh HaShulchan · EH 11:5, lower left, hostile source · PDF 68 · אמנם קול שמחמת אויבים אין זה כלום
-- Entry without evidence of a plan
-- כניסה בלי ראיה לתיאום
-- One person was already inside on ordinary business. Another entered later. R. Akiva Eiger §99 distinguishes this from coordinated entry that reveals an improper plan. He expresses hesitation. Arukh HaShulchan 11:7 leaves the classification to the court.
-- אחד כבר היה בפנים לצרכיו ואחר כך נכנס השני. רבי עקיבא איגר בסימן צט מבחין בין מקרה זה לכניסה מתואמת שניכרת בה עצת זימה, ואף מביע היסוס. ערוך השולחן יא, ז מוסר את הערכת הכיעור לבית הדין.
-- Chelkat Mechokek 11:3 questions the inference of earlier misconduct without an opportunity for privacy. Pitchei Teshuva cites the example of a dark but patrolled street. Opportunity, actual privacy and compromising conduct are three different findings. The absence of the last two does not rule out precautions on other grounds.
-- חלקת מחוקק יא, ג מסתפק אם חוששים לעבירה קודמת בלי אפשרות להיסתר. פתחי תשובה מביא דוגמה של רחוב חשוך שעוברים בו שומרים. הזדמנות, ייחוד בפועל ודבר מכוער הם שלושה בירורים שונים. גם בהיעדר שני האחרונים ייתכן יסוד אחר להרחקה.
-- On R. Akiva Eiger’s proposed distinction, does this entry alone constitute compromising conduct?
-- לפי ההבחנה שמציע רעק״א, האם עצם הכניסה הזאת היא דבר מכוער?
-- Separate arrivals
-- כניסה בנפרד
-- Teshuvot Rabbi Akiva Eiger 99:2 · משא"כ אם א' כבר היה שם לעשות צרכיו
-- Chelkat Mechokek 11:3 · או דילמ' לא חיישינן רק במקום סתירה
-- Pitchei Teshuva on Shulchan Arukh, Even HaEzer 11:6 · ועוברים ושבים מצויים בעיר הגדולה כולה ושומריה של העיר סובבים תמיד
-- Pitchei Teshuva on Shulchan Arukh, Even HaEzer 11:8 · ונועדו יחדיו לכנוס למקום הזה וניכר דעצת זימה ביניהם
-- Arukh HaShulchan, Even HaEzer 11:7 · דענין הכיעור הוא לפי ראות עיני ב"ד
-- Chelkat Mechokek · Kraków 1669, EH 11:3, upper left · HebrewBooks 43206, p. 24 · חיישינן רק במקום סתירה
-- Jerusalem 5720 · Pitchei Teshuva EH 11:6, right column, citing Maharshal §33 · PDF 52 · ושומריה של העיר סובבים תמיד אין זה סתר כלל
-- Jerusalem 5720 · Pitchei Teshuva EH 11:8, left column, R. Akiva Eiger §99 · PDF 52 · ונועדו יחדיו לכנוס למקום הזה
-- Arukh HaShulchan · EH 11:7, lower left · PDF 69 · דענין הכיעור הוא לפי ראות עיני ב״ד
-- A locked door without coordinated entry
-- נעילה בלי כניסה מתואמת
-- Compare the replies in R. Akiva Eiger’s collection. Beit Meir in §100 treats locking the door as compromising conduct. R. Akiva Eiger in §101 questions whether locking alone suffices. In §102 Beit Meir presses the wording of Sefer Mitzvot Gadol.
-- בתשובות רעק״א, הבית מאיר בסימן ק מחשיב נעילה במנעול לדבר מכוער. רעק״א בסימן קא מפקפק אם די בנעילה לבדה. בסימן קב הבית מאיר חוזר ומדגיש את לשון הסמ״ג.
-- The dispute concerns how to classify the act. EH 11:11 restricts the alley for specified pairs who may not marry initially. The earlier marriage of our couple does not by itself put them in that group. A court finding of seclusion has its own test in EH 22:4.
-- המחלוקת נוגעת לסיווג המעשה. אה״ע יא, יא בערוך השולחן מגביל מגורים במבוי למי שאסרו חכמים לכונסה לכתחילה. עצם נישואיהם הקודמים אינו משייך את הגרושים לקבוצה זו. להתרשמות בית הדין מייחוד יש מבחן נפרד באה״ע כב, ד.
-- Do the two writers agree that the lock alone establishes compromising conduct?
-- האם שניהם מסכימים שדי בנעילה לבדה כדי לקבוע כיעור?
-- Locked door
-- דלת נעולה
-- Teshuvot Rabbi Akiva Eiger 100:2 · אלא כל שסגרו במנעול הוי כיעור
-- Teshuvot Rabbi Akiva Eiger 101:21 · ולא מצינו דסגירה לחוד משוי לכיעור
-- Teshuvot Rabbi Akiva Eiger 102:1 · העתקתי לו הסמ"ג ששינה לפרש לשון הרמב"ם דסגירת מנעול
-- Arukh HaShulchan, Even HaEzer 11:11 · לא ידורו ביחד אפילו במבוי אחד
-- Jerusalem 5720 · Pitchei Teshuva EH 11:8, left column, Beit Meir’s reply in §100 · PDF 52 · ואם סגרו במנעול הוי כיעור
-- Arukh HaShulchan · EH 11:11, lower right · PDF 70 · לא ידורו ביחד אפילו במבוי אחד
-- A private route bypasses the road
-- דרך פרטית עוקפת את הכביש
-- Chelkat Mechokek 119:20–21 discusses access, an absent second husband and even slight suspicion. A path between the houses that avoids public view undermines the premise that crossing must be noticed. The path supplies evidence about access. It tells us nothing about an actual meeting.
-- חלקת מחוקק קיט, כ–כא דן בדרך המעבר, בהיעדר הבעל השני ואפילו ברינון קל. שביל בין הבתים העוקף את רשות הרבים מחליש את ההנחה שהמעבר גלוי לעין. הוא מלמד על אפשרות המעבר בלבד ואין בו ראיה לפגישה בפועל.
-- In Be’er Sheva file 1086905/2, pp. 7, 13 and 15, R. Gauftman distinguishes a through road from internal access on a farm. He allowed the divorce to proceed on the combined facts, including that she had not yet remarried. That outcome cannot settle our remarriage case.
-- בתיק באר שבע 1086905/2, עמ׳ 7, 13 ו־15, הרב גופטמן מבחין בין כביש מפולש למעבר פנימי במשק. הוא התיר לסדר את הגט מצירוף טעמים, ובהם שעדיין לא נישאה לאחר. אין בכך הכרעה במקרנו לאחר נישואיה.
-- Must everyone crossing between the homes be visible on the road?
-- האם כל העובר בין הבתים מוכרח להיראות בכביש?
-- Private path
-- מעבר פרטי
-- Be’er Sheva Regional Rabbinical Court, 1086905/2, pp. 7, 13, 15
-- בית הדין הרבני האזורי באר שבע, תיק 1086905/2, עמ׳ 7, 13, 15
-- https://www.dintora.org/assets/files/28781480518077.pdf#page=7
-- Chelkat Mechokek 119:20 · שאין יכולין לילך דרך חצר אחר אלא דרך המבוי
-- Chelkat Mechokek 119:21 · ובפרט לפרקים כשבעלה השני הולך לדרכו
-- Ba'er Hetev on Shulchan Arukh, Even HaEzer 119:14 · הח"מ כ' דאין להקל ע"ש
-- Chelkat Mechokek · Kraków 1669, EH 119:20, left column · HebrewBooks 43206, p. 208 · שאין יכולין לילך דרך חצר אחר אלא דרך המבוי
-- Chelkat Mechokek · Kraków 1669, EH 119:21, left column, second husband away · HebrewBooks 43206, p. 208 · ובפרט לפרקים כשבעלה השני הולך לדרכו
-- Chelkat Mechokek · Kraków 1669, EH 119:21, left column, slight suspicion · HebrewBooks 43206, p. 208 · דאין להקל בפשיטות בזה ובפרט היכא דאיכא קצת רינון לעז חשד
-- One person with firsthand knowledge
-- עד אחד בעל ידיעה אישית
-- Rema CM 28:1 distinguishes helping prevent an ongoing prohibition from simply discrediting someone for a past act. Pitchei Teshuva cites Noda BiYehudah I OC §35. In that case the participant could inform the husband privately even though the husband might doubt him.
-- הרמ״א בחו״מ כח, א מבחין בין הפרשה מאיסור ובין הוצאת שם רע על מעשה שכבר נעשה. פתחי תשובה מפנה לנודע ביהודה קמא או״ח לה. במקרה ההוא הורה לבעל המעשה להודיע לבעל האישה בצנעה גם אם ספק אם יאמין לו.
-- A report can serve a protective purpose even when its recipient might doubt it. The authority to deliver it leaves open what a court may order. Arukh HaShulchan CM 28:22 also distinguishes calming a quarrel from imposing a penalty.
-- לדיווח עשויה להיות תועלת במניעת איסור גם אם יפקפקו בו. ההיתר למסור אותו אינו מכריע מה בית דין רשאי לכפות. גם ערוך השולחן חו״מ כח, כב מבחין בין השקטת מריבה לענישה.
-- Can a private warning still be justified in Noda BiYehudah’s case?
-- האם עדיין יש מקום להודעה בצנעה במקרה של הנודע ביהודה?
-- One witness
-- עד אחד
-- Shulchan Arukh, Choshen Mishpat 28:1 · או בדבר איסור ואפרושי מאיסורא
-- Pitchei Teshuva on Shulchan Arukh, Choshen Mishpat 28:7 · אפי' אם יש ספק אם יאמינו דבריו
-- Noda BiYehudah I, Orach Chaim 35:14 · והיינו אפילו אם יש ספק אם יאמינו דבריו
-- Noda BiYehudah I, Orach Chaim 35:16 · שהנואף יגיד רק לבעל האשה בהצנע
-- Arukh HaShulchan, Choshen Mishpat 28:22 · אלא להשקיט הריב ולהורות כפי צורך הענין
-- Familiarity after a full marriage
-- קרבה לאחר נישואין
-- EH 119:10 treats demonstrated familiarity as significant even when the first relationship ended after betrothal alone. Rashi describes communication by signals. Arukh HaShulchan 119:34 speaks of known association and ease with each other.
-- לפי אה״ע קיט, י, קרבה ידועה נוגעת לדין גם כשהקשר הסתיים לאחר אירוסין בלבד. רש״י מתאר תקשורת ברמיזות. ערוך השולחן קיט, לד מדבר על כך שידוע שהיו רגילים זה בזה ולבו גס בה.
-- In §243 they were married. The ordinary concern about familiarity is already present. To overturn the public road argument we still need to know what the new observation adds.
-- בסימן רמג השניים היו נשואים. החשש הרגיל של קרבה כבר הובא בחשבון. כדי לערער את נימוק רשות הרבים צריך לברר מה מוסיפה התצפית החדשה.
-- Is ordinary familiarity a new factor in the case of former spouses who were married?
-- האם עצם ההיכרות היא נתון חדש אצל גרושים מן הנישואין?
-- Familiarity
-- היכרות קודמת
-- Shulchan Arukh, Even HaEzer 119:10 · ואם היה לבו גס בה אף מן האירוסין אסור
-- Rashi on Ketubot 28a:6:3 · מכירין זה את זה ברמיזות וקריצות
-- Shita Mekubetzet on Ketubot 28a:4 · שאנו מכירין בהן שאין מתביישין זה מזה
-- Arukh HaShulchan, Even HaEzer 119:34 · אם ידוע שהיו רגילין ביחד ולבו גס בה
-- Shulchan Arukh · Kraków 1669, EH 119:10, right column · HebrewBooks 43206, p. 208 · ואם היה לבו גס בה אף מן האירוסין אסור
-- Arukh HaShulchan · EH 119:34, upper right · PDF 381 · אם ידוע שהיו רגילין ביחד ולבו גס בה
-- They often ate together
-- אכלו יחד בקביעות
-- Beit Yosef EH 119 reports Rashba §209 about a widow who ate at her uncle’s table. The relationship matters. In a related case after chalitzah, Ba’er Hetev 157:10 cites Maharam Lublin §131 on affection beyond sharing meals. Compare Maharam of Padua §16 and the distinction between separate entrances and a shared courtyard.
-- בית יוסף אה״ע קיט מביא את הרשב״א רט על אלמנה שאכלה על שולחן דודה. טיב הקשר חשוב. במקרה מקביל לאחר חליצה, באר היטב קנז, י מביא את מהר״ם לובלין קלא על חיבה מעבר לסעודות משותפות. השוו מהר״ם פדואה טז ואת ההבחנה בין פתחים נפרדים לחצר משותפת.
-- The son’s gloss in Noda BiYehudah II EH §157 requires known familiarity in that setting. Arukh HaShulchan 157:27 speaks specifically about a courtyard. The Metz printing of Mas’at Binyamin §112 opens with two floors and a single exit. This page verifies the question only. None of these comparisons provides a blanket neighborhood rule for former spouses.
-- בהגהת בן המחבר בנודע ביהודה תניינא אה״ע קנז נדרשת שם קרבה ידועה. ערוך השולחן קנז, כז דן בחצר דווקא. במשאת בנימין קיב בדפוס מיץ מתוארות שתי קומות ויציאה אחת. הדף המצורף מאמת את השאלה בלבד. אין ללמוד מן ההשוואה הזאת חיוב אוטומטי להפריד בין שכונותיהם של גרושים.
-- In the reading attributed to Maharam Lublin, do shared meals alone establish the required closeness?
-- לפי השיטה המובאת בשם מהר״ם לובלין, האם די בסעודות משותפות לקביעת הקרבה?
-- Shared meals
-- סעודות משותפות
-- Beit Yosef, Even HaEzer 119:18:1 · מחמת שהיתה אוכלת על שלחנו בעוד בעלה חי וכן לאחר מיתתו
-- Ba'er Hetev on Shulchan Arukh, Even HaEzer 157:10 · אפ' היו אוכלים זה עם זה מותר לדור זה עם זה
-- Pitchei Teshuva on Shulchan Arukh, Even HaEzer 157:16 · דוקא דגייסי אהדדי בקירוב דעת וחבה
-- Arukh HaShulchan, Even HaEzer 157:27 · ולכן אם לבו גס בה אסורים לדור בחצר אחד
-- Responsa Maharam of Padua 16:1 · אכן היכא דלא גייסי אהדדי מקודם מודה גם הוא
-- Ba'er Hetev on Shulchan Arukh, Even HaEzer 157:10 · ויש להם לכל א' פתח פתוח לר"ה לא אסר
-- Noda BiYehudah II, Even HaEzer 157:3 · כי אם שידעינן שלבו גס בה אבל בסתמא לא חיישינן
-- Arukh HaShulchan · EH 157:27, upper left, after chalitzah · PDF 682 · ולכן אם לבו גס בה אסורים לדור בחצר אחד
-- Mas’at Binyamin · Metz 1776, §112, bottom left, question · HebrewBooks 19553, p. 180 · זה בבית התחתון וזו בעליה
namespace Machloket.eh_119_7.EvidenceCase
theorem published_pursuit : outcomes .pursuit = [.yes, .no] := by decide
theorem published_neighbors : outcomes .neighbors = [.yes, .no] := by decide
theorem published_reputation : outcomes .reputation = [.yes, .yes] := by decide
theorem published_eyewitness : outcomes .eyewitness = [.yes, .yes] := by decide
theorem published_stigma : outcomes .stigma = [.unknown, .no] := by decide
theorem published_retelling : outcomes .retelling = [.unknown, .no] := by decide
theorem published_entry : outcomes .entry = [.unknown, .no] := by decide
theorem published_lock : outcomes .lock = [.unknown, .no] := by decide
theorem published_bypass : outcomes .bypass = [.unknown, .no] := by decide
theorem published_warning : outcomes .warning = [.unknown, .yes] := by decide
theorem published_familiarity : outcomes .familiarity = [.unknown, .no] := by decide
theorem published_meals : outcomes .meals = [.unknown, .no] := by decide
end Machloket.eh_119_7.EvidenceCase
