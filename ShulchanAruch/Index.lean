import ShulchanAruch.Counts

namespace ShulchanAruch

inductive Part where
  | oc | yd | eh | cm
  deriving Repr, DecidableEq

def counts : Part → List Nat
  | .oc => Counts.oc
  | .yd => Counts.yd
  | .eh => Counts.eh
  | .cm => Counts.cm

/-- All coordinates are one-based. Never renumber past an empty siman. -/
def resolves (part : Part) (siman seif : Nat) : Bool :=
  match siman, seif with
  | n+1, k+1 => decide (k < ((counts part)[n]?).getD 0)
  | _, _ => false

/-- A reference to a numbered seif carries its range proof. -/
structure Citation where
  part : Part
  siman : Nat
  seif : Nat
  inRange : resolves part siman seif = true

/-- The two appendices in Even HaEzer have no siman coordinate. -/
inductive AppendixCitation where
  | get (seif : Nat) (valid : 1 ≤ seif ∧ seif ≤ Counts.get)
  | halitzah (seif : Nat) (valid : 1 ≤ seif ∧ seif ≤ Counts.halitzah)

set_option maxRecDepth 8000 in
set_option maxHeartbeats 1500000 in
theorem editionTotals :
    (Counts.oc.sum, Counts.yd.sum, Counts.eh.sum, Counts.cm.sum) =
      (4171, 3701, 1830, 3692) ∧
    Counts.get + Counts.halitzah = 158 := by decide +kernel

-- In this export 168 contains the joint heading קסח–קסט and 169 is empty.
example : resolves .yd 168 27 ∧ ¬resolves .yd 169 1 ∧ resolves .yd 170 1 := by
  decide +kernel
example : ¬resolves .cm 0 1 ∧ ¬resolves .cm 306 0 ∧ ¬resolves .cm 306 9 ∧
    ¬resolves .cm 428 1 := by decide +kernel

end ShulchanAruch
