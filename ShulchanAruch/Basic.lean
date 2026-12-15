import ShulchanAruch.Index

namespace ShulchanAruch

/-- An explicit citation extracted from a seif. None means a whole siman.
    The match is a candidate, not a claim about the author's intention. -/
structure Reference where
  fromSeif : Nat
  part : Part
  siman : Nat
  seif : Option Nat
  phrase : String
  deriving Repr, DecidableEq

structure Chapter where
  text : List String
  refs : List Reference

def Reference.targetExists (r : Reference) : Bool :=
  resolves r.part r.siman (r.seif.getD 1)

/-- Zero and out-of-range source indices cannot count as good citations. -/
def Chapter.badOrigins (c : Chapter) : List Nat :=
  c.refs.filterMap fun r =>
    if r.fromSeif = 0 ∨ r.fromSeif > c.text.length then some r.fromSeif else none

/-- Keep positions, even if several occurrences point to the same address. -/
def Chapter.misses (c : Chapter) : List Nat :=
  c.refs.zipIdx.filterMap fun (r, i) => if r.targetExists then none else some (i+1)

def Chapter.read (c : Chapter) : Nat → Option String
  | 0 => none
  | n+1 => c.text[n]?

example : (Chapter.mk ["א"] [⟨0, .cm, 306, some 1, ""⟩]).badOrigins = [0] := by decide +kernel
example : (Chapter.mk ["א"] [⟨1, .cm, 306, none, ""⟩,
    ⟨1, .cm, 306, some 9, ""⟩]).misses = [2] := by decide +kernel

end ShulchanAruch
