import ShulchanAruch.Orach.Details.From041

/-!
Two courtyards, OC 55:16. The comparison and first Lean checks were proposed
by אוהב בן ינאי (@ohavben) in https://github.com/matanpaul/lean-shulchan-aruch/issues/1.
From the repository root run
    lake build ShulchanAruch.External.Courtyards

This checks only the nine positive splits of ten in the layout of OC 55:16.
Readings are research hypotheses. The printed examples remain separate.
Arukh HaShulchan OC 55:22 explicitly includes up to four in the smaller courtyard.
"דאם ארבעה בקטנה וששה בגדולה – מצטרפין"
https://www.sefaria.org/Arukh_HaShulchan%2C_Orach_Chaim.55.22
The majority hypothesis is consistent with the Gra's wording דאם מיעוט או ש״ץ שם מצטרפין in OC 55:13:3.
https://www.sefaria.org/Beur_HaGra_on_Shulchan_Arukh%2C_Orach_Chayim.55.13.3
The single-person restriction is an inference from רק היחיד נמשך אחר הצבור in Mishnah Berurah
55:55 and Levushei Serad 55:17. Neither passage names the six-four split.
https://www.sefaria.org/Mishnah_Berurah.55.55
https://www.sefaria.org/Levushei_Serad_on_Shulchan_Arukh%2C_Orach_Chayim.55.17
-/
namespace ShulchanAruch.External.Courtyards
open ShulchanAruch.Orach ShulchanAruch.Orach.Detail

-- Index 0 means one person in the smaller courtyard, index 8 means nine.
abbrev Split := Fin 9
def small (i : Split) := i.val + 1
def large (i : Split) := 9 - i.val
def split (i : Split) := (large i, small i)
def allSplits := List.finRange 9

theorem domain (i : Split) :
    0 < large i ∧ 0 < small i ∧ large i + small i = 10 := by
  unfold large small
  omega

def majority (i : Split) : Bool := small i < large i
def singleton (i : Split) : Bool := small i == 1

def printedMatches (i : Split) : List String :=
  let facts : Facts := [("חצר קטנה שנפרצה במילואה לגדולה", .yes),
    ("פסים בגדולה", .yes), ("מניין בגדולה", .amount (large i)),
    ("מניין בקטנה", .amount (small i))]
  ((triggered oc055_16 none facts).filter (fun c => c.role == .rule)).map Clause.outcome

-- Check the repository itself. An empty list means no explicit matching rule.
example : allSplits.map printedMatches =
    [["מצטרפים"], [], [], [], ["אין מצטרפים"], [], [], [], ["אין מצטרפים"]] := by decide

def respectsExamples (hypothesis : Split → Bool) : Bool :=
  allSplits.all fun i => (printedMatches i).all fun outcome =>
    outcome == (if hypothesis i then "מצטרפים" else "אין מצטרפים")

example : respectsExamples majority = true := by decide
example : respectsExamples singleton = true := by decide
example : (allSplits.filter (fun i => majority i != singleton i)).map split =
    [(8,2), (7,3), (6,4)] := by decide

-- Serialized by the Lab exporter. The printed matches come from the original clauses.
def comparison := allSplits.map fun i => (large i, small i, majority i, singleton i)
end ShulchanAruch.External.Courtyards
