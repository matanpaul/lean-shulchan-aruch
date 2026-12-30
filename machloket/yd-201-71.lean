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

namespace Machloket.yd_201_71

-- After definite immersion in an unidentified pool, does the presumption of prior impurity control? / לאחר טבילה ודאית במקווה שאין זוכרים את זהותו, האם חזקת הטומאה מכריעה?
-- The leniency here concerns a light derivative impurity. Shoel uMeshiv offers competing considerations about fixed sites. We leave the effect of a majority of full pools open. / ההקלה כאן נוגעת לוולד הטומאה קל. בשואל ומשיב עולים שיקולים שונים בדין מקומות קבועים. השפעת רוב המקוואות השלמים נשארת פתוחה.
-- f0 = Light derivative rabbinic impurity instead of Torah-level impurity / ולד הטומאה מדרבנן במקום טומאה מן התורה
-- f1 = Two full pools instead of one beside the single deficient pool / שני מקוואות שלמים במקום אחד לצד מקווה חסר אחד

-- Taz / ט״ז (reported) · Pitchei Teshuva on Shulchan Arukh, Yoreh De'ah 201:44
-- לפי שכאן מיירי אפילו בטמא טומאה דרבנן
def position0 (_f0 f1 : Bool) : Answer :=
  (if f1 then .unknown else .yes)

-- Mishneh LaMelekh / משנה למלך (reported) · Pitchei Teshuva on Shulchan Arukh, Yoreh De'ah 201:44
-- וגם המחבר שהעתיק לשונו מיירי דוקא בטומאה דאורייתא
def position1 (f0 f1 : Bool) : Answer :=
  (if f0 then (if f1 then .unknown else .no) else (if f1 then .unknown else .yes))

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.yes, .yes],
     [.yes, .no],
     [.unknown, .unknown],
     [.unknown, .unknown]]
    true [1, 1, 1, 1] = true := by decide

end Machloket.yd_201_71
