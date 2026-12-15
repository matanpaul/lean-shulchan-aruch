import ShulchanAruch.Index

/-!
A paid independent artisan has taken custody of a movable object. It is still
in the workshop when an ordinary theft occurs. No exceptional theft, contractual
variation, separate duty to notify, third-party custody or other special rule.
Facts about fault, evidence, foreseeability and statutory scope are user inputs.
-/

namespace ShulchanAruch.Artisan

inductive Liability where
  | liable
  | exempt
  deriving DecidableEq, Repr

/-- No result means an open question. Two open questions never count as agreement. -/
def agree (a b : Option Liability) : Option Bool := do
  let x ← a
  let y ← b
  return decide (x = y)

namespace CM

def artisanSource : Citation := ⟨.cm, 306, 1, by decide +kernel⟩
def paidSource : Citation := ⟨.cm, 303, 2, by decide +kernel⟩
def unpaidSource : Citation := ⟨.cm, 291, 1, by decide +kernel⟩

/-- Meanings in CM 306:1. No attempt to interpret arbitrary speech. -/
inductive Notice where
  | working       -- מלאכה בתהליך
  | payFirst      -- הבא מעות וטול את שלך
  | collectFirst  -- טול את שלך והבא מעות
  | finished      -- גמרתיו, והבעלים לא לקחו
  deriving DecidableEq, Repr

inductive Keeper where
  | paid | unpaid
  deriving DecidableEq, Repr

def keeper : Notice → Keeper
  | .working | .payFirst => .paid
  | .collectFirst | .finished => .unpaid

/-- The procedural condition is relevant only when relying on the exemption. -/
inductive Evidence where
  | peshia
  | noPeshiaSworn
  | noPeshiaOathPending
  deriving DecidableEq, Repr

/-- CM 303:2 (opening rule) and 291:1. Assumes an ordinary, established theft. -/
def theft : Keeper → Evidence → Option Liability
  | .paid, _ | .unpaid, .peshia => some .liable
  | .unpaid, .noPeshiaSworn => some .exempt
  | .unpaid, .noPeshiaOathPending => none

def outcome (n : Notice) (e : Evidence) := theft (keeper n) e

def sources (n : Notice) : List Citation :=
  [artisanSource, match keeper n with
    | .paid => paidSource
    | .unpaid => unpaidSource]

theorem order_changes_liability :
    outcome .payFirst .noPeshiaSworn = some .liable ∧
    outcome .collectFirst .noPeshiaSworn = some .exempt := by decide +kernel

theorem order_matters_iff (e : Evidence) :
    agree (outcome .payFirst e) (outcome .collectFirst e) = some false ↔
    e = .noPeshiaSworn := by
  cases e <;> decide +kernel

theorem peshia_overrides_notice (n : Notice) :
    outcome n .peshia = some .liable := by
  cases n <;> decide +kernel

theorem no_premature_exemption (n : Notice) :
    outcome n .noPeshiaOathPending ≠ some .exempt := by
  cases n <;> decide +kernel

end CM

namespace IL

/-- Separate findings in §2(b) of the Guardians Law. The first is normative.
    Neither is inferred from peshia, ordinary theft or the actual wording. -/
structure Findings where
  oughtToHaveForeseen : Bool
  couldPreventConsequences : Bool
  deriving Repr

inductive Scope where
  /-- §6(b)(1) governs. In particular, §11 does not change the standard. -/
  | ordinaryContract
  /-- For example a return attempt, different terms or unsettled facts. -/
  | review
  deriving DecidableEq, Repr

/-- Guardians Law §2(b), non-incidental paid custody only. -/
def paidNonIncidental (f : Findings) : Liability :=
  if !f.oughtToHaveForeseen && !f.couldPreventConsequences then .exempt else .liable

/-- Contract for Services Law §6(b)(1) selects this standard even for repair work.
    The scope is re-assessed externally for each case. -/
def contractor : Scope → Findings → Option Liability
  | .ordinaryContract, f => some (paidNonIncidental f)
  | .review, _ => none

theorem exception_iff (f : Findings) :
    contractor .ordinaryContract f = some .exempt ↔
    f.oughtToHaveForeseen = false ∧ f.couldPreventConsequences = false := by
  obtain ⟨a, b⟩ := f
  cases a <;> cases b <;> decide +kernel

end IL

def compareTheft (n : CM.Notice) (e : CM.Evidence) (s : IL.Scope) (f : IL.Findings) :=
  agree (CM.outcome n e) (IL.contractor s f)

/-- Holding Israeli findings and scope fixed, each possible Israeli result
    agrees with exactly one of the two payment instructions. -/
theorem exactly_one_agrees (f : IL.Findings) :
    let result := fun n => compareTheft n .noPeshiaSworn .ordinaryContract f
    (result .payFirst = some true ∧ result .collectFirst = some false) ∨
    (result .payFirst = some false ∧ result .collectFirst = some true) := by
  obtain ⟨a, b⟩ := f
  cases a <;> cases b <;> decide +kernel

/-- A concrete counterexample to universal agreement, with no exceptional theft. -/
theorem watch_in_workshop :
    compareTheft .collectFirst .noPeshiaSworn .ordinaryContract ⟨true, false⟩ = some false ∧
    compareTheft .payFirst .noPeshiaSworn .ordinaryContract ⟨true, false⟩ = some true := by
  decide +kernel

theorem review_is_not_a_comparison (n : CM.Notice) (e : CM.Evidence) (f : IL.Findings) :
    compareTheft n e .review f = none := by
  unfold compareTheft
  cases CM.outcome n e <;> rfl

end ShulchanAruch.Artisan
