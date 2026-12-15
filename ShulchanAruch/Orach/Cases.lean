import ShulchanAruch.Orach.Book

/-! Finite scenarios and boundary proofs over the actual rules in this edition.
    Only the indicated facts vary. Results describe scoped textual readings. -/
namespace ShulchanAruch.Orach.Cases

set_option maxRecDepth 8000
set_option maxHeartbeats 2000000

inductive Position where | firstThree | later
  deriving DecidableEq, Repr

/-- OC 126:4. A prayer leader made a mistake in the silent prayer.
    The same input determines whether the exception applies. -/
def leader (position : Option Position) : List String :=
  infer oc126 4 [("שליח ציבור טעה בלחש", .yes),
    ("אחרי שלוש ראשונות", match position with
      | some .later => .yes | some .firstThree => .no | none => .missing),
    ("טעות בשלוש ראשונות", match position with
      | some .firstThree => .yes | some .later => .no | none => .missing)]

theorem one_response (p : Option Position) :
    leader p = match p with
      | some .firstThree => ["חוזר כדין יחיד"]
      | some .later => ["סומך על החזרה"]
      | none => [] := by
  cases p with
  | none => decide +kernel
  | some pos => cases pos <;> decide +kernel

inductive Custom where | author | rema
  deriving DecidableEq, Repr

/-- OC 31:2. The choice of custom is an input. No default custom. -/
def tefillin (custom : Option Custom) : List String :=
  infer oc031 2 [("חול המועד", .yes),
    ("שיטת המחבר", if custom = some .author then .yes else .missing),
    ("מנהג הרמ״א", if custom = some .rema then .yes else .missing)]

theorem customs_distinct :
    tefillin (some .author) = ["אסור להניח תפילין"] ∧
    tefillin (some .rema) = ["מניחים תפילין"] ∧ tefillin none = [] := by
  decide +kernel

/-- OC 489:8. Reporting a doubt and having no information are distinct. -/
inductive Omission where | certain | doubtful
  deriving DecidableEq, Repr

def omer (o : Option Omission) : List String :=
  infer oc489 8 [("דילג יום שלם בוודאות", if o = some .certain then .yes else .missing),
    ("מסופק אם דילג יום שלם", if o = some .doubtful then .yes else .missing)]

theorem doubt_is_information :
    omer (some .certain) = ["סופר בשאר הימים בלא ברכה"] ∧
    omer (some .doubtful) = ["סופר בשאר הימים בברכה"] ∧ omer none = [] := by
  decide +kernel

/-- OC 565:2 and the proposed target 294:4–5. This is an explicit modeling
    assumption about the relationship of the texts, not proof of the variant.
    The blessing is finished, the prayer is still underway. -/
def omissionDuringPrayer (forgot : Value) : List String :=
  let original := infer oc565 2 [("שכח עננו", forgot)]
  let fact := if "אין מחזירים אותו" ∈ original then Value.yes else .missing
  let common := ("השמטה שאין חוזרים בגללה", fact)
  original ++ infer oc294 4 [common, ("סיים הברכה", .yes)] ++
    infer oc294 5 [common, ("טרם סיים תפילתו", .yes)]

theorem referral_requires_premise :
    omissionDuringPrayer .yes = ["אין מחזירים אותו", "לא יחזור אף לפני הברכה הבאה",
      "אינו רשאי לחזור להחמיר"] ∧
    omissionDuringPrayer .missing = [] ∧ omissionDuringPrayer .no = [] := by
  decide +kernel

/-- OC 513:6 (the proposed target from 515:3) distinguishes the first day
    falling on Sunday from a weekday. Do not transfer the egg rule to fruit. -/
theorem weekday_changes_evidence :
    let base : List (String × Value) := [("גוי מביא ביצים", .yes),
      ("מסיח לפי תומו שנולדו אתמול", .yes)]
    infer oc513 6 (("יום טוב ראשון באמצע השבוע", .yes) :: base) = ["מותר לסמוך עליו"] ∧
    infer oc513 6 (("יום טוב ראשון ביום ראשון", .yes) :: ("חשש שנולדו בשבת", .yes) :: base)
      = ["אינו נאמן לעניין זה"] ∧
    infer oc513 6 base = [] := by decide +kernel

/-- OC 633:8 and 634:1. Only three necessary lower bounds, in whole tefachim.
    Passing them does not establish validity. -/
def tooSmall (height width length : Nat) : Bool :=
  !(infer oc633 8 [("גובה סוכה בטפחים", .amount height)] ++
    infer oc634 1 [("רוחב סוכה בטפחים", .amount width),
      ("אורך סוכה בטפחים", .amount length)]).isEmpty

theorem small_dimensions_iff (h w l : Nat) :
    tooSmall h w l = true ↔ h < 10 ∨ w < 7 ∨ l < 7 := by
  by_cases hh : h < 10 <;> by_cases hw : w < 7 <;> by_cases hl : l < 7 <;>
    simp [tooSmall, infer, oc633, oc634, Rule.conclusion?, Rule.assess, Test.label,
      combine, Test.eval, Op.eval, List.lookup, hh, hw, hl]

example : tooSmall 9 7 7 ∧ tooSmall 10 6 7 ∧ tooSmall 10 7 6 ∧
    ¬tooSmall 10 7 7 := by decide +kernel

example : infer oc046 3 [("ברכות ביום", .amount 99)] = ["טרם הגיע למניין הנדרש"] ∧
    infer oc046 3 [("ברכות ביום", .amount 100)] = ["הגיע למניין מאה"] ∧
    infer oc046 3 [("ברכות ביום", .yes)] = [] := by decide +kernel

