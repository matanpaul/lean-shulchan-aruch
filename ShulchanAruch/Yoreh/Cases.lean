import ShulchanAruch.Yoreh.Coverage

/-! Tests of the actual annotated passages. Absence of a match leaves a question open. -/
namespace ShulchanAruch.Yoreh.Detail.Cases
open Orach Orach.Detail
set_option maxRecDepth 8000
set_option maxHeartbeats 2500000

private def results (cs : List Clause) (fs : Facts) (l : Option Layer := none) :=
  (triggered cs l fs).map Clause.outcome

/-- A single composition and a single disposition for the question in 98.2–3. -/
inductive Composition where
  | same | different | both

inductive Disposition where
  | spilled | present

/-- The last argument records whether the *specified* majority was established.
    In the mixed case this is a majority of permitted material of the same kind.
    Unknown evidence is distinct from explicit failure to establish a majority. -/
def mixture (kind : Composition) (state : Disposition) (measurable majority : Value) :=
  let fs : Facts := [("אפשר לשער", measurable)]
  match state with
  | .present => results yd098_3 (("התערובת לפנינו", .yes) :: fs)
  | .spilled =>
    let composition : Facts := match kind with
      | .same => [("מין במינו", .yes), ("נודע שרובו היתר", majority)]
      | .different => [("מין בשאינו מינו", .yes), ("נודע שרובו היתר", majority)]
      | .both => [("במינו ובשאינו מינו", .yes), ("נודע שרובו היתר ממינו", majority)]
    results yd098_2 (("נשפך", Value.yes) :: (composition ++ fs)) (some .body)

example : mixture .same .spilled .no .yes = ["מותר"] := by decide
example : mixture .same .spilled .no .no = ["אסור"] := by decide
example : mixture .same .spilled .no .missing = [] := by decide
example : mixture .same .spilled .missing .yes = [] := by decide
example : mixture .same .spilled .yes .yes = [] := by decide
example : mixture .same .present .no .yes = ["אסור אפילו באיסור מדבריהם"] := by decide
example : mixture .different .spilled .no .yes = ["אסור אפילו נודע שרובו היתר"] := by decide
example : mixture .both .spilled .no .yes =
    ["רואים את שאינו מינו כאילו אינו ומינו מבטלו"] := by decide
example : mixture .both .spilled .no .no = [] := by decide
example : mixture .both .spilled .no .missing = [] := by decide

private def spoon (l : Layer) :=
  results yd098_5 [("כף ישנה", .yes), ("בת יומה", .yes)] (some l)

example : spoon .body = ["משערים בכולה", "משערים כנגד הכזית שבלעה"] := by decide
example : spoon .gloss = ["עיקר לשער בכולה"] := by decide

/-- Count whole parts in a common unit. No ratio is defined for zero denominator. -/
def parts (permitted prohibited : Nat) : Option Nat :=
  if prohibited = 0 then none else some (permitted / prohibited)

theorem parts_at_least (p a n : Nat) (ha : 0 < a) :
    (∃ q, parts p a = some q ∧ n ≤ q) ↔ n * a ≤ p := by
  simp [parts, Nat.ne_of_gt ha, Nat.le_div_iff_mul_le ha]

/-- Changing to finer integral units preserves the sixtyfold comparison. -/
theorem sixty_rescale (p a scale : Nat) (ha : 0 < a) (hs : 0 < scale) :
    (∃ q, parts (p * scale) (a * scale) = some q ∧ 60 ≤ q) ↔
    (∃ q, parts p a = some q ∧ 60 ≤ q) := by
  rw [parts_at_least _ _ _ (Nat.mul_pos ha hs), parts_at_least _ _ _ ha,
      ← Nat.mul_assoc, Nat.mul_le_mul_right_iff hs]

def halfOlives (permitted : Nat) :=
  results yd098_6 [("חצי זית איסור", .yes), ("חצאי זיתי היתר", .amount permitted)]

example : parts 60 0 = none := by decide
example : parts 119 2 = some 59 := by decide
example : halfOlives 59 = ["אין שישים לבטלו"] := by decide
example : halfOlives 60 = ["יש שישים לבטלו"] := by decide

