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

namespace Machloket.yd_84_12

-- At twelve months, does this reading raise a preservation doubt about ants solely because of the medium? / בתום שנים עשר חודש, האם לפי קריאה זו עצם סוג הנוזל מעורר ספק בשימור הנמלים?
-- The objection challenges a blanket extension to liquids. Sugar’s preserving effect needs separate evidence. Arukh HaShulchan distinguishes intact insects from dissolving fragments. / ההשגה היא על הכללת כל נוזל. כוח השימור של סוכר טעון ראיה משלו. ערוך השולחן מבחין בין שרץ שלם לשברים הנימוחים.
-- f0 = Plain water instead of honey / מים רגילים במקום דבש
-- f1 = Only fragments remain, instead of whole bodies / נותרו רק שברים במקום נמלים שלמות

-- Broad view in Kaf HaChayim / הדעה המרחיבה בכף החיים (reported) · Kaf HaChayim on Shulchan Arukh, Yoreh De'ah 84:129:1
-- דלאו דוקא דבש אלא ה"ה מים וכל דבר לח
def position0 (_f0 f1 : Bool) : Answer :=
  (if f1 then .no else .yes)

-- Kenesset HaGedolah / כנסת הגדולה (reported) · Kaf HaChayim on Shulchan Arukh, Yoreh De'ah 84:129:1
-- ואין נראה לי כן. כנה"ג
def position1 (f0 f1 : Bool) : Answer :=
  (if f0 then .no else (if f1 then .no else .yes))

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

-- First review. Checks use current answers. Inferences for study only.
-- Both readings concern the preservation of intact ants. Kaf HaChayim §125 cites Kenesset HaGedolah among those distinguishing cut pieces. Shakh reports the distinction from Rashba. We therefore infer no preservation doubt from honey alone for detached fragments. The printed Arukh HaShulchan leaves the time needed for dissolution uncertain. A slight break during cooking can still leave a whole creature in law.
-- שתי הקריאות עוסקות בשימור נמלים שלמות. כף החיים באות קכה מונה את כנסת הגדולה בין המבחינים בדברים חתוכים. הש״ך מביא את ההבחנה בשם הרשב״א. לפיכך אנו מסיקים שבחלקים שנפרדו אין ספק שימור מחמת הדבש לבדו. בדפוס ערוך השולחן נותר ספק כמה זמן דרוש למיחוי. בהתפוררות מועטה בבישול עדיין ייתכן דין ברייה.
-- Kaf HaChayim on Shulchan Arukh, Yoreh De'ah 84:125:1
-- Siftei Kohen on Shulchan Arukh, Yoreh De'ah 84:37:1
-- Peri Megadim on Yoreh De'ah, Siftei Da'at 84:37:1
-- Jerusalem 5718 · YD II, Shakh 84:37, left · PDF 99
-- Arukh HaShulchan YD 84:83 · I, PDF 387, right
-- Kenesset HaGedolah rejects extending the honey concern to water as a class. Together with his distinction for cut pieces, that yields no such doubt for detached fragments in plain water. Teshuva MeAhava discusses insects in fruit with vinegar and honey, a different mixture.
-- כנסת הגדולה דוחה את ההכללה מדבש למים. בצירוף הבחנתו בדברים חתוכים אנו מסיקים שאין חשש שימור כזה בחלקים נפרדים במים רגילים. תשובה מאהבה דן בשרצים בפירות עם חומץ ודבש, תערובת אחרת.
-- Kaf HaChayim on Shulchan Arukh, Yoreh De'ah 84:125:1
-- Teshuva MeAhava Part I 94:3
-- Jerusalem 5718 · YD II, Shakh 84:37, left · PDF 99
-- Arukh HaShulchan YD 84:83 · I, PDF 387, right
-- The broad report extends the doubt to liquids. The printed distinction between whole bodies and pieces concerns honey’s own action. Neither that distinction nor the vinegar and honey case establishes how plain water acts on fragments.
-- הדעה המרחיבה מחילה את הספק על משקים. ההבחנה בדפוס בין שלמים לחתוכים מתייחסת לפעולת הדבש. אין ללמוד ממנה או מן הדיון בתערובת חומץ ודבש מה פעולת מים רגילים על החלקים.
-- Kaf HaChayim on Shulchan Arukh, Yoreh De'ah 84:125:1
-- Teshuva MeAhava Part I 94:3
-- Jerusalem 5718 · YD II, Shakh 84:37, left · PDF 99
-- Arukh HaShulchan YD 84:83 · I, PDF 387, right
theorem reviewedAnswers :
    (run 2)[0]? = some .no ∧
    (run 2)[1]? = some .no ∧
    (run 3)[1]? = some .no ∧
    (run 3)[0]? = some .no := by decide

-- Further review. Checks use current answers. Inferences for study only.
-- The printed central text omits “whole”. Shakh’s opening words include it. Rashba’s parallel responsum separates two properties of honey and expressly assigns preservation to whole objects. Ba’er Hetev retains that limit. We read the extension in Kaf HaChayim as changing the liquid alone. On that reading detached pieces in water fall outside this particular doubt. Kereti’s qualification cautions against assuming that pieces always dissolve.
-- בנוסח המרכזי בדפוס חסרה המילה ״השלמים״, ובדיבור המתחיל של הש״ך היא מופיעה. בתשובה המקבילה הרשב״א מונה שתי סגולות לדבש ומייחס את השימור לדברים שלמים. באר היטב שומר על הגבלה זו. אנו קוראים את ההרחבה שבכף החיים כשינוי הנוזל בלבד. לפי זה חלקים נפרדים במים אינם בכלל ספק שימור זה. מלשון הכרתי אין להסיק שהחלקים תמיד נימוחים.
-- Teshuvot haRashba Meyuchas LehaRamban 171:2
-- Kereti on Shulchan Arukh, Yoreh De'ah 84:20
-- Ba'er Hetev on Shulchan Arukh, Yoreh De'ah 84:27
-- Jerusalem 5718 · YD II, 84:12, center · PDF 99
-- Jerusalem 5718 · YD II, Shakh 84:37, left, opening words · PDF 99
theorem furtherReview :
    (run 3)[0]? = some .no := by decide

theorem checked : certificate 2 run
    [[.yes, .yes],
     [.yes, .no],
     [.no, .no],
     [.no, .no]]
    true [1, 1, 1, 1] = true := by decide

end Machloket.yd_84_12
