-- YD 286:6. Both posts support the roof of the same three-walled portico.
-- Does the specific support-only rationale still apply? These are two
-- hypotheses about dual use, not two attributed rulings on the obligation.
structure Portico where
  fourthPartition : Bool
  designedForEntry : Bool
  framesEntryNow : Bool

def byDesign (p : Portico) := !p.fourthPartition && !p.designedForEntry
def byFunction (p : Portico) := !p.fourthPartition && !p.framesEntryNow

theorem split (p : Portico) :
    byDesign p ≠ byFunction p ↔
      p.fourthPartition = false ∧ p.designedForEntry ≠ p.framesEntryNow := by
  cases p with
  | mk w d f => cases w <;> cases d <;> cases f <;> decide

-- A plan is sufficient to make the two tests diverge precisely if the
-- fourth side stays open and the posts do not frame an entrance yet.
theorem planned (w f : Bool) :
    let p : Portico := ⟨w, true, f⟩
    byDesign p ≠ byFunction p ↔ w = false ∧ f = false := by
  cases w <;> cases f <;> decide

def comparePosts (p : Portico) := (byDesign p, byFunction p)
example : comparePosts ⟨false, true, false⟩ = (false, true) := by decide

def results := [comparePosts ⟨false, false, false⟩, comparePosts ⟨false, true, false⟩,
                comparePosts ⟨false, true, true⟩, comparePosts ⟨false, false, true⟩,
                comparePosts ⟨true, true, false⟩]
#eval results
