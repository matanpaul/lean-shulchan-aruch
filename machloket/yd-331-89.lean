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
-- Assume a fixed rung at canopy height without a separate platform. The rules for a roof or landing need not apply to the rung. / מדובר בשלב קבוע בגובה הנוף ללא משטח עצמאי. אין הכרח להחיל עליו דין גג או משטח.
-- f0 = Courtyard walls reach the canopy instead of ending below it / כותלי החצר מגיעים לגובה הנוף במקום להסתיים מתחתיו
-- f1 = Picker stands on a fixed ladder beside the tree instead of in the tree / הקוטף עומד על סולם קבוע לצד העץ במקום על העץ עצמו

-- Sirilio in Melekhet Shelomoh / ר״ש שיריליו במלאכת שלמה (reported) · Melekhet Shelomoh on Mishnah Maasrot 3:8:4
-- ומיירי שאין גובה כותלי החצר עולה עד כנגד נופה של תאנה
def position0 (f0 f1 : Bool) : Answer :=
  (if f0 then .no else (if f1 then .unknown else .yes))

-- Derekh Emunah in Ohalei Zeraim / דרך אמונה באהלי זרעים (reported) · R. David Schreiber, Ohalei Zeraim 158, p. 14, §3 · citing Derekh Emunah
-- ואפילו אם כותלי החצר עולים עד כנגד ראש העץ
def position1 (_f0 f1 : Bool) : Answer :=
  (if f1 then .unknown else .yes)

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

-- Follow-up on previously open answers. Inferences for study only.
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
    (run 2)[0]? = some .unknown ∧
    (run 2)[1]? = some .unknown ∧
    (run 3)[1]? = some .unknown := by decide

theorem checked : certificate 2 run
    [[.yes, .yes],
     [.no, .yes],
     [.unknown, .unknown],
     [.no, .unknown]]
    true [1, 1, 1, 1] = true := by decide

end Machloket.yd_331_89
