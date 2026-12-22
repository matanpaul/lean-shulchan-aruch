import ShulchanAruch.Orach.Details.From601
import ShulchanAruch.Yoreh.Details.From361

/-!
Opt-in comparison adapted from @cohenaba770's proposal and Lean witnesses:
https://github.com/matanpaul/lean-shulchan-aruch/issues/2

OC 640:4 (Rema citing Tur) and YD 381:3 (main text). Assume someone is
asserting the ground in question. We compare two eligibility tests. Passing
one has no bearing on the other passage. Each positive consequence stays
attached to its own source row. A failed test excludes only that inference.

The ordinary reading here leaves the Taz / Mishnah Berurah 640:29 peer
qualification to the separate experiment in site/traces/oc-640-4.lean.
Run: lake env lean ShulchanAruch/Research/Distress.lean
-/
namespace ShulchanAruch.Research.Distress
open ShulchanAruch.Orach ShulchanAruch.Orach.Detail
open ShulchanAruch.Yoreh.Detail (yd381_3)

namespace Label
def distressed := "מצטער"
def common := "דרך אנשים להצטער"
def incidental := "צער במקרה"
def relief := "ינצל מהצער"
def firstNight := "לילה ראשון"
def known := "ידוע שהוא אסטניס"
def cleanly := "מתנהג בנקיות"
def suffers := "אם לא ירחץ יצטער הרבה"
def harmed := "יבא לידי מיחוש"
end Label

-- Retain the original Clause, including polarity, attribution and text.
-- A changed source or shifted row must be reviewed before use.
private def anchored (c : Clause) (first last : Nat) (layer : Layer)
    (role : Role) (text : String) :=
  c.first == first && c.last == last && c.layer == layer &&
  c.role == role && c.outcome == text

def exemption := oc640_4[0]'(by decide)
def minimumMeal := oc640_4[2]'(by decide)
def unusualClaim := oc640_4[15]'(by decide)
def noRelief := oc640_4[16]'(by decide)
def permission := yd381_3[4]'(by decide)
def insufficientClaim := yd381_3[5]'(by decide)

#guard anchored exemption 1 5 .body .rule "פטור מן הסוכה"
#guard anchored minimumMeal 8 18 .gloss .exception "חייב לאכול כזית"
#guard anchored unusualClaim 185 198 .gloss .rule
  "ולא יוכל אדם לומר מצטער אני אלא בדבר שדרך בני אדם להצטער בו"
#guard anchored noRelief 199 207 .gloss .rule "אינו פטור"
#guard anchored permission 23 26 .body .rule "שמותר לרחוץ כל גופו"
#guard anchored insufficientClaim 27 50 .body .rule
  "ולא כל מי שאומר אסטניס אני מתירין לו אלא דוקא שהוא ידוע שהוא אסטניס ומתנהג בנקיות ואם לא ירחץ יצטער הרבה ויבא לידי מיחוש"
#guard [unusualClaim, permission, insufficientClaim].all (·.guards.isEmpty)

/-- A match for a limiting clause points to a failed requirement.
Unknown evidence cannot establish failure. -/
def failure : Status → Status
  | .supported => .excluded
  | .excluded => .supported
  | .pending => .pending
  | .needsReading => .needsReading

private def requireAll (labels : List String) (fs : Facts) : Status :=
  combine (labels.map fun name => (Group.anyOf [.fact name]).eval fs)

/-- A proposed interpretation and the exact row it interprets.
The assessment of that row's own wording is distinct from eligibility. -/
structure Reading where
  source : Clause
  status : Status

/-- OC row 16 limits unusual claims. Actual distress is a separate fact. -/
def sukkahLimit (fs : Facts) : Reading :=
  ⟨unusualClaim, failure (requireAll [Label.common] fs)⟩

def ordinaryEligibility (fs : Facts) : Status :=
  requireAll [Label.distressed, Label.common] fs

/-- Only the complete exemption from eating in the sukkah is tested.
Row 1 already includes incidental onset and relief. We also require an
explicit negative first-night answer because of row 3's minimum meal. -/
def fullMealExemption (fs : Facts) : Reading :=
  let guards := exemption.guards ++ [.noneOf [.fact Label.firstNight]]
  ⟨exemption, combine (guards.map (·.eval fs))⟩

