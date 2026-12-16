-- Generated from rules/yoreh by tools/details.py. Read within the cited seif.
import ShulchanAruch.Yoreh.Details.From001
import ShulchanAruch.Yoreh.Details.From041
import ShulchanAruch.Yoreh.Details.From081
import ShulchanAruch.Yoreh.Details.From121
import ShulchanAruch.Yoreh.Details.From161
import ShulchanAruch.Yoreh.Details.From201
import ShulchanAruch.Yoreh.Details.From241
import ShulchanAruch.Yoreh.Details.From281
import ShulchanAruch.Yoreh.Details.From321
import ShulchanAruch.Yoreh.Details.From361
import ShulchanAruch.Yoreh.Details.From401

namespace ShulchanAruch.Yoreh.Detail

open ShulchanAruch.Orach.Detail

def volume : List (List (List Clause)) := [part001, part041, part081, part121, part161, part201, part241, part281, part321, part361, part401].flatten

def atSeif (s k : Nat) : List Clause :=
  if s = 0 || k = 0 then [] else (((volume[s-1]?).getD [])[k-1]?).getD []

end ShulchanAruch.Yoreh.Detail
