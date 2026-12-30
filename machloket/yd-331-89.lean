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

namespace Machloket.yd_331_89

-- Does the treetop exception cover gathering a lapful of figs and eating them where picked? / האם דין ראש התאנה חל על מילוי החיק בתאנים ואכילתן במקום הקטיף?
-- A fixed ladder has an access rung at canopy height and no landing. We test whether the walls enclose the picker for Sirilio and whether the support forms a separate place for Derekh Emunah. Neither source expressly decides this ladder case. / בסולם הקבוע יש שלב לטיפוס בגובה הנוף בלי משטח נפרד. בסיריליאו אנו בוחנים אם הכתלים מקיפים את הלוקט ובדרך אמונה אם מקום העמידה הוא רשות נפרדת. בשני המקורות אין הכרעה מפורשת על סולם זה.
-- f0 = Courtyard walls reach the canopy instead of ending below it / כותלי החצר מגיעים לגובה הנוף במקום להסתיים מתחתיו
-- f1 = Picker stands on a fixed ladder beside the tree instead of in the tree / הקוטף עומד על סולם קבוע לצד העץ במקום על העץ עצמו

-- Sirilio in Melekhet Shelomoh / ר״ש שיריליו במלאכת שלמה (reported) · Melekhet Shelomoh on Mishnah Maasrot 3:8:4
-- ומיירי שאין גובה כותלי החצר עולה עד כנגד נופה של תאנה
def position0 (f0 _f1 : Bool) : Answer :=
  (if f0 then .no else .yes)

-- Derekh Emunah in Ohalei Zeraim / דרך אמונה באהלי זרעים (reported) · R. David Schreiber, Ohalei Zeraim 158, p. 14, §3 · citing Derekh Emunah
-- ואפילו אם כותלי החצר עולים עד כנגד ראש העץ
def position1 (_f0 f1 : Bool) : Answer :=
  (if f1 then .no else .yes)

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

-- First review. Checks use current answers. Inferences for study only.
-- In Sirilio’s reading even the tree itself loses the exemption when the walls reach the canopy. We infer that standing at the same height on an ordinary fixed rung within those walls cannot supply the treetop exemption either. This assumes no separate platform. Melekhet Shelomoh considers where the picker stands in the adjacent case of an overhanging branch.
-- לקריאת שיריליו גם בראש האילן אין פטור כשהכותלים מגיעים לנוף. אנו מסיקים שגם שלב רגיל של סולם קבוע באותו גובה בתוך הכתלים אינו מקנה את פטור ראש התאנה. ההנחה היא שאין משטח נפרד. מלאכת שלמה מתחשב במקום עמידת הקוטף במקרה הסמוך של ענף נוטה.
-- Melekhet Shelomoh on Mishnah Maasrot 3:10:2
-- Melekhet Shelomoh on Mishnah Maasrot 3:10:3
-- Amsterdam 1746 · YD 331:89, lower center, NLI image 508
-- Amsterdam 1746 · YD 331:90, lower center, NLI image 508
-- Above low walls, Sirilio’s height condition is met. Does a rung qualify as a place of its own? Rash of Sens treats a small roof as subordinate to the courtyard. Melekhet Shelomoh also requires a roof of sufficient size. Rashba V §110 discusses minimum width for allocating courtyard shares, a separate legal test. These analogies leave the rung open.
-- מעל כתלים נמוכים מתקיים תנאי הגובה של שיריליו. האם השלב הוא מקום בפני עצמו? הר״ש רואה גג קטן כבטל לחצר. גם מלאכת שלמה מצריך שיעור בגג. הרשב״א בחלק ה סימן קי דן ברוחב הנדרש לחלוקת חצר, דין אחר. אין בהשוואות אלה הכרעה בשלב הסולם.
-- Rash MiShantz on Mishnah Maasrot 3:6:1
-- Melekhet Shelomoh on Mishnah Maasrot 3:6:1
-- Teshuvot haRashba part V 110:2
-- Amsterdam 1746 · YD 331:89, lower center, NLI image 508
-- Derekh Emunah’s reported position removes the wall-height condition on the tree. The Amsterdam print distinguishes standing on the ground from climbing the tree. Shoel uMeshiv considers when produce enters the house for tithes. Neither the entry test nor the size rule for roofs tells us whether a fixed ladder shares the tree’s status at either wall height.
-- לפי המובא בשם דרך אמונה גובה הכתלים אינו תנאי בעומד באילן. דפוס אמשטרדם מבחין בין עמידה בקרקע לעלייה על העץ. שואל ומשיב דן בראיית פני הבית לעניין מעשרות. אין מדין ראיית פני הבית או משיעור הגג הכרעה אם סולם קבוע דינו כאילן באחד משני גובהי הכתלים.
-- Rash MiShantz on Mishnah Maasrot 3:6:1
-- Melekhet Shelomoh on Mishnah Maasrot 3:6:1
-- Shoel uMeshiv Mahadura IV 2:207:2
-- Amsterdam 1746 · YD 331:89, lower center, NLI image 508
theorem reviewedAnswers :
    (run 3)[0]? = some .no ∧
    (run 2)[0]? = some .yes ∧
    (run 2)[1]? = some .no ∧
    (run 3)[1]? = some .no := by decide