/-- YD row 6 supplies the four requirements for the sensitivity claim. -/
def personalEligibility (fs : Facts) : Status :=
  requireAll [Label.known, Label.cleanly, Label.suffers, Label.harmed] fs

def mourningLimit (fs : Facts) : Reading :=
  ⟨insufficientClaim, failure (personalEligibility fs)⟩

/-- Apply the row 6 requirements to row 5's whole-body washing permission
only for this proposed route. Other grounds for washing are out of scope. -/
def washingPermission (fs : Facts) : Reading :=
  ⟨permission, personalEligibility fs⟩

-- Two witnesses from the issue, with the other OC requirements fixed.
def ordinaryDay : Facts :=
  [(Label.incidental, .yes), (Label.relief, .yes), (Label.firstNight, .no)]

def privateSensitivity : Facts :=
  [(Label.distressed, .yes), (Label.common, .no), (Label.known, .yes),
   (Label.cleanly, .yes), (Label.suffers, .yes), (Label.harmed, .yes)] ++ ordinaryDay

def commonDiscomfort : Facts :=
  [(Label.distressed, .yes), (Label.common, .yes), (Label.known, .no),
   (Label.cleanly, .no), (Label.suffers, .yes), (Label.harmed, .yes)] ++ ordinaryDay

theorem standards_independent :
    (∃ fs, ordinaryEligibility fs = .excluded ∧ personalEligibility fs = .supported) ∧
    (∃ fs, ordinaryEligibility fs = .supported ∧ personalEligibility fs = .excluded) :=
  ⟨⟨privateSensitivity, by decide, by decide⟩, ⟨commonDiscomfort, by decide, by decide⟩⟩

#guard (sukkahLimit privateSensitivity).status == .supported
#guard (fullMealExemption privateSensitivity).status == .excluded
#guard (mourningLimit privateSensitivity).status == .excluded
#guard (washingPermission privateSensitivity).status == .supported
#guard (sukkahLimit commonDiscomfort).status == .excluded
#guard (fullMealExemption commonDiscomfort).status == .supported
#guard (mourningLimit commonDiscomfort).status == .supported
#guard (washingPermission commonDiscomfort).status == .excluded

-- Any full exemption must pass the two-fact claim test. Check this against
-- the actual generated OC guards, including incomplete assignments.
theorem eligibilityNecessary (fs : Facts)
    (h : (fullMealExemption fs).status = .supported) :
    ordinaryEligibility fs = .supported := by
  let ask := fun name => (Group.anyOf [.fact name]).eval fs
  change combine [ask Label.distressed, ask Label.incidental, ask Label.common,
    ask Label.relief, (Group.noneOf [.fact Label.firstNight]).eval fs] = .supported at h
  change combine [ask Label.distressed, ask Label.common] = .supported
  simp [combine] at h ⊢
  grind

-- Why the original two-fact OC comparison cannot grant the full exemption.
def withoutRelief : Facts :=
  [(Label.distressed, .yes), (Label.common, .yes), (Label.incidental, .yes),
   (Label.relief, .no), (Label.firstNight, .no)]

theorem eligibilityInsufficient :
    ordinaryEligibility withoutRelief = .supported ∧
    noRelief.assess withoutRelief = .supported ∧
    (fullMealExemption withoutRelief).status = .excluded := by decide

#guard minimumMeal.assess [(Label.distressed, .yes), (Label.firstNight, .yes)] == .supported
#guard (fullMealExemption [(Label.distressed, .yes), (Label.common, .yes),
  (Label.incidental, .yes), (Label.relief, .yes), (Label.firstNight, .yes)]).status == .excluded

-- The remaining facts are favorable. Missing, no and yes are different.
def missingKnown : Facts :=
  [(Label.cleanly, .yes), (Label.suffers, .yes), (Label.harmed, .yes)]

#guard (mourningLimit missingKnown).status == .pending
#guard (washingPermission missingKnown).status == .pending
#guard (washingPermission ((Label.known, .missing) :: missingKnown)).status == .pending
#guard (washingPermission ((Label.known, .no) :: missingKnown)).status == .excluded
#guard (washingPermission ((Label.known, .yes) :: missingKnown)).status == .supported
#guard (sukkahLimit [(Label.distressed, .yes)]).status == .pending

end ShulchanAruch.Research.Distress
