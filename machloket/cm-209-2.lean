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

namespace Machloket.cm_209_2

-- Does the description suffice in the chametz sale discussed by Be’er Yitzchak? / האם תיאור החמץ מספיק במכירה הנידונה בבאר יצחק?
-- For planning, ask whether to rely on the description in advance. The strict model also requires listing after the sale. Be’er Yitzchak relies on safeguards specific to this sale. / בתכנון השאלה היא אם לסמוך על התיאור מראש. המודל המחמיר מצריך פירוט גם בדיעבד. באר יצחק מצרף אמצעי חיזוק המיוחדים למכירה זו.
-- f0 = Each kind listed instead of one collective label / פירוט כל מין במקום כותרת כוללת
-- f1 = After the sale instead of planning it / בדיעבד במקום לכתחילה

-- Mekor Chayim / מקור חיים (reported) · Be'er Yitzchak, Orach Chayim 6:1
-- דצריך לפרש כל מין ומין
def position0 (f0 _f1 : Bool) : Answer :=
  (if f0 then .yes else .no)

-- Be’er Yitzchak / באר יצחק (direct) · Be'er Yitzchak, Orach Chayim 6:1
-- אך בדיעבד יש להקל אף בלא פירש המינין בפרטות
def position1 (f0 f1 : Bool) : Answer :=
  (if f0 then .yes else (if f1 then .yes else .no))

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

-- First review. Checks use current answers. Inferences for study only.
-- Pitchei Teshuva quotes Be’er Yitzchak’s safeguard of three appraisers. His own closing line still says “after the fact”. In print, Kessef HaKodashim worries about unspecified kinds. Shoel uMeshiv questions relying on possession alone in a sealed-vinegar case. Neither supplies advance permission or a prohibition in Be’er Yitzchak’s name.
-- פתחי תשובה מביא את נימוק באר יצחק ששמים את המחיר בשלושה. באר יצחק עצמו מסיים בלשון ״בדיעבד״. בדפוס כסף הקדשים חושש כשאין פירוט המינים. שואל ומשיב דן בחבית חומץ סגורה ומפקפק בהסתמכות על החזקה לבדה. אין מכאן היתר או איסור לכתחילה בשם באר יצחק.
-- Be'er Yitzchak, Orach Chayim 6:2
-- Pitchei Teshuva on Shulchan Arukh, Choshen Mishpat 209:1
-- Kessef HaKodashim on Shulchan Arukh, Choshen Mishpat 209:1
-- Shoel uMeshiv Mahadura III 2:148:2
-- Jerusalem 5720 · CM III, 209:2, 114b, center · PDF 132
-- Jerusalem 5720 · CM III, Kessef HaKodashim on 209:2, 115a, middle left · PDF 133
theorem reviewedAnswers :
    (run 0)[1]? = some .no := by decide

-- Further review. Checks use current answers. Inferences for study only.
-- Sema points to the buyer’s ignorance. The printed Pitchei Teshuva quotes Be’er Yitzchak’s answer about valuation. B’Mareh HaBazak expressly recommends three appraisers for future sales and, in note 2, dispenses with itemization on that basis. Whether to name the appraisers is a separate doubt in Pitchei Teshuva 12:9. The prospective permission is the later responsum’s. Be’er Yitzchak himself twice limits his conclusion to a completed sale.
-- הסמ״ע מדגיש שהקונה אינו יודע מה קנה. פתחי תשובה בדפוס מביא את סברת באר יצחק בעניין השומה. במראה הבזק ממליץ להבא על שומת שלושה ובהערה ב פוטר על סמך זה מפירוט המינים. בפתחי תשובה י״ב ט נידון ספק נפרד אם יש לנקוב בשמות השמאים. ההיתר לכתחילה הוא של התשובה המאוחרת. באר יצחק עצמו נוקט פעמיים לשון בדיעבד.
-- Me'irat Einayim on Shulchan Arukh, Choshen Mishpat 209:2
-- B'Mareh HaBazak Volume X 23:6
-- Pitchei Teshuva on Shulchan Arukh, Choshen Mishpat 12:9
-- Jerusalem 5720 · CM III, Pitchei Teshuva 209:1, 114b, right, below Be’er Hetev · PDF 132
theorem furtherReview :
    (run 0)[1]? = some .no := by decide

