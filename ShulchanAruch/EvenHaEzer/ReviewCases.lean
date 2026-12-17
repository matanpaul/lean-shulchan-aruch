import ShulchanAruch.EvenHaEzer.PairWitnesses

/-! Local hypotheses for the alerts in results/consistency/eh/competition.md.
The controls use the original clauses. No case here enters the registry. -/
namespace ShulchanAruch.EvenHaEzer.Detail.ReviewCases
open Orach Orach.Detail

private def excludeWhen (c : Clause) (fact : String) : Clause :=
  { c with guards := c.guards ++ [.noneOf [.fact fact]] }

-- 143.7 · count · Taz 12–13. Keep the disputed boundary out of definite payment.
private def night := "התנה בתחילת חודש ונתנה בסוף ליל ראשון לחודש שני"
private def paid (x : Value) : Facts :=
  [("תנאי מאתים זוז עד שלשים יום", .yes), ("נתנה עד סוף יום שלשים", .yes), (night, x)]
private def deadline := [excludeWhen eh143_7[0] night, eh143_7[1]]
example : eh143_7.map (·.assess (paid .yes)) = [.supported, .supported] := by decide
example : deadline.map (·.assess (paid .yes)) = [.excluded, .supported] := by decide
example : deadline.map (·.assess (paid .no)) = [.supported, .excluded] := by decide
example : deadline.map (·.assess (paid .missing)) = [.pending, .pending] := by decide

-- 164.6 · survival · Beit Shmuel 156.3. Try reassessment after thirty days.
-- joint · Mishpetei Uziel V 76.13 reports different tests in the uncertain-term case.
-- Restricting the final clause to the intervening case is a separate editorial
-- experiment. Excluding both rows does not establish an alternative outcome.
private def days := "נתקיים שלשים יום"
private def incomplete := "לא נגמרו סימניו ולא כלו חדשיו"
private def history (d : Value) : Facts :=
  [(incomplete, .yes), (days, d), ("כלו לו חדשיו", .no)]
private def later := [excludeWhen eh164_6[0] days, eh164_6[5]]
private def narrower := [excludeWhen eh164_6[0] days, excludeWhen eh164_6[5] incomplete]
example : [eh164_6[0], eh164_6[5]].map (·.assess (history .yes)) =
    [.supported, .supported] := by decide
example : later.map (·.assess (history .missing)) = [.pending, .pending] := by decide
example : later.map (·.assess (history .no)) = [.supported, .excluded] := by decide
example : later.map (·.assess (history .yes)) = [.excluded, .supported] := by decide
example : narrower.map (·.assess (history .yes)) = [.excluded, .excluded] := by decide

-- 172.16 · bond · Mishneh Torah, Levirate Marriage 6.8.
-- Husband labels need not collide for the original overlap to exist.
private def noBond := "אשת קטן או שוטה"
private def older (x : Value) : Facts :=
  [(noBond, x), ("אשת חרש", .no), ("זקנה", .yes), ("עקרה", .no)]
private def marriage := [eh172_16[0], excludeWhen eh172_16[1] noBond]
example : eh172_16.map (·.assess (older .yes)) = [.supported, .supported] := by decide
example : marriage.map (·.assess (older .yes)) = [.supported, .excluded] := by decide
example : marriage.map (·.assess (older .no)) = [.excluded, .supported] := by decide
example : marriage.map (·.assess (older .missing)) = [.pending, .pending] := by decide

/-!
Additional local readings for results/consistency/eh/refinements.md.
List positions correspond to the indicated pair, in order. A supported row
can itself express doubt. Exclusion never establishes the opposite result.
-/
namespace FollowUp

private def requireFact (c : Clause) (name : String) : Clause :=
  { c with guards := c.guards ++ [.anyOf [.fact name]] }

-- EH 50.1, rows 1 and 4. Restrict this experiment to money given at
-- betrothal and set aside mistake, refusal by a minor and failed conditions.
-- Chatam Sofer EH I 105 §§6,8 distinguishes proof from public confusion.
private def doubtful := "ספק בחלות הקידושין מתחילה"
private def burden := "נטל הראיה על המחזיק ולא הורם"
private def refund := [excludeWhen eh050_1[0] doubtful,
  requireFact (requireFact eh050_1[3] doubtful) burden]
private def money (d p : Value) : Facts := [(doubtful, d), (burden, p)]
example : refund.map (·.assess (money .no .missing)) = [.supported, .excluded] := by decide
example : refund.map (·.assess (money .yes .yes)) = [.excluded, .supported] := by decide
-- A claimant who has not discharged the burden cannot use doubt alone.
example : refund.map (·.assess (money .yes .no)) = [.excluded, .excluded] := by decide
example : refund.map (·.assess (money .yes .missing)) = [.excluded, .pending] := by decide

