import ShulchanAruch.SederHaGet.Details
import ShulchanAruch.Library

namespace ShulchanAruch.SederHaGet.Detail.Cases
open Orach Orach.Detail

set_option maxRecDepth 16000
set_option maxHeartbeats 8000000

/-- Each canonical address has a nonempty list, including source notes. -/
theorem indexed : volume.map List.length = [Counts.get] := by decide +kernel
theorem nonempty : volume.all (fun ch => ch.all (fun cs => !cs.isEmpty)) = true := by
  decide +kernel

/-- Check a single row without suppressing competing readings. -/
private def check (cs : List Clause) (row : Nat) (fs : Facts) : Option Status :=
  cs[row-1]?.map (·.assess fs)

-- 1.9 · main / scribe / disqualified
example : check get001_9 2 [] = some .pending := by decide
example : check get001_9 2 [("קטן", .yes)] = some .supported := by decide

-- 1.61 · main / spacing / forbidden
example : check get001_61 1 [] = some .pending := by decide
example : check get001_61 1 [("רווח שורות בין החתימה לשיטה האחרונה", .amount 2)] = some .supported := by decide
example : check get001_61 1 [("רווח שורות בין החתימה לשיטה האחרונה", .amount 1)] = some .excluded := by decide

-- 1.91 · main / panel / two
example : check get001_91 1 [] = some .pending := by decide
example : check get001_91 1 [("שליח מביא גט", .yes), ("קרוב", .no), ("פסול", .no)] = some .supported := by decide
example : check get001_91 1 [("שליח מביא גט", .no), ("קרוב", .no), ("פסול", .no)] = some .excluded := by decide

-- 1.91 · main / panel / three
example : check get001_91 2 [] = some .pending := by decide
example : check get001_91 2 [("שליח מביא גט", .yes), ("קרוב", .yes)] = some .supported := by decide
example : check get001_91 2 [("שליח מביא גט", .no), ("קרוב", .yes)] = some .excluded := by decide

end ShulchanAruch.SederHaGet.Detail.Cases
