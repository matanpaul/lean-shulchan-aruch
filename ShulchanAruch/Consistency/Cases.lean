import ShulchanAruch.Consistency.Registry
import ShulchanAruch.Consistency.Proofs

/-! Regression cases exercise the source clauses, exclusions and audit logic. -/
namespace ShulchanAruch.Consistency.Cases
open ShulchanAruch.Orach ShulchanAruch.Orach.Detail

set_option maxRecDepth 8192
set_option maxHeartbeats 3000000

private def kinds (cs : List Clause) (p : Profile) :=
  (scan "test" 1 1 cs p).findings.map Finding.kind

private def tagged : Profile :=
  { tags := [⟨1, "main", "choice", "first"⟩, ⟨2, "main", "choice", "second"⟩] }

-- Same inputs, distinct readings. Two disagreements and no within-reading conflict.
example : kinds oc301_8 (ocProfile 301 8) = ["divergence", "divergence"] := by decide
example : kinds oc437_1 (ocProfile 437 1) = [] := by decide

-- The two flags overlap in the original model. Neither is required when information is absent.
example : kinds oc489_8 tagged = ["conflict"] := by decide
example : kinds oc489_8 (ocProfile 489 8) = ["excluded"] := by decide
example : violates (ocProfile 489 8).avoid [("דילוג ודאי", .yes)] = false := by decide
example : violates (ocProfile 489 8).avoid
    [("דילוג ודאי", .yes), ("ספק דילוג", .yes)] = true := by decide
example : valid [] [("x", .yes), ("x", .no)] = false := by decide

-- Real loss of context. Compare only the relevant rows. Restoring the
-- distinction between risk of additional work and its absence separates them.
private def pair := [oc325_11[5], oc325_11[11]]
private def oldPair := pair.map (fun c => { c with guards := [.anyOf [.fact "מכירו"]] })
example : kinds oldPair tagged = ["conflict"] := by decide
example : kinds pair tagged = [] := by decide
example : pair.map (·.assess [("מכירו", .yes), ("שמא ירבה בשבילו", .yes)]) =
    [.supported, .excluded] := by decide
example : pair.map (·.assess [("מכירו", .yes), ("שמא ירבה בשבילו", .no)]) =
    [.excluded, .supported] := by decide

private def clause (gs : List Group) : Clause := ⟨1, 1, .body, .rule, gs, "effect"⟩
private def yes (s : String) : Group := .anyOf [.fact s]
private def no (s : String) : Group := .noneOf [.fact s]

-- Unmapped rows, and different issues, cannot create a semantic conflict.
example : kinds oc489_8 {} = [] := by decide
example : kinds oc489_8 { tags := [⟨1, "a", "x", "on"⟩, ⟨2, "a", "y", "off"⟩] } = [] := by decide
example : kinds [clause [yes "a", no "a"]] {} = ["unreachable"] := by decide
example : kinds [clause [yes "a", yes "b"]] {avoid := [[yes "a", yes "b"]]} =
    ["unreachable"] := by decide
example : kinds [clause [yes "a"], clause [yes "b", yes "a"]] {} =
    ["subsumed"] := by decide
example : kinds [clause [yes "a", yes "b"], clause [yes "b", yes "a"]] {} =
    ["equivalent"] := by decide
example : solve [.anyOf [.fact "a", .fact "b"], no "a"] [] ≠ none := by decide
example : solve [.anyOf [.number "n" .ge 1000000], .noneOf [.number "n" .eq 1000000]] [] =
    some [("n", .amount 1000001)] := by decide
example : solve [.anyOf [.number "n" .lt 9], .anyOf [.number "n" .ge 9]] [] =
    none := by decide
example : solve [] [[]] = none := by decide

-- A gap must explicitly refute each arm. Distinguish an impossible domain.
private def question (gs : List Group) : Profile :=
  { tagged with questions := [⟨"choice", "main", gs⟩] }
example : kinds [clause [], clause [yes "x"]] (question []) =
    ["context_conflict", "gap"] := by decide
example : kinds [clause [], clause []] tagged = ["context_conflict"] := by decide
example : kinds [clause [yes "x"], clause [no "x"]] (question []) = [] := by decide
example : kinds [clause [yes "a"], clause [no "a", yes "b"]] (question []) =
    ["gap"] := by decide
example : kinds [clause [yes "a"], clause [no "a"]] (question [yes "b", no "b"]) =
    ["invalid_domain"] := by decide

end ShulchanAruch.Consistency.Cases
