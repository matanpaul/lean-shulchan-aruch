-- Proposed comparison by @cohenaba770, issue #2. Keep each source's
-- circumstances separate. The other setting is a second hypothetical.
-- We fix actual, incidental distress outside the first-night question,
-- and consider a mourner claiming sensitivity. Vary the remaining facts.
def tests (ordinary sensitive peers relief known cleanly severe harm : Bool) :=
  let hut := Hut.comparison true ordinary sensitive peers true relief
  [hut.1, hut.2, (Mourner.comparison true known cleanly severe harm).2]

-- Three yes/no results suggest eight combinations. Exactly six occur.
-- The ordinary test implies the extended one. The personal test can
-- independently be true or false with each possible pair.
theorem attainable (a b c : Bool) :
    (∃ o s p r k l d h, tests o s p r k l d h = [a,b,c]) ↔
    (a = true → b = true) := by
  constructor
  · rintro ⟨o,s,p,r,k,l,d,h,eq⟩
    simp only [tests, List.cons.injEq] at eq
    rw [← eq.1, ← eq.2.1]
    exact Hut.ordinaryImpliesExtended _ _ _ _ _ _
  · intro hab
    refine ⟨a,true,b,true,true,true,true,c,?_⟩
    cases a <;> cases b <;> cases c <;> first | decide | simp_all

-- Even a known sensitive person, frequent washing and severe distress
-- leave two independent questions: what peers experience, and michush.
theorem twoMissing (peers harm : Bool) :
    tests false true peers true true true true harm = [false,peers,harm] := by
  cases peers <;> cases harm <;> decide

def six := [tests true true true true true true true true,
  tests true true true true true true true false,
  tests false true true true true true true true,
  tests false true true true true true true false,
  tests false true false true true true true true,
  tests false true false true true true true false]

-- The interactive table includes inputs beside outputs. This lets the
-- reader leave any observation unknown and view all matching completions.
def variations := [false,true]
def table := variations.flatMap fun o => variations.flatMap fun s =>
  variations.flatMap fun p => variations.flatMap fun r =>
  variations.flatMap fun k => variations.flatMap fun l =>
  variations.flatMap fun d => variations.map fun h =>
  [o,s,p,r,k,l,d,h] ++ tests o s p r k l d h
#eval six ++ table
