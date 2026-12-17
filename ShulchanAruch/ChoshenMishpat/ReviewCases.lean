import ShulchanAruch.ChoshenMishpat.PairWitnesses

/-! Local hypotheses for results/consistency/cm/competition.md.
Only the later digger's liability is being compared. -/
namespace ShulchanAruch.ChoshenMishpat.Detail.ReviewCases
open Orach Orach.Detail

private def widened := "נפל מצד ההרחבה"
private def vapor (x : Value) : Facts :=
  [("מת מהבל הבור", .yes), ("מת מחבטה", .no), (widened, x)]
private def impact (x : Value) : Facts :=
  [("מת מהבל הבור", .no), ("מת מחבטה", .yes), (widened, x)]

-- 410.16 · combined · Sema 25 and Maggid Mishneh via Be'er HaGolah 26.
private def qualified : Clause :=
  { cm410_16[0] with guards := cm410_16[0].guards ++ [.noneOf [.fact widened]] }
private def vaporPair := [qualified, cm410_16[4]]
example : [cm410_16[0], cm410_16[4]].map (·.assess (vapor .yes)) =
    [.supported, .supported] := by decide
example : vaporPair.map (·.assess (vapor .yes)) = [.excluded, .supported] := by decide
example : vaporPair.map (·.assess (vapor .no)) = [.supported, .excluded] := by decide
-- Input without a side cannot establish that a fall was on the original side.
-- Be'er HaGolah's affirmative case of unresolved evidence needs its own premise.
example : vaporPair.map (·.assess (vapor .missing)) = [.pending, .pending] := by decide

-- side · Gra 22 on the gloss. The two readings part company for impact
-- on the original side. Compare affirmative liability clauses 3 and 8.
example : [cm410_16[2], cm410_16[7]].map (·.assess (impact .no)) =
    [.supported, .excluded] := by decide
example : [cm410_16[2], cm410_16[7]].map (·.assess (impact .yes)) =
    [.supported, .supported] := by decide

end ShulchanAruch.ChoshenMishpat.Detail.ReviewCases
