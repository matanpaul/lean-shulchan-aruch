import ShulchanAruch.Library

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

end ShulchanAruch
