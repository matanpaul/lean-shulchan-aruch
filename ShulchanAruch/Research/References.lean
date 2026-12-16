import ShulchanAruch.Research.ReferenceData

namespace ShulchanAruch

/-- Editorial pointers are available only with the research imports. -/
def Chapter.refs (c : Chapter) : List Reference :=
  Research.candidates c.address.1 c.address.2

def Reference.targetExists (r : Reference) : Bool :=
  resolves r.part r.siman (r.seif.getD 1)

/-- Zero and out-of-range source indices cannot count as good citations. -/
def Chapter.badOrigins (c : Chapter) : List Nat :=
  c.refs.filterMap fun r =>
    if r.fromSeif = 0 ∨ r.fromSeif > c.text.length then some r.fromSeif else none

/-- Keep positions, even if several occurrences point to the same address. -/
def Chapter.misses (c : Chapter) : List Nat :=
  c.refs.zipIdx.filterMap fun (r, i) => if r.targetExists then none else some (i+1)

end ShulchanAruch
