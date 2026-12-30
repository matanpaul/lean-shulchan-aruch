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

namespace Machloket.yd_94_1

-- After a brief dip of a metal spoon used hot within 24 hours, must the measure cover the entire spoon? / בתחיבה קצרה של כף מתכת בת יומה, האם יש לשער כנגד כולה?
-- Assume a fixed metal handle and heat throughout. We count the riveted handle as part of one spoon for the strict view. Radbaz reports stringency even at rivets. A moving hinge would need separate evidence about transfer. / מניחים ידית מתכת קבועה וחום בכל הכף. לדעה המחמירה אנו מחשיבים גם ידית המחוברת במסמרים כחלק מכף אחת. הרדב״ז מביא מנהג להחמיר אף במסמרים. מעבר בציר נע טעון ראיה אחרת.
-- f0 = Entire spoon immersed instead of just the bowl / כל הכף הוכנסה במקום חלקה הקעור בלבד
-- f1 = Handle riveted instead of cast in one piece / הידית מחוברת במסמרים במקום יציקה אחת

-- Strict view in Arukh HaShulchan / הדעה המחמירה בערוך השולחן (reported) · Arukh HaShulchan, Yoreh De'ah 94:6
-- דבכף של מתכת משערים בכולו אף אם תחב מקצתה
def position0 (_f0 _f1 : Bool) : Answer :=
  .yes

-- Arukh HaShulchan / ערוך השולחן (direct) · Arukh HaShulchan, Yoreh De'ah 94:6
-- מ"מ אינו מוליך בליעתו בכולו
def position1 (f0 _f1 : Bool) : Answer :=
  (if f0 then .yes else .no)

-- Shakh / ש״ך (direct) · Siftei Kohen on Shulchan Arukh, Yoreh De'ah 94:3:1
-- אינו מוליך בליעתו בכולו
def position2 (f0 _f1 : Bool) : Answer :=
  (if f0 then .yes else .no)

-- Custom reported by Radbaz / המנהג שמביא הרדב״ז (reported) · Teshuvot HaRadbaz Volume 6 2308:2
-- אבל נהגו העם כדברי המחמירין
def position3 (_f0 _f1 : Bool) : Answer :=
  .yes

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1),
   position2 (mask.testBit 0) (mask.testBit 1),
   position3 (mask.testBit 0) (mask.testBit 1)]

-- First review. Checks use current answers. Inferences for study only.
-- Tur and Be’er HaGolah trace the whole-spoon rule to R. Peretz. Pitchei Teshuva quotes Panim Meirot distinguishing actual heat throughout. Meshiv Davar discusses absorption separately from release. A rivet tests both whether the handle counts as part of one utensil and whether flavor travels through the joint. Radbaz reports a custom on rivets. We found no such statement from R. Peretz for release during this dip.
-- הטור ובאר הגולה מייחסים את השיעור כנגד הכף כולה לר׳ פרץ. פתחי תשובה מביא מפנים מאירות הבחנה לפי החום בפועל בכל הכלי. משיב דבר דן בבליעה בנפרד מפליטה. בחיבור במסמר נדרשת הכרעה אם הידית נחשבת חלק מכלי אחד ואם הטעם עובר בחיבור. הרדב״ז מעיד על מנהג במסמרים. לא מצאנו קביעה כזאת של ר׳ פרץ לעניין פליטה בתחיבה זו.
-- Tur, Yoreh De'ah 94:1
-- Be'er HaGolah on Shulchan Arukh, Yoreh De'ah 94:2
-- Pitchei Teshuva on Shulchan Arukh, Yoreh De'ah 94:3
-- Teshuvot Meshiv Davar, Volume II 23:2
-- Jerusalem 5718 · YD II, Pitchei Teshuva 94:3, left · PDF 149
-- Jerusalem 5718 · YD II, p. 414, YD 94:1, center · PDF 148
theorem reviewedAnswers :
    (run 2)[0]? = some .yes := by decide

