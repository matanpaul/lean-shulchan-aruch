/- An optional comparison of bounded interpretations. The first fact is bit zero.
   A missing answer cannot show either agreement or a counterexample. -/
namespace CrossBook
inductive Answer where
  | yes | no | unknown
  deriving BEq, DecidableEq, Repr

inductive Result where
  | same | split | unresolved
  deriving BEq, DecidableEq, Repr

def compareAnswers (row : List Answer) : Result :=
  if row.contains .yes && row.contains .no then .split
  else if row.contains .unknown then .unresolved else .same

def distance (width i j : Nat) : Nat :=
  ((List.range width).filter fun b => i.testBit b != j.testBit b).length

/-- From a match seek a difference. From a difference seek a match.
    From an unresolved row prefer a counterexample if there is one. -/
def check (width : Nat) (evaluate : Nat → List Answer)
    (rows : List (List Answer)) (next : List (Option Nat)) : Bool :=
  let masks := List.range (2 ^ width)
  let kind := fun i => compareAnswers (evaluate i)
  rows == masks.map evaluate && next.length == masks.length &&
    masks.all fun i =>
      let target := if kind i == .split || !(masks.any fun j => kind j == .split)
                    then Result.same else Result.split
      let candidates := masks.filter fun j => j != i && kind j == target && kind i != target
      match next[i]? with
      | some none => candidates.isEmpty
      | some (some j) => candidates.contains j && candidates.all fun k =>
        distance width i j < distance width i k ||
          (distance width i j == distance width i k && j <= k)
      | none => false
end CrossBook

namespace CrossBook.proof_of_intent
-- Can circumstances undo an act?
-- האם אומדנא יכולה לבטל מעשה?
-- Can the inference about unspoken intent defeat the apparent result?
-- האם אומדנא בדבר כוונה שלא נאמרה יכולה לבטל את התוצאה הנראית לעין?
-- Test whether compelling evidence of private intent carries the same weight in a sale and in betrothal.
-- נבדוק אם לאומדנא דמוכח יש אותו משקל במכר ובקידושין.
-- The comparison changes only the strength of an inference. Betrothal against her will and payment of an existing debt have separate rules in the same seif.
-- ההשוואה משנה רק את עוצמת האומדנא. באותו סעיף נידונו בנפרד קידושין בעל כורחה ופירעון חוב קיים.
-- f0 · The surrounding evidence is compelling. / הנסיבות עולות לכדי אומדנא דמוכח.
-- cm-207-4 · כיון דבשעת המכירה לא אמר אינו חוזר: הגה מיהו אי איכא אומדנא דמוכח נתבטל המקח
-- Main text and Rema’s gloss
-- גוף הסעיף והגהת הרמ״א
-- A seller has a particular purpose in mind but states no condition at the sale. The plan fails.
-- למוכר מטרה מסוימת והוא אינו מפרש אותה בשעת המכר. לבסוף התוכנית אינה יוצאת לפועל.
-- The main text holds the seller to the sale even when the purpose seems apparent. Rema makes an exception for a compelling inference.
-- לפי גוף הסעיף אין המוכר חוזר בו גם כשנראה שמכר לשם אותה מטרה. הרמ״א מבטל את המקח כשיש אומדנא דמוכח.
def cm (f0 : Bool) : Answer := (if f0 then .yes else .no)
-- eh-42-1 · ואין הולכין בענין קידושין אחר אומדנות והוכחות המוכיחות שלא כיוונה לשם קידושין
-- Rema’s gloss
-- הגהת הרמ״א
-- She asked him to betroth her. He threw the betrothal money into her lap with the declaration, and she immediately shook it off and said she had been joking.
-- היא ביקשה שיקדש אותה. הוא זרק כסף קידושין לחיקה ואמר לה שהיא מקודשת לו. מיד ניערה את בגדיה וטענה שהתכוונה לשחוק.
-- In this case Rema upholds the betrothal even when the circumstances support her account. Strengthening that inference alone does not change his answer.
-- במקרה זה הרמ״א מקיים את הקידושין גם כשהנסיבות תומכות בדבריה. חיזוק האומדנא לבדו אינו משנה את התוצאה.
def eh (_f0 : Bool) : Answer := .no
def evaluate (mask : Nat) := [cm (mask.testBit 0), eh (mask.testBit 0)]
theorem published : check 1 evaluate [[.no, .no], [.yes, .no]] [some 1, some 0] = true := by decide
theorem counterexample : compareAnswers (evaluate 1) = .split := by decide
end CrossBook.proof_of_intent
