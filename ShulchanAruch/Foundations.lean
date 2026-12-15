/-!
Section 1, Foundations of Law Act (as amended 2018). A court faces a question
requiring a decision. This classifies only the statutory referral to principles
of liberty, justice, equity and peace of Jewish law and Israel's heritage.
It does not choose an authority, a rule or an outcome for that question.
-/

namespace ShulchanAruch.Foundations

inductive Answer where
  | found | absent | unassessed
  deriving DecidableEq

inductive Referral where
  | noGap | lookToPrinciples | review
  deriving DecidableEq

def route : Answer → Answer → Answer → Referral
  | .found, _, _ | _, .found, _ | _, _, .found => .noGap
  | .absent, .absent, .absent => .lookToPrinciples
  | _, _, _ => .review

theorem referral_iff (legislation precedent analogy : Answer) :
    route legislation precedent analogy = .lookToPrinciples ↔
    legislation = .absent ∧ precedent = .absent ∧ analogy = .absent := by
  cases legislation <;> cases precedent <;> cases analogy <;> decide +kernel

theorem legislation_answers (precedent analogy : Answer) :
    route .found precedent analogy = .noGap := by
  cases precedent <;> cases analogy <;> decide +kernel

example : route .absent .unassessed .absent = .review := by decide +kernel

end ShulchanAruch.Foundations
