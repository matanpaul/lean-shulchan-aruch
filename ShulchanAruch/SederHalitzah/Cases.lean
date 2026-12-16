import ShulchanAruch.SederHalitzah.Details
import ShulchanAruch.Library

namespace ShulchanAruch.SederHalitzah.Detail.Cases
open Orach Orach.Detail

set_option maxRecDepth 16000
set_option maxHeartbeats 8000000

/-- Each canonical address has a nonempty list, including source notes. -/
theorem indexed : volume.map List.length = [Counts.halitzah] := by decide +kernel
theorem nonempty : volume.all (fun ch => ch.all (fun cs => !cs.isEmpty)) = true := by
  decide +kernel

/-- Check a single row without suppressing competing readings. -/
private def check (cs : List Clause) (row : Nat) (fs : Facts) : Option Status :=
  cs[row-1]?.map (·.assess fs)

-- 1.11 · main / halitzah / permitted
example : check halitzah001_11 2 [] = some .pending := by decide
example : check halitzah001_11 2 [("חול המועד", .yes), ("לילה", .no), ("שבת", .no), ("יום טוב", .no), ("ערב שבת", .no), ("ערב יום טוב", .no)] = some .supported := by decide
example : check halitzah001_11 2 [("חול המועד", .no), ("לילה", .no), ("שבת", .no), ("יום טוב", .no), ("ערב שבת", .no), ("ערב יום טוב", .no)] = some .excluded := by decide

end ShulchanAruch.SederHalitzah.Detail.Cases
