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

namespace Machloket.cm_156_5

-- Can an established local artisan object to another local workshop on the ground of lost custom? / האם אומן מקומי ותיק יכול לעכב אומן מקומי אחר מחמת פגיעה בפרנסתו?
-- Only the sole-entrance case forces every customer to pass the new workshop first. Maharsham discusses a different trade. Residents’ objections are separate. / רק כשהסדנה החדשה בכניסה היחידה כל לקוח חייב לעבור תחילה על פניה. המהרש״ם דן במקצוע אחר. מחאת השכנים היא עניין נפרד.
-- f0 = New workshop at the entrance instead of alongside the first / הסדנה החדשה בפתח המבוי במקום לצד הישנה
-- f1 = Blind alley instead of a through street with alternate access / מבוי סתום במקום רחוב מפולש עם גישה חלופית

-- Beit Yosef / בית יוסף (reported) · Pitchei Teshuva on Shulchan Arukh, Choshen Mishpat 156:3
-- לא מצי מעכב עליו עכ"ל
def position0 (_f0 _f1 : Bool) : Answer :=
  .no

-- Darkei Moshe / דרכי משה (reported) · Pitchei Teshuva on Shulchan Arukh, Choshen Mishpat 156:3
-- לא היה שום אדם יכול לעבור לראובן
def position1 (f0 f1 : Bool) : Answer :=
  (if f0 then (if f1 then .yes else .no) else .no)

def run (mask : Nat) : List Answer :=
  [position0 (mask.testBit 0) (mask.testBit 1),
   position1 (mask.testBit 0) (mask.testBit 1)]

theorem checked : certificate 2 run
    [[.no, .no],
     [.no, .no],
     [.no, .no],
     [.no, .yes]]
    true [3, 3, 3, 3] = true := by decide

end Machloket.cm_156_5