-- Further review. Checks use current answers. Inferences for study only.
-- Rambam’s Mishnah commentary and the Amsterdam print contrast standing on the ground with climbing the tree. Yachin distinguishes a landing from the ladder leading to it. Above low walls Sirilio’s height condition is met, but a picker on a rung fits neither stated position. The rule about bringing fruit through a gate describes another route into the courtyard.
-- פירוש המשנה לרמב״ם ודפוס אמשטרדם מבחינים בין עמידה בקרקע לעלייה באילן. יכין מבחין בין מרפסת לסולם הגישה. מעל כתלים נמוכים מתקיים תנאי הגובה של שיריליו, אך העומד על שלב אינו באחד משני המקומות המפורשים. דין הכנסת הפירות דרך השער עוסק בכניסה אחרת לחצר.
-- Rambam on Mishnah Maasrot 3:8:1
-- Yachin on Mishnah Maasrot 3:40:1
-- Amsterdam 1746 · YD 331:89, lower center, qualification, NLI image 508
-- Amsterdam 1746 · YD 331:83, upper center, NLI image 508
-- For low walls, Derekh Emunah’s reported test still requires a separate domain. Rashi describes ordinary spaced rungs. Ri in Tosafot distinguishes a step wide enough to stand and linger on when assessing a wall for an eruv. The printed tithing rule gives no threshold for a rung. Applying Ri’s dimensions here would require an additional premise.
-- גם בכתלים נמוכים נדרשת רשות נפרדת לפי המובא בשם דרך אמונה. רש״י מתאר שלבים רגילים שיש אוויר ביניהם. ר״י בתוספות מבחין במדרגה שאפשר לעמוד ולהתעכב עליה לעניין מיעוט כותל בעירוב. בדין המעשר שבדפוס לא נאמר שיעור לשלב, והחלת שיעורו של ר״י כאן דורשת הנחה נוספת.
-- Tosafot on Eruvin 77b:8:1
-- Rashi on Eruvin 77b:9:1
-- Amsterdam 1746 · YD 331:89, lower center, qualification, NLI image 508
-- Where the walls reach the canopy, Derekh Emunah’s reported exemption depends on the treetop’s separate status. Noda BiYehudah asks whether a tree serving as a ladder counts as a doorway between courtyards for an eruv. Access between courtyards does not establish that the rung itself constitutes a separate place for tithes.
-- כשהכתלים מגיעים לנוף, הפטור המובא בשם דרך אמונה תלוי במעמד הנפרד של ראש האילן. הנודע ביהודה דן אם אילן המשמש סולם נחשב פתח בין חצרות לעניין עירוב. אין מדין מעבר בין חצרות ראיה שהשלב עצמו נחשב מקום נפרד לעניין מעשר.
-- Rambam on Mishnah Maasrot 3:8:1
-- Yachin on Mishnah Maasrot 3:40:1
-- Noda BiYehudah II, Orach Chaim 40:6
-- Amsterdam 1746 · YD 331:89, lower center, qualification, NLI image 508
-- Amsterdam 1746 · YD 331:83, upper center, NLI image 508
theorem furtherReview :
    (run 2)[0]? = some .yes ∧
    (run 2)[1]? = some .no ∧
    (run 3)[1]? = some .no := by decide