example : infer oc143 1 [("בתחילת הקריאה", .yes), ("גדולים בני חורין", .amount 9)] =
      ["אין מתחילים"] ∧
    infer oc143 1 [("התחילו בעשרה", .yes), ("יצאו מקצתם", .yes)] =
      ["גומרים לפי לשון הסעיף"] := by decide +kernel

example :
    let facts : List (String × Value) := [("דבר שמותר לשלוח", .yes),
      ("בשורה בזה אחר זה", .yes), ("מין אחד", .yes)]
    infer oc516 2 (("מספר נושאים", .amount 2) :: facts) = [] ∧
    infer oc516 2 (("מספר נושאים", .amount 3) :: facts) = ["לא ישלח כך"] := by
  decide +kernel

/-- OC 55:16. The small courtyard is open across its entire width and
    the larger one retains two wall remnants. Only listed splits are modeled. -/
def courtyards (large small : Nat) : List String :=
  infer oc055 16 [("חצר קטנה שנפרצה במילואה לגדולה", .yes), ("פסים בגדולה", .yes),
    ("מניין בגדולה", .amount large), ("מניין בקטנה", .amount small)]

theorem placement_matters :
    courtyards 9 1 = ["מצטרפים"] ∧ courtyards 1 9 = ["אין מצטרפים"] ∧
    courtyards 5 5 = ["אין מצטרפים"] ∧ courtyards 6 4 = [] := by decide +kernel

/-- OC 137:3. One skipped verse, with the weekday read as Monday or Thursday.
    The same ten-verse count on Shabbat morning has a different result. -/
def skippedVerse (shabbatMorning : Bool) (count : Nat) : List String :=
  infer oc137 3 [("דילג פסוק", .yes),
    ("שני או חמישי", if shabbatMorning then .no else .yes),
    ("שבת בשחרית", if shabbatMorning then .yes else .no),
    ("פסוקים שנקראו", .amount count)]

theorem reading_day_matters :
    skippedVerse false 9 = ["חוזר וקורא"] ∧ skippedVerse false 10 = ["אינו חוזר"] ∧
    skippedVerse true 10 = ["חוזר וקורא"] := by decide +kernel

/-- OC 363:21. For the two opposing beams in this passage, in whole tefachim. -/
def beamGap (gap : Nat) : List String :=
  infer oc363 21 [("שתי קורות ממול", .yes), ("רווח בטפחים", .amount gap)]

theorem gap_threshold (gap : Nat) :
    beamGap gap = if gap < 3 then ["כשרה"] else ["פסולה"] := by
  by_cases h : gap < 3
  · have hn := Nat.not_le.mpr h
    simp [beamGap, infer, oc363, Rule.conclusion?, Rule.assess, combine,
      Test.label, Test.eval, Op.eval, List.lookup, h, hn]
  · have hn := Nat.le_of_not_lt h
    simp [beamGap, infer, oc363, Rule.conclusion?, Rule.assess, combine,
      Test.label, Test.eval, Op.eval, List.lookup, h, hn]

/-- OC 437:1. The lease was acquired. Which side of the start of the
    fourteenth did the key transfer occur on? No implicit default. -/
def chametzSearch (keyBefore : Option Bool) : List String :=
  infer oc437 1 [("שכירות נקנתה", .yes),
    ("המפתח נמסר לפני כניסת י״ד", if keyBefore = some true then .yes else .missing),
    ("י״ד חל לפני מסירת המפתח", if keyBefore = some false then .yes else .missing)]

theorem key_transfer :
    chametzSearch (some true) = ["השוכר בודק"] ∧
    chametzSearch (some false) = ["המשכיר בודק"] ∧ chametzSearch none = [] := by
  decide +kernel

/-- OC 205:2 distinguishes two cooking liquids and leaves missing facts open. -/
def vegetableBroth (meat : Option Bool) : List String :=
  infer oc205 2 [("מי בישול ירקות", .yes),
    ("התבשלו עם בשר", if meat = some true then .yes else .missing),
    ("התבשלו בלי בשר", if meat = some false then .yes else .missing)]

example : vegetableBroth (some true) = ["שהכל"] ∧
    vegetableBroth (some false) = ["ברכת המים כברכת הירקות"] ∧
    vegetableBroth none = [] := by decide +kernel

example : infer oc008 15 [("הטלית נפלה שלא במתכוון", .yes), ("חוזר ומתעטף", .yes),
      ("נפלה רק מקצתה", .yes)] = ["אין צריך לברך"] ∧
    infer oc008 15 [("הטלית נפלה שלא במתכוון", .yes), ("חוזר ומתעטף", .yes),
      ("נפלה כולה", .yes)] = ["צריך לברך"] := by decide +kernel

example : infer oc690 12 [("קורא מתנמנם", .yes), ("לא נרדם", .yes)] = ["יצא"] ∧
    infer oc690 12 [("שומע מתנמנם", .yes)] = ["לא יצא"] := by decide +kernel

example : infer oc694 1 [("מתנות לאביונים", .yes), ("מקבלים עניים", .amount 2)] = [] ∧
    infer oc694 1 [("מתנות לאביונים", .yes), ("מקבלים עניים", .amount 2),
      ("מתנה נפרדת לכל מקבל", .yes)] = ["הגיע לשיעור המספרי"] := by decide +kernel

end ShulchanAruch.Orach.Cases