-- Third review. Checks use current answers. Inferences for study only.
-- Be’er Yitzchak’s opening question in §3 reports a local practice of using a collective description and asks about chametz after Passover. The original print closes §6 by excusing the omission after the fact. In print, Taz asks what possession settles when the buyer cannot tell straw from gold. Chatam Sofer includes an overlooked barrel under a broad clause while recommending care in pricing beforehand. His advice concerns price. Be’er Yitzchak’s own instructions for drafting the description remain unclear.
-- בתחילת הדיון בסימן ג מובא מנהג המקום לכתוב את המינים דרך כלל, והשאלה היא בדין חמץ שעבר עליו הפסח. בדפוס הראשון מסתיים סימן ו בהיתר בדיעבד כשלא פירטו את המינים. הט״ז בדפוס שואל מה מועילה תפיסה כשאין הקונה יודע אם תבן אם זהב. החתם סופר כולל חבית שנשמטה בלשון רחבה וממליץ לדקדק מראש בדמים. עצתו עוסקת במחיר. לא התברר כיצד היה הבאר יצחק מורה לנסח מראש את תיאור המינים.
-- Be'er Yitzchak, Orach Chayim 3:2
-- Turei Zahav on Shulchan Arukh, Choshen Mishpat 209:2
-- Responsa Chatam Sofer, Orach Chayim 108:9
-- Be’er Yitzchak OC §3 · Königsberg 5619, 8a, upper right, question · HebrewBooks 1024, p. 21
-- Be’er Yitzchak OC §6 · Königsberg 5619, 13b, foot of left column · HebrewBooks 1024, p. 32
-- Jerusalem 5720 · CM III, Taz 209:2, 115a, first lines at right under Turei Zahav · PDF 133
theorem thirdReview :
    (run 0)[1]? = some .no := by decide

-- Fourth review. Checks use current answers. Inferences for study only.
-- For drafting, we retain Mekor Chayim’s instruction to list each kind. Be’er Yitzchak quotes it and immediately introduces relief after the fact. He repeats that qualification at the end. Be’er Yitzchak also invokes the court procedure. Rivash rejects a blanket exchange despite a formal act of acquisition. Shakh reads the permissive precedent as involving an effective safeguard such as acquisition before a distinguished court. Netivot explains how acknowledgment establishes commitment. We take these safeguards to defend the completed sale.
-- בעת ניסוח השטר אנו משאירים על כנה את דרישת המקור חיים לפרט כל מין. באר יצחק מביא אותה ומיד מסייג את ההקלה לבדיעבד, וחוזר על הסייג בסוף דבריו. באר יצחק מסתמך גם על ההליך בבית הדין. הריב״ש פוסל החלפה כללית למרות הקניין. הש״ך מעמיד את המקור המכשיר באופן המועיל כגון קניין בבית דין חשוב. הנתיבות מסביר כיצד הודאה מלמדת על גמירות דעת. לקריאתנו אלה נימוקים לקיום עסקה שכבר נעשתה.
-- The question itself was retrospective, so “after the fact” might just describe the facts. We give weight to the contrast introduced by “but” and the repeated restriction. This is a drafting inference only.
-- השאלה עצמה נשאלה לאחר מעשה, ולכן ייתכן ש״בדיעבד״ רק מתאר את המקרה. אנו נותנים משקל למילת הניגוד ״אך״ ולחזרה על הסייג. זו הסקה לעניין ניסוח השטר בלבד.
-- Siftei Kohen on Shulchan Arukh, Choshen Mishpat 203:6:1
-- Teshuvot HaRivash 263:3
-- Netivot HaMishpat, Hidushim on Shulchan Arukh, Choshen Mishpat 207:45
-- Netivot HaMishpat, Hidushim on Shulchan Arukh, Choshen Mishpat 203:25
-- Be’er Yitzchak OC §6 · Königsberg 5619, 13b, opening distinction · HebrewBooks 1024, p. 32
-- Be’er Yitzchak OC §6 · Königsberg 5619, 13b, opening distinction · HebrewBooks 1024, p. 32
-- Be’er Yitzchak OC §6 · Königsberg 5619, 13b, left, court procedure · HebrewBooks 1024, p. 32
-- Be’er Yitzchak OC §6 · Königsberg 5619, 13b, left, qualification before the Shakh citation · HebrewBooks 1024, p. 32
theorem fourthReview :
    (run 0)[1]? = some .no := by decide

theorem checked : certificate 2 run
    [[.no, .no],
     [.yes, .yes],
     [.no, .yes],
     [.yes, .yes]]
    true [2, 2, 2, 2] = true := by decide

end Machloket.cm_209_2