-- Third review. Checks use current answers. Inferences for study only.
-- For a tree leaning into a garden, Rash locates the picker in the garden. Mishnat Eretz Yisrael emphasizes the canopy. On a ladder above low walls these tests could diverge. Kehati describes climbing the tree itself. None attributes to Sirilio a ruling for someone level with the branches on a separate rung.
-- בתאנה הנוטה לגינה הר״ש מתאר את העומד בגינה ומשנת ארץ ישראל מדגישה את הנוף. בסולם שמעל כתלים נמוכים המבחנים עשויים להיפרד. קהתי מתאר עלייה על האילן עצמו. אין כאן ייחוס לשיריליו של דין העומד בגובה הענפים על שלב נפרד.
-- Kehati on Mishnah Maasrot 3:8:1
-- Rash MiShantz on Mishnah Maasrot 3:10:3
-- Mishnat Eretz Yisrael on Mishnah Maasrot 3:10:2
-- Amsterdam 1746 · YD 331:90, lower center, overhanging fig tree, NLI image 508
-- Chatam Sofer invokes ladders whose weight fixes them in place for Shabbat. Even granting permanence above low walls, the printed liability for combining figs still turns on where the picker gathers them. Permanence alone does not show that Derekh Emunah counts one rung as a separate domain.
-- החתם סופר מזכיר סולמות שכובדם קובעם לעניין שבת. גם אם הסולם קבוע מעל כתלים נמוכים, החיוב שבדפוס בצירוף תאנים עדיין תלוי במקום האיסוף. מן הקביעות בלבד אין ראיה שדרך אמונה מחשיב שלב יחיד לרשות אחרת.
-- Kehati on Mishnah Maasrot 3:8:1
-- Responsa Chatam Sofer, Orach Chayim 89:8
-- Amsterdam 1746 · YD 331:89, lower center, combining figs, NLI image 508
-- Ritva reports a distinction between permission to use the wall top and joining the courtyards for an eruv. This cautions against assigning the rung every legal effect of a ladder. Kessef Mishneh traces the exception to climbing the fig tree. Neither source extends Derekh Emunah’s separate domain to a rung inside high walls.
-- הריטב״א מביא חילוק בין היתר שימוש בראש הכותל לעירוב החצרות יחד. לפיכך יש להיזהר מייחוס כל דיני הסולם לשלב בודד. הכסף משנה מפנה למשנה על העלייה לראש התאנה. אין מכאן הרחבה של הרשות הנפרדת שבדרך אמונה לשלב שבין כתלים גבוהים.
-- Ritva on Eruvin 77b:3
-- Kessef Mishneh on Mishneh Torah, Tithes 4:15:2
-- Amsterdam 1746 · YD 331:89, lower center, combining figs, NLI image 508
-- Amsterdam 1746 · YD 331:90, lower center, overhanging fig tree, NLI image 508
theorem thirdReview :
    (run 2)[0]? = some .yes ∧
    (run 2)[1]? = some .no ∧
    (run 3)[1]? = some .no := by decide

