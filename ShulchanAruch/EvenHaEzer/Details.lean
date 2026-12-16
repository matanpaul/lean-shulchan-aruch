-- Generated from rules/eh by tools/details.py. Read within the cited seif.
import ShulchanAruch.EvenHaEzer.Details.From001
import ShulchanAruch.EvenHaEzer.Details.From041
import ShulchanAruch.EvenHaEzer.Details.From081
import ShulchanAruch.EvenHaEzer.Details.From121
import ShulchanAruch.EvenHaEzer.Details.From161

namespace ShulchanAruch.EvenHaEzer.Detail

open ShulchanAruch.Orach.Detail

def volume : List (List (List Clause)) := [part001, part041, part081, part121, part161].flatten

def atSeif (s k : Nat) : List Clause :=
  if s = 0 || k = 0 then [] else (((volume[s-1]?).getD [])[k-1]?).getD []

end ShulchanAruch.EvenHaEzer.Detail
