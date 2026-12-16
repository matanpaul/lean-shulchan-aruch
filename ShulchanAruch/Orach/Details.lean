-- Generated from rules/details by tools/details.py. Editorial classifications, guards and outcomes.
import ShulchanAruch.Orach.Details.From001
import ShulchanAruch.Orach.Details.From041
import ShulchanAruch.Orach.Details.From081
import ShulchanAruch.Orach.Details.From121
import ShulchanAruch.Orach.Details.From161
import ShulchanAruch.Orach.Details.From201
import ShulchanAruch.Orach.Details.From241
import ShulchanAruch.Orach.Details.From281
import ShulchanAruch.Orach.Details.From321
import ShulchanAruch.Orach.Details.From361
import ShulchanAruch.Orach.Details.From401
import ShulchanAruch.Orach.Details.From441
import ShulchanAruch.Orach.Details.From481
import ShulchanAruch.Orach.Details.From521
import ShulchanAruch.Orach.Details.From561
import ShulchanAruch.Orach.Details.From601
import ShulchanAruch.Orach.Details.From641
import ShulchanAruch.Orach.Details.From681

namespace ShulchanAruch.Orach.Detail

def volume : List (List (List Clause)) := [part001, part041, part081, part121, part161, part201, part241, part281, part321, part361, part401, part441, part481, part521, part561, part601, part641, part681].flatten

def atSeif (s k : Nat) : List Clause :=
  if s = 0 || k = 0 then [] else (((volume[s-1]?).getD [])[k-1]?).getD []

end ShulchanAruch.Orach.Detail