-- Fourth review. Checks use current answers. Inferences for study only.
-- Ohalei Zeraim 156 reads Sirilio as putting the picker outside the courtyard when the canopy rises above the walls. That favors exemption on a height test. His example still has the picker in the tree. The printed cluster rule shows why combining fruit matters if the rung remains in the courtyard. R. Akiva Eiger’s comparison of tree and ladder for climbing does not settle their status for eating.
-- אהלי זרעים קנו מפרש שלשיריליו הקוטף מחוץ לחצר כשהנוף מעל לחומות. לפי מבחן גובה יש כאן צד לפטור. בדוגמה שלו הקוטף עדיין באילן. דין האשכול שבדפוס מבהיר את חשיבות הצירוף אם השלב נחשב בתוך החצר. ההשוואה של רבי עקיבא איגר בין עץ לסולם לעניין טיפוס אינה מכריעה את מעמדם לעניין אכילה.
-- The Tosefta exempts a roof, but R. Yehosef in Melekhet Shelomoh asks how the figs reached it. Elevation alone cannot supply a ruling for a rung.
-- התוספתא פוטרת גג אך רבי יהוסף במלאכת שלמה מברר כיצד הועלו התאנים. מגובה בלבד אין לפסוק בשלב.
-- Tosefta Maasrot 2:21
-- Melekhet Shelomoh on Mishnah Maasrot 3:6:2
-- Mishnat Eretz Yisrael on Mishnah Maasrot 3:9:3
-- Teshuvot Rabbi Akiva Eiger 14:10
-- Amsterdam 1746 · YD 331:91, lower center, cluster, NLI image 508
-- Ohalei Zeraim 156 · p. 17, upper left, on Sirilio
-- Above low walls, one argument for exemption is that even a large meal in the tree is casual. Derekh Emunah’s reported test instead asks whether this spot is a separate domain. Schmidt doubts that for a ladder and expressly leaves the fixed case open.
-- מעל כתלים נמוכים אפשר לצדד בפטור משום שגם סעודה גדולה באילן היא עראי. המבחן המובא בשם דרך אמונה הוא אם המקום רשות אחרת. שמידט מפקפק בזה בסולם ומשאיר במפורש את הסולם הקבוע בספק.
-- R. Akiva Eiger tests a tree used as a ladder for an eruv. Functional equivalence for climbing does not establish a place for eating.
-- רבי עקיבא איגר בוחן אילן המשמש סולם לעניין עירוב. שוויון בתפקיד הטיפוס אינו מכריע מהו מקום האכילה.
-- Mishnat Eretz Yisrael on Mishnah Maasrot 3:8:6
-- Teshuvot Rabbi Akiva Eiger 14:10
-- Amsterdam 1746 · YD 331:87, center, gathering grain, NLI image 508
-- Ohalei Zeraim 148 · p. 30, upper right, Schmidt §2
-- Inside high walls, Schreiber’s chair question isolates whether standing on a support differs from standing on the ground. Rav Pealim discusses a chair as a domain with width and height for Shabbat. Derekh Emunah supplies no such dimensions here for a fixed rung.
-- בין כתלים גבוהים שאלת הכיסא של שרייבר מבודדת את ההבדל בין עמידה על חפץ לעמידה על הקרקע. רב פעלים דן בכיסא כרשות לפי רוחב וגובה לעניין שבת. אין כאן שיעורים כאלה בדרך אמונה לגבי שלב קבוע.
-- Schreiber asks about the chair and expressly extends the tree rule to high walls. He does not expressly give the chair or a fixed rung the tree’s status.
-- שרייבר שואל על הכיסא ומחיל בפירוש את דין האילן גם בכתלים גבוהים. אין אצלו קביעה מפורשת שכיסא או שלב קבוע דינם כאילן.
-- Mishnat Eretz Yisrael on Mishnah Maasrot 3:8:6
-- Responsa Rav Pealim, Volume I, Orach Chayim 25:19
-- Mishnat Eretz Yisrael on Mishnah Maasrot 3:9:3
-- Amsterdam 1746 · YD 331:91, lower center, cluster, NLI image 508
-- Amsterdam 1746 · YD 331:87, center, gathering grain, NLI image 508
-- Ohalei Zeraim 158 · p. 14, upper right, Schreiber’s chair question
theorem fourthReview :
    (run 2)[0]? = some .yes ∧
    (run 2)[1]? = some .no ∧
    (run 3)[1]? = some .no := by decide

