import ShulchanAruch.Research.References

namespace ShulchanAruch.Audit

inductive Status where | layout | variant | unresolved
  deriving DecidableEq, Repr

inductive Destination where
  | body (p : Part) (s k : Nat)
  | get (k : Nat)
  | perush64  -- See pp. 78–79 of the external commentary in results/README.md
  deriving Repr

/-- Check internal addresses only. A commentary is outside the imported text. -/
def Destination.internalCheck : Destination → Option Bool
  | .body p s k => some (resolves p s k)
  | .get k => some (decide (1 ≤ k ∧ k ≤ Counts.get))
  | .perush64 => none

structure Finding where
  part : Part
  siman : Nat
  original : Reference
  status : Status
  alternatives : List Destination

def wellFormed (f : Finding) : Bool :=
  resolves f.part f.siman f.original.fromSeif && !f.original.targetExists &&
  (f.alternatives.isEmpty == (f.status == .unresolved)) &&
  (f.alternatives.filterMap Destination.internalCheck).all id

end ShulchanAruch.Audit