-- Further review. Checks use current answers. Inferences for study only.
-- Prisha reports R. Peretz’s rule for metal. In print Shakh quotes Maharshal excluding a knife handle when the depth of the cut is uncertain. Here the dip depth is known. Magen Avraham worries about residue at rivets, Radbaz asks about absorption and R. Akiva Eiger distinguishes a dip from fire heating. None tells us whether R. Peretz counts release through a dry riveted joint.
-- הפרישה מביא את דין המתכת של ר׳ פרץ. הש״ך בדפוס מצטט את המהרש״ל המוציא את קת הסכין מן השיעור כשעומק החיתוך מסופק. כאן עומק התחיבה ידוע. המגן אברהם חושש לשאריות בגומות המסמרים, הרדב״ז נשאל על בליעה ורעק״א מבחין בין תחיבה לחימום באש. אין מכאן הכרעה אם ר׳ פרץ משער גם כנגד פליטה דרך חיבור יבש במסמר.
-- Prisha, Yoreh De'ah 94:2:1
-- Magen Avraham 451:5
-- Siftei Kohen on Shulchan Arukh, Yoreh De'ah 94:28:1
-- Teshuvot Rabbi Akiva Eiger 26:1
-- Teshuvot HaRadbaz Volume 6 2308:1
-- Jerusalem 5718 · YD II, Shakh 94:28, lower right, quoting Maharshal · PDF 153
-- Jerusalem 5718 · YD II, Shakh 94:1, upper right · PDF 148
theorem furtherReview :
    (run 2)[0]? = some .yes := by decide

-- Third review. Checks use current answers. Inferences for study only.
-- Arukh HaShulchan explains that the strict view counts flavor released from above the dip line. Kereti disputes that very transfer. The knife ruling excludes the handle and Rav Pealim quotes a whole-spoon measure when the depth is uncertain. Neither settles whether the strict view carries flavor across a rivet at a known depth.
-- ערוך השולחן מסביר שהמחמיר חושש לפליטה מלמעלה ממקום התחיבה. הכרתי חולק על עצם המעבר הזה. בדין הסכין הקת יוצאת מן החשבון ורב פעלים מצטט שיעור כנגד כל הכף בספק עד היכן נתחבה. עדיין לא נתברר אם למחמיר עוברת הפליטה דרך מסמר כשעומק התחיבה ידוע.
-- Arukh HaShulchan, Yoreh De'ah 98:52
-- Kereti on Shulchan Arukh, Yoreh De'ah 94:4
-- Responsa Rav Pealim, Volume I, Yoreh Deah 13:2
-- Arukh HaShulchan, Yoreh De'ah 94:29
-- Arukh HaShulchan · YD 98:52, I, p. 9, upper left · PDF 463
-- Arukh HaShulchan · YD 94:29, I, lower left · PDF 442
theorem thirdReview :
    (run 2)[0]? = some .yes := by decide

-- Fourth review. Checks use current answers. Inferences for study only.
-- R. Akiva Eiger raises the precise objection that a pinned handle might count as a second utensil even when hot. Yad Avraham argues for release throughout one spoon under certain conditions. Meshiv Davar considers absorption throughout a long knife. Neither identifies the joint as continuous metal for the strict opinion.
-- רבי עקיבא איגר מעלה במפורש אפשרות שיד המחוברת ביתדות נחשבת לכלי שני אף כשהיא חמה. יד אברהם מצדד בתנאים מסוימים בפליטה מכל הכף. משיב דבר דן בבליעה בכל סכין ארוכה. אין בדבריהם קביעה שלשיטה המחמירה החיבור נחשב גוש מתכת אחד.
-- Even the requirement to purge handles can follow from direct spills, as Taz explains, so it cannot establish release across a dry rivet.
-- גם חיוב הגעלת ידות יכול לנבוע ממגע ישיר בחמץ כהסבר הט״ז, ולכן אינו מוכיח פליטה דרך מסמר יבש.
-- Rabbi Akiva Eiger on Shulchan Arukh, Orach Chayim 451:8
-- Yad Avraham on Shulchan Arukh, Yoreh Deah 94:3
-- Teshuvot Meshiv Davar, Volume II, Chiddushei Yoreh De'ah 33
-- Turei Zahav on Shulchan Arukh, Orach Chayim 451:17
-- Arukh HaShulchan · YD 94:6, I, p. 88, left, distinction about release · PDF 438
-- Arukh HaShulchan · YD 94:1, I, p. 88, upper right, whole-spoon view · PDF 438
theorem fourthReview :
    (run 2)[0]? = some .yes := by decide

