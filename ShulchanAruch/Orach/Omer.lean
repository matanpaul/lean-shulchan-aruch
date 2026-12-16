import ShulchanAruch.Orach.Detail

namespace ShulchanAruch.Orach.Detail

/-- OC 489.1. Complete weeks and remaining days. An arithmetic decomposition,
    independent of the wording used and of eligibility to say a blessing. -/
def omerParts (day : Nat) : Option (Nat × Nat) :=
  if 1 ≤ day ∧ day ≤ 49 then some (day / 7, day % 7) else none

theorem omerParts_iff (day weeks extra : Nat) :
    omerParts day = some (weeks, extra) ↔
      1 ≤ day ∧ day ≤ 49 ∧ day = 7 * weeks + extra ∧ extra < 7 := by
  unfold omerParts
  split
  · simp only [Option.some.injEq, Prod.mk.injEq]
    constructor
    · rintro ⟨rfl, rfl⟩
      omega
    · rintro ⟨_, _, h, hr⟩
      constructor <;> omega
  · constructor
    · intro h
      contradiction
    · intro h
      omega

end ShulchanAruch.Orach.Detail