-- Fifth review. Checks use current answers. Inferences for study only.
-- We read Sirilio’s low walls as marking the boundary of the protected courtyard. Rambam makes protection relevant to tithes. Tosafot distinguish acquisition within the walls from Shabbat jurisdiction above them. On the protected-space analogy the picker gathers and eats above the enclosure, even on a rung. We therefore infer exemption.
-- אנו קוראים את תנאי הכתלים הנמוכים של שיריליו כמציין את גבול החצר המשתמרת. הרמב״ם מצריך שמירה לעניין מעשר. התוספות מבדילים בין קניין בתוך המחיצות לרשות שבת שמעליהן. לפי ההשוואה למקום המשתמר הקוטף מצרף ואוכל מעל לתחום המוקף גם בעומדו על שלב, ומכאן הסקנו פטור.
-- Rav Pealim presumes a thrown object descended inside. The figs stay aloft. If low walls are only a prerequisite for exemption on the tree itself, Sirilio’s report leaves the rung undecided.
-- רב פעלים מסתמך על חזקה שהחפץ שנזרק ירד פנימה. התאנים נשארו למעלה. אם כתלים נמוכים הם רק תנאי לפטור על האילן עצמו, אין בדברי שיריליו הכרעה בשלב.
-- Rambam on Mishnah Maasrot 3:5:1
-- Tosafot on Gittin 79a:4:1
-- Responsa Rav Pealim, Volume I, Even HaEzer 11:22
-- Ohalei Zeraim 156 · p. 17, upper left, height of walls in Sirilio
-- Schreiber reports that standing on the tree counts even below its top. The support matters more than height. Rashba describes stick-like rungs. Maharsham discusses a tree as a means of access for an eruv. We treat this fixed rung without a landing as access only, still in ordinary courtyard air even above low walls. On this reading the exemption does not apply.
-- שרייבר מביא שעמידה על האילן מועילה אף מתחת לראשו. מקום העמידה חשוב מהגובה. הרשב״א מתאר שלבים כמקלות והמהרש״ם דן באילן כאמצעי מעבר לעניין עירוב. אנו מחשיבים את השלב הקבוע ללא משטח כאמצעי עלייה בלבד, באוויר החצר הרגיל אף מעל לכתלים נמוכים. לפי קריאה זו אין פטור.
-- Schmidt expressly leaves a fixed ladder in doubt. Our inference assumes that fastening an access rung does not create a separate place. Derekh Emunah gives no explicit ladder ruling here.
-- שמידט מסתפק במפורש בסולם קבוע. ההסקה מניחה שקיבוע שלב לעלייה אינו יוצר מקום לעצמו. אין כאן הכרעה מפורשת בדרך אמונה בעניין הסולם.
-- Rashba on Eruvin 77b:5
-- Teshuvot Maharsham Volume III 97:2
-- Ohalei Zeraim 158 · p. 14, right §3, where the picker stands
-- Ohalei Zeraim 158 · p. 14, right §3, ordinary airspace
-- Ohalei Zeraim 148 · p. 30, upper right §2, open qualification
-- Within high walls, the report expressly distinguishes the tree from ordinary courtyard air. Mishnat Eretz Yisrael describes a projecting landing. The ladder here has none. Reading its rung as a means of access within that air, we infer no exemption despite the height.
-- בתוך כתלים גבוהים הדיווח מבחין במפורש בין האילן לאוויר החצר הרגיל. משנת ארץ ישראל מתארת מרפסת הבולטת מן הקיר. לסולם הנדון אין משטח כזה. בקריאת השלב כאמצעי גישה בתוך אוויר החצר הסקנו שאין פטור למרות הגובה.
-- Chatam Sofer considers a view treating rungs as the essential part of a ladder for utensil law. That need not give the rung independent space for tithes. Schmidt’s question about permanence still tests this assumption.
-- החתם סופר דן בדעה הרואה בשלבים את עיקר הסולם בדיני כלים. מכאן אין הכרח שהשלב הוא רשות לעצמו למעשר. שאלת שמידט על קביעות עדיין מעמידה הנחה זו למבחן.
-- Rashba on Eruvin 77b:5
-- Responsa Chatam Sofer, Yoreh De'ah 206:9
-- Mishnat Eretz Yisrael on Mishnah Maasrot 3:6:2
-- Ohalei Zeraim 158 · p. 14, right §3, where the picker stands
-- Ohalei Zeraim 158 · p. 14, right §3, ordinary airspace
-- Ohalei Zeraim 148 · p. 30, upper right §2, open qualification
theorem fifthReview :
    (run 2)[0]? = some .yes ∧
    (run 2)[1]? = some .no ∧
    (run 3)[1]? = some .no := by decide

theorem checked : certificate 2 run
    [[.yes, .yes],
     [.no, .yes],
     [.yes, .no],
     [.no, .no]]
    true [1, 1, 2, 1] = true := by decide

end Machloket.yd_331_89
