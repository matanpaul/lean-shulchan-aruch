-- Generated from rules/get by tools/details.py. Read within the cited seif.
import ShulchanAruch.SederHaGet.Details.From001

namespace ShulchanAruch.SederHaGet.Detail

open ShulchanAruch.Orach.Detail

def volume : List (List (List Clause)) := [part001].flatten

def atSeif (s k : Nat) : List Clause :=
  if s = 0 || k = 0 then [] else (((volume[s-1]?).getD [])[k-1]?).getD []

end ShulchanAruch.SederHaGet.Detail