-- EH 118.19, rows 14 and 15. A single event is being tested under an
-- applicable community enactment. An unpaid promise has its own analysis.
-- Terumat HaDeshen II 267 leaves the conversion case for deliberation.
private def enactment := "נדוניה שנגבתה במסגרת התקנה"
private def died := "מיתה או הריגה בלא זרע קיימא"
private def dowry := [requireFact (requireFact eh118_19[13] enactment) died,
  requireFact eh118_19[14] enactment]
private def payment (paidIn death conversion : Value) : Facts :=
  [(enactment, paidIn), (died, death), ("נשתמדו", conversion)]
example : dowry.map (·.assess (payment .yes .yes .no)) = [.supported, .excluded] := by decide
-- This supports the qualified text of row 15, tagged uncertain.
example : dowry.map (·.assess (payment .yes .no .yes)) = [.excluded, .supported] := by decide
example : dowry.map (·.assess (payment .no .no .yes)) = [.excluded, .excluded] := by decide
example : dowry.map (·.assess (payment .missing .no .yes)) = [.excluded, .pending] := by decide

-- EH 164.6, rows 1 and 6. Two readings of the definite eighth-month
-- case. No inference here from an unknown term to a known short term.
-- Maggid Mishneh 1.5 treats survival as sufficient. Beit Meir 156.5
-- also requires completed signs to dispense with halitzah in this case.
private def signs := "נגמרו הסימנים"
private def eighth (x : Value) : Facts :=
  [(days, .yes), ("כלו לו חדשיו", .no), (signs, x),
   (incomplete, match x with | .yes => .no | .no => .yes | _ => .missing)]
private def bothTests := [excludeWhen eh164_6[0] days, requireFact eh164_6[5] signs]
example : later.map (·.assess (eighth .no)) = [.excluded, .supported] := by decide
-- Neither positive conclusion follows in the stricter experiment.
example : bothTests.map (·.assess (eighth .no)) = [.excluded, .excluded] := by decide
example : bothTests.map (·.assess (eighth .missing)) = [.excluded, .pending] := by decide
example : bothTests.map (·.assess (eighth .yes)) = [.excluded, .supported] := by decide
example : later.map (·.assess (eighth .yes)) = [.excluded, .supported] := by decide

-- EH 50.1. Compare immediate protest after discovery of a defect with
-- initial silence followed by protest, without a prior stipulation
-- (Chelkat Mechokek 39.9). This supplies a premise to the proof test.
private def defect (immediate proof : Value) :=
  refund.map (·.assess (money immediate proof))
example : defect .no .yes = [.supported, .excluded] := by decide
example : defect .yes .missing = [.excluded, .pending] := by decide
example : defect .missing .yes = [.pending, .pending] := by decide

-- EH 118.19. In the two custody arrangements of Maharil 61, a trustee
-- acting for the couple can count as receipt. Mere delayed payment cannot.
-- Test the proposed application to conversion with no intervening death.
private def trustee (forCouple : Value) :=
  dowry.map (·.assess (payment forCouple .no .yes))
example : trustee .yes = [.excluded, .supported] := by decide
example : trustee .no = [.excluded, .excluded] := by decide
example : trustee .missing = [.excluded, .pending] := by decide

-- EH 164.6. Fix a known eighth-month birth, thirty days of survival
-- and verified incomplete signs. Compare status alone before any
-- inference about the marriage or a get. Unexamined signs are outside
-- this test (Tashbetz III 257, 327).
private inductive Status | viable | doubtful | nefel deriving DecidableEq
private inductive Account | tashbetz | beitMeir | bachOnTosafot
private def afterThirty (a : Account) (incompleteVerified : Value) : Option Status :=
  match incompleteVerified, a with
  | .yes, .tashbetz => some .viable      -- III 242, 285
  | .yes, .beitMeir => some .doubtful    -- EH 156.5
  | .yes, .bachOnTosafot => some .nefel  -- EH 156.8
  | _, _ => none
private def positions (v : Value) :=
  [Account.tashbetz, .beitMeir, .bachOnTosafot].map (afterThirty · v)
example : positions .yes = [some .viable, some .doubtful, some .nefel] := by decide
example : positions .missing = [none, none, none] := by decide

end FollowUp

end ShulchanAruch.EvenHaEzer.Detail.ReviewCases
