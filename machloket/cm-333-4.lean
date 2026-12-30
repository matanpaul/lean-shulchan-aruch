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

namespace Machloket.cm_333_4

-- Does a contractor who quits an eight-dinar job receive four dinars? / האם קבלן שחזר בו ממלאכה בשמונה דינרים מקבל ארבעה?
-- Assume uniform work priced proportionally. We apply a ceiling of the earned share and the contract balance after completion costs. Shakh leaves his half-work proposal for study. The quarter cases test only whether four is possible. / מניחים מלאכה אחידה בתמחור יחסי. הגבול הוא שווי החלק שנעשה ולא יותר מהיתרה לאחר הוצאות ההשלמה. הש״ך משאיר את הצעתו בחצי מלאכה בצריך עיון. ברבע נבדק רק אם ייתכנו ארבעה דינרים.
-- f0 = Half the work is done instead of a quarter / הושלמה מחצית המלאכה במקום רבע
-- f1 = Finishing costs six dinars instead of two / ההשלמה עולה שישה דינרים במקום שניים

-- Sema / סמ״ע (direct) · Me'irat Einayim on Shulchan Arukh, Choshen Mishpat 333:16
-- ובהוזלו שמין מה שעשה
def position0 (f0 f1 : Bool) : Answer :=
  (if f0 then (if f1 then .no else .yes) else .no)

-- Shakh’s proposal / הצעת הש״ך (direct) · Siftei Kohen on Shulchan Arukh, Choshen Mishpat 333:22:1
-- דאינו נותן לו רק ב' דינרים
def position1 (_f0 _f1 : Bool) : Answer :=
  .no

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

-- First review. Checks use current answers. Inferences for study only.
-- The printed Shakh awards nothing when completion consumes all eight. Be’er HaGolah explains the budget, and Noda BiYehudah confirms that the withdrawing contractor bears the disadvantage. Applying this ceiling, six for completion leaves at most two. That rules out four at a quarter done without inferring an exact award.
-- בדפוס הש״ך אין תשלום כשגמר המלאכה עולה את כל השמונה. באר הגולה מבאר את גבול ההוצאה, ונודע ביהודה מאשר שיד הקבלן החוזר בו על התחתונה. בהחלת תקרה זו, כשגמר המלאכה עולה שישה נותרו לכל היותר שניים. ארבעה אינם אפשריים גם ברבע מלאכה, בלי לקבוע סכום מדויק.
-- Be'er HaGolah on Shulchan Arukh, Choshen Mishpat 333:16
-- Noda BiYehudah I, Choshen Mishpat 30:17
-- Jerusalem 5720 · CM III, Shakh 333:21, 24b, top · PDF 428
-- Jerusalem 5720 · CM III, Be’er HaGolah 333:16, 24b, top right · PDF 428
-- When finishing costs two, we infer a ceiling from the agreed share of uniform work. Mareh HaPanim allows the agreed half and explains that Raavad’s stricter reading can reduce it. Shakh explores that stricter reading. A quarter of eight earns at most two on this inference. Shakh gives no exact quarter rate. The first figure in his quotation of R. Dosa reads six, compared with five in the digital Tosefta and three in the digital Yerushalmi. Penei Moshe explicitly emends it to six.
-- כשגמר המלאכה עולה שניים אנו מסיקים תקרה לפי חלקו של הקבלן בעבודה אחידה. מראה הפנים מזכה בחצי השכר המוסכם על חצי העבודה ומסביר שלפי הראב״ד אפשר להפחית גם מזה. הש״ך דן בפירוש המחמיר הזה. לפי הסקה זו לרבע מתוך שמונה מגיעים לכל היותר שניים. הש״ך לא חישב רבע במפורש. בסכום הראשון בציטוט רבי דוסא מופיע ו׳ בדפוס הש״ך, ה׳ בתוספתא הדיגיטלית וג׳ בירושלמי הדיגיטלי. פני משה מגיה במפורש לשישה.
-- Mareh HaPanim on Jerusalem Talmud Bava Metzia 6:1:3:1
-- Mareh HaPanim on Jerusalem Talmud Bava Metzia 6:1
-- Siftei Kohen on Shulchan Arukh, Choshen Mishpat 333:22
-- Tosefta Bava Metzia 7:1
-- Jerusalem Talmud Bava Metzia 6:1:3
-- Penei Moshe on Jerusalem Talmud Bava Metzia 6:1:3:7
-- Jerusalem 5720 · CM III, Shakh 333:22, 24b, middle, quotation · PDF 428
theorem reviewedAnswers :
    (run 2)[1]? = some .no ∧
    (run 0)[1]? = some .no := by decide

theorem checked : certificate 2 run
    [[.no, .no],
     [.yes, .no],
     [.no, .no],
     [.no, .no]]
    true [1, 1, 1, 1] = true := by decide

end Machloket.cm_333_4
