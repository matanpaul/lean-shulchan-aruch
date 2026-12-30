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
-- The disagreement concerns wall height. HeAtid distinguishes tree and courtyard. The tithing rule for a landing reached by a fixed ladder leaves the status of the rung itself open. / המחלוקת נוגעת לגובה הכתלים. ערוך השולחן העתיד מבחין בין האילן לחצר. דין המרפסת שעולים אליה בסולם קבוע אינו מכריע בדין השלב עצמו.
-- f0 = Courtyard walls reach the canopy instead of ending below it / כותלי החצר מגיעים לגובה הנוף במקום להסתיים מתחתיו
-- f1 = Picker stands on a fixed ladder beside the tree instead of in the tree / הקוטף עומד על סולם קבוע לצד העץ במקום על העץ עצמו

-- Sirilio in Melekhet Shelomoh / ר״ש שיריליו במלאכת שלמה (reported) · Melekhet Shelomoh on Mishnah Maasrot 3:8:4
-- ומיירי שאין גובה כותלי החצר עולה עד כנגד נופה של תאנה
def position0 (f0 f1 : Bool) : Answer :=
  (if f0 then (if f1 then .unknown else .no) else (if f1 then .unknown else .yes))

-- Derekh Emunah in Ohalei Zeraim / דרך אמונה באהלי זרעים (reported) · R. David Schreiber, Ohalei Zeraim 158, p. 14, §3 · citing Derekh Emunah
-- ואפילו אם כותלי החצר עולים עד כנגד ראש העץ
def position1 (_f0 f1 : Bool) : Answer :=
  (if f1 then .unknown else .yes)

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.yes, .yes],
     [.no, .yes],
     [.unknown, .unknown],
     [.unknown, .unknown]]
    true [1, 1, 1, 1] = true := by decide

end Machloket.yd_331_89
