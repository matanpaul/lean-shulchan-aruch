-- YD 381:3. Research model after @cohenaba770, issue #2.
-- Compare accepting an assertion alone with testing four pieces of evidence.
-- "claim" selects the assertion to assess. It is a scope switch, not a
-- requirement that the mourner speak. "harm" models reaching michush.
def comparison (claim known cleanly severe harm : Bool) : Bool × Bool :=
  (claim, claim && known && cleanly && severe && harm)

theorem gap (claim known cleanly severe harm : Bool) :
    (comparison claim known cleanly severe harm).1 ≠
    (comparison claim known cleanly severe harm).2 ↔
    claim = true ∧ (known = false ∨ cleanly = false ∨ severe = false ∨ harm = false) := by
  cases claim <;> cases known <;> cases cleanly <;> cases severe <;> cases harm <;> decide

-- A claim has been made. Summarize four potentially incomplete observations.
-- The two bounds fill every missing observation first with no, then with yes.
def bounds (k c s h : Option Bool) : Bool × Bool :=
  let test := fun (fill : Bool) =>
    (comparison true (k.getD fill) (c.getD fill) (s.getD fill) (h.getD fill)).2
  (test false, test true)

-- An unresolved claim is exactly one with a missing observation and no
-- known failure. The two fillings themselves witness both possible answers.
theorem unresolved (k c s h : Option Bool) :
    bounds k c s h = (false, true) ↔
      none ∈ [k,c,s,h] ∧ some false ∉ [k,c,s,h] := by
  cases k <;> cases c <;> cases s <;> cases h <;>
    repeat' first | rename_i b; cases b | decide

-- If both bounds agree, every completion gives that answer.
theorem determined (k c s h : Option Bool) (a b d e : Bool)
    (same : (bounds k c s h).1 = (bounds k c s h).2) :
    (comparison true (k.getD a) (c.getD b) (s.getD d) (h.getD e)).2 =
      (bounds k c s h).1 := by
  cases k <;> cases c <;> cases s <;> cases h <;>
    simp_all [bounds, comparison] <;> grind

-- Drop any single observation, even with three positives. Each gap is real.
example : bounds none true true true = (false,true) ∧
          bounds true none true true = (false,true) ∧
          bounds true true none true = (false,true) ∧
          bounds true true true none = (false,true) := by decide

def results := [comparison true true true true true,
  comparison true false true true true, comparison true true false true true,
  comparison true true true false true, comparison true true true true false,
  comparison false false false false false]
#eval results
