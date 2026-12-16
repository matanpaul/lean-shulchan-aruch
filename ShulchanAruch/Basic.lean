import ShulchanAruch.Index

namespace ShulchanAruch

/-- Edition coordinates and normalized text only. -/
structure Chapter where
  text : List String
  address : String × Nat

def Chapter.read (c : Chapter) : Nat → Option String
  | 0 => none
  | n+1 => c.text[n]?

end ShulchanAruch