-- Fifth review. Checks use current answers. Inferences for study only.
-- R. Akiva Eiger reads R. Peretz as counting the whole spoon if hot throughout. Yet even pots touching over a fire fall under the separate-vessel rule of the Gra and Arukh HaShulchan. Taking Eiger’s suggestion in the preceding gloss that a pinned handle is a second vessel would exclude it here despite heat. Maharshal quotes R. Peretz, then adopts the competing view. His exclusion of the handle concerns unknown immersion depth.
-- רבי עקיבא איגר קורא את רבנו פרץ כמצריך שיעור כנגד כל הכף אם כולה חמה. אולם גם קדרות נוגעות אצל האש כפופות לדין כלים נפרדים שבגר״א ובערוך השולחן. אם נקבל את האפשרות שבהגהה הקודמת שיד המחוברת ביתדות נחשבת לכלי נפרד, לא נצרף אותה כאן אף שהיא חמה. המהרש״ל מביא את רבנו פרץ אך מכריע כדעה החולקת. הוא מוציא את היד מן החשבון כשהיקף התחיבה אינו ידוע.
-- Maharam reports purging pans with riveted rims by the way they absorbed. This tests a composite utensil, but leaves dry transfer between parts unmeasured. R. Peretz’s classification of this joint remains decisive.
-- המהר״ם מביא הגעלת מחבתות ששפתן מחוברת במסמרים לפי הכלל כבולעו כך פולטו. זהו כלי מורכב, אך לא נמדד מעבר יבש בין חלקיו. עדיין נחוץ סיווגו של החיבור לדעת רבנו פרץ.
-- Rabbi Akiva Eiger on Shulchan Arukh, Orach Chayim 451:9
-- Arukh HaShulchan, Yoreh De'ah 92:54
-- Arukh HaShulchan, Yoreh De'ah 105:42
-- Beur HaGra on Shulchan Arukh, Yoreh De'ah 92:41
-- Teshuvot Maharam, Lemberg Edition 117:1
-- Yam shel Shelomoh on Chullin 7:41:2
-- Arukh HaShulchan · YD 92:54, I, p. 84, right, dry contact · PDF 434
theorem fifthReview :
    (run 2)[0]? = some .yes := by decide

-- Sixth review. Checks use current answers. Inferences for study only.
-- We count a permanently riveted metal handle, assuming the whole spoon gets hot. Arukh HaShulchan calls riveted handles “handles of the utensils” in OC 451:26 and treats a fixed handle as part of the utensil for immersion. In §22 he asks what follows if taste travels to a handle. It returns by the same route, as Mishnah Berurah explains for purging. We apply that reasoning to the strict view he reports in YD 94:6. Chatam Sofer rejects counting steam exposure alone.
-- אנו מצרפים יד מתכת הקבועה במסמרים, בהנחה שכל הכף מתחממת. ערוך השולחן מכנה גם ידות המחוברות במסמרים ״ידות הכלים״ באו״ח תנא כו, ולעניין טבילה דן ביד קבועה כחלק מהכלי. בסעיף כב הוא שואל מה הדין אם הבליעה עוברת ליד. היא חוזרת באותה דרך, כפי שמבאר המשנה ברורה לעניין הגעלה. אנו מיישמים נימוק זה בשיטה המחמירה שהוא מביא ביו״ד צד ו. החתם סופר דוחה צירוף מחמת ההבל בלבד.
-- Even wood counts for immersion, and the rivet passage concerns cleaning crevices. Neither proves transfer. If the joint separates two utensils as R. Akiva Eiger suggests, heat alone cannot bridge it. R. Peretz does not address rivets expressly.
-- גם יד עץ נחשבת לעניין טבילה והדיון במסמרים עוסק בניקוי גומות. אין בכך הוכחה למעבר טעם. אם החיבור מפריד בין שני כלים כהצעת רבי עקיבא איגר, אין די בחום. רבנו פרץ אינו מזכיר מסמרים במפורש.
-- Arukh HaShulchan, Orach Chaim 451:22
-- Arukh HaShulchan, Orach Chaim 451:26
-- Arukh HaShulchan, Yoreh De'ah 120:16
-- Mishnah Berurah 451:69
-- Responsa Chatam Sofer, Yoreh De'ah 82:9
-- Arukh HaShulchan · OC III, 451:22, p. 57, lower left · PDF 55
-- Arukh HaShulchan · OC III, 451:26, p. 58, upper left · PDF 56
-- Arukh HaShulchan · YD I, 120:16, p. 152, upper left · PDF 606
theorem sixthReview :
    (run 2)[0]? = some .yes := by decide

theorem checked : certificate 2 run
    [[.yes, .no, .no, .yes],
     [.yes, .yes, .yes, .yes],
     [.yes, .no, .no, .yes],
     [.yes, .yes, .yes, .yes]]
    true [0, 0, 2, 2] = true := by decide

end Machloket.yd_94_1