private def eggs (n : Nat) (chick blood : Value) :=
  results yd098_7 [("ביצה שנתבשלה עם אחרות", .yes), ("אפרוח", chick),
    ("טיפת דם", blood), ("ביצי היתר", .amount n)]

example : eggs 60 .yes .missing = ["אין שיעור לבטל פליטתה"] := by decide
example : eggs 61 .missing .yes = ["יש שיעור לבטל פליטתה"] := by decide
example : eggs 61 .missing .no = [] := by decide

private def cheese (minutes : Nat) (blessing : Value) :=
  let fs : Facts := [("אכל בשר", .yes), ("דקות מהאכילה", .amount minutes),
    ("בירך ברכת המזון", blessing), ("בשר בין השיניים", .no)]
  results yd089_1 fs

example : "נוהגים לאכול גבינה לאחר שעה" ∉ cheese 59 .yes := by decide
example : "נוהגים לאכול גבינה לאחר שעה" ∈ cheese 60 .yes := by decide
example : "אין די בהמתנת שעה" ∈ cheese 60 .no := by decide
example : "אין די בהמתנת שעה" ∉ cheese 60 .missing := by decide
example : "לא יאכל גבינה" ∈ cheese 359 .yes := by decide
example : "לא יאכל גבינה" ∉ cheese 360 .yes := by decide

example : results yd120_3 [("מספר כלים", .amount 0)] = [] := by decide
example : results yd120_3 [("מספר כלים", .amount 1)] = ["על טבילת כלי"] := by decide
example : results yd120_3 [("מספר כלים", .amount 2)] = ["על טבילת כלים"] := by decide
example : results yd120_3 [("מספר כלים", .yes)] = [] := by decide
example : results yd249_1 [("חישוב חומש", .yes), ("שנה ראשונה", .no)] =
    ["מהרווח השנתי"] := by decide
example : results yd291_2 [("יוצא", .yes), ("שכר מעובד כוכבים", .no)] = [] := by decide
example : results yd291_2 [("יוצא", .yes), ("שכר מעובד כוכבים", .no),
    ("השכיר לעובד כוכבים", .no)] = ["לא ייטלנה"] := by decide
example : results yd305_11 [("יום לחיים", .amount 31), ("שבת", .yes)] =
    ["ימתין עד יום ראשון"] := by decide
example : results yd331_2 [("ארץ ישראל", .yes), ("בזמן הזה", .yes)] (some .body) =
    ["חיוב מדבריהם"] := by decide
example : results yd403_5 [("ליקטו עצמות קרוב", .yes), ("ימים מהליקוט", .amount 1)] =
    ["אינו מתאבל"] := by decide

/-- In 42.3 a negative first test calls for another test. A missing result at
    the second stage does not license the negative branch. -/
private def liver (first second : Value) :=
  results yd042_3 [("חסרה המרה", .yes), ("טעם מר בתחילה", first),
    ("טעם מר אחרי צלייה", second)]

example : "כשרה" ∈ liver .yes .missing := by decide
example : "כשרה" ∈ liver .no .yes := by decide
example : "טריפה" ∈ liver .no .no := by decide
example : "טריפה" ∉ liver .no .missing := by decide
example : "טריפה" ∉ liver .yes .no := by decide

example : results yd069_1 [("שעות שריית הבשר", .amount 23)] (some .gloss) =
    ["אין להקפיד"] := by decide
example : results yd069_1 [("שעות שריית הבשר", .amount 24)] (some .gloss) =
    ["הבשר וגם הכלי אסורין"] := by decide

private def path (n : Nat) :=
  results yd129_2 [("כשיש דרך עקלתון", .yes), ("מספר עובדי הכוכבים", .amount n)]

example : path 1 = ["מותר"] := by decide
example : path 2 = ["אסור"] := by decide
example : results yd129_2 [("מספר עובדי הכוכבים", .amount 2)] = [] := by decide

private def barrier (majority : Value) :=
  results yd202_2 [("דרך להקפיד עליו", .no), ("חופה את רובו", majority)]

example : barrier .yes = ["חוצץ"] := by decide
example : barrier .no = ["אינו חוצץ"] := by decide
example : barrier .missing = [] := by decide

/-- Numbers of pupils in 245.15. Keep the two reported views below 25
    separate from the staffing levels in the body. -/
