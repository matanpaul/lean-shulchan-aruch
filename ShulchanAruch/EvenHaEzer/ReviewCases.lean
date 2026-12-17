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

end ShulchanAruch.EvenHaEzer.Detail.ReviewCases
