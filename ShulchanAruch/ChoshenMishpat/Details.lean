-- Generated from rules/cm by tools/details.py. Read within the cited seif.
import ShulchanAruch.ChoshenMishpat.Details.From001
import ShulchanAruch.ChoshenMishpat.Details.From041
import ShulchanAruch.ChoshenMishpat.Details.From081
import ShulchanAruch.ChoshenMishpat.Details.From121
import ShulchanAruch.ChoshenMishpat.Details.From161
import ShulchanAruch.ChoshenMishpat.Details.From201
import ShulchanAruch.ChoshenMishpat.Details.From241
import ShulchanAruch.ChoshenMishpat.Details.From281
import ShulchanAruch.ChoshenMishpat.Details.From321
import ShulchanAruch.ChoshenMishpat.Details.From361
import ShulchanAruch.ChoshenMishpat.Details.From401

namespace ShulchanAruch.ChoshenMishpat.Detail

open ShulchanAruch.Orach.Detail

def volume : List (List (List Clause)) := [part001, part041, part081, part121, part161, part201, part241, part281, part321, part361, part401].flatten

def atSeif (s k : Nat) : List Clause :=
  if s = 0 || k = 0 then [] else (((volume[s-1]?).getD [])[k-1]?).getD []

end ShulchanAruch.ChoshenMishpat.Detail