def staffing (pupils : Nat) :=
  results yd245_15 [("תינוקות", .amount pupils)] (some .body)

example : staffing 24 = [] := by decide
example : staffing 25 = ["מספיק להם מלמד אחד"] := by decide
example : staffing 26 = ["מושיבין אחר לסייעו בלימודם"] := by decide
example : staffing 40 = ["מושיבין אחר לסייעו בלימודם"] := by decide
example : staffing 41 = ["מעמידים שנים"] := by decide
example : results yd245_15 [("תינוקות", .amount 24)] (some .gloss) =
    ["אין בני העיר חייבים לשכור להם מלמד", "חייבים לשכור מלמד"] := by decide

example : results yd288_2 [("דפים", .amount 2)] = ["כשרה"] := by decide
example : results yd288_2 [("דפים", .amount 3)] = ["כשרה"] := by decide
example : results yd288_2 [("דפים", .amount 4)] = [] := by decide

private def fruit (year : Nat) (before : Value) :=
  results yd294_4 [("שנה לחנטה", .amount year), ("חנטה לפני טו בשבט", before)]

example : fruit 4 .yes = ["ערלה"] := by decide
example : fruit 4 .no = ["רבעי"] := by decide
example : fruit 5 .yes = ["רבעי"] := by decide
example : fruit 5 .no = ["חולין גמורים"] := by decide
example : fruit 5 .missing = [] := by decide

example : (select yd321_23 none []).isEmpty := by decide

/-- The owner's own addition changes the application of the prior test. -/
private def owner (adds : Value) :=
  results yd331_31 [("תרם בלי רשות", .yes), ("אמר כלך אצל יפות", .yes),
    ("יש יפות יותר", .no), ("לקט בעל הבית והוסיף", adds)]

example : owner .yes = ["תרומתו תרומה בכל מקרה"] := by decide
example : owner .no = ["אין תרומתו תרומה"] := by decide
example : owner .missing = [] := by decide

/-- In 334.35 a lower-priority panel is a fallback. Missing information
    about the first panel does not establish its unavailability. -/
private def panel (first second third ten : Value) :=
  results yd334_35 [("מצא שוני הלכות", first), ("מצא שוני משנה", second),
    ("מצא יודעי מקרא", third), ("מצא עשרה", ten)] (some .body)

example : panel .yes .yes .yes .yes = ["וצריך עשרה בני אדם ששונים הלכות להתירו"] := by decide
example : panel .missing .yes .yes .yes = [] := by decide
example : panel .no .yes .yes .yes = ["עשרה שוני משנה"] := by decide
example : panel .no .no .yes .yes = ["עשרה יודעי מקרא"] := by decide
example : panel .no .no .no .yes = ["עשרה אף שאינם יודעים"] := by decide
example : panel .no .no .no .no = ["מתירין לו אפי' שלשה"] := by decide

/-- In 334.43 the eleventh numeral is part of a list, not an opinion marker. -/
example : (yd334_43.filter (fun c => c.layer == .body && c.role == .rule)).length = 24 :=
  by decide
example : results yd334_43 [("המחלל י\"ט שני של גליות אע\"פ שהוא מנהג", .yes)] =
    ["מנדים"] := by decide

example : results yd340_25 [("קרע בהתעלפות", .yes)] = [] := by decide
example : results yd340_25 [("קרע בהתעלפות", .yes), ("מת תוך כדי דיבור", .no)] =
    ["צריך קריעה אחרת"] := by decide
example : results yd362_4 [("עובי העפר בין הארונות בטפחים", .amount 5)] =
    ["אין נותנין ב' ארונות זה על זה"] := by decide
example : results yd362_4 [("עובי העפר בין הארונות בטפחים", .amount 6)] =
    ["מותר"] := by decide

example : (atSeif 168 27).length = 2 ∧ (atSeif 169 1).isEmpty ∧
    !(atSeif 170 1).isEmpty ∧ !(atSeif 403 10).isEmpty ∧ (atSeif 403 11).isEmpty ∧
    (atSeif 0 1).isEmpty ∧ (atSeif 1 0).isEmpty ∧ (atSeif 404 1).isEmpty := by decide +kernel

end ShulchanAruch.Yoreh.Detail.Cases
