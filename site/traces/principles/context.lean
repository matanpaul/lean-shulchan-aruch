-- Compare the structure of two questions, not their legal outcomes.
-- Loss enables one test, absence of a fourth partition the other.
-- Habit and savings correspond to the *absence* of doorway roles.
def projectStay (s : Lodging.Stay) : Posts.Portico :=
  ⟨!s.loss, !s.habitual, !(Lodging.savedRent s)⟩

theorem identicalTests (s : Lodging.Stay) :
    Posts.comparePosts (projectStay s) = Lodging.compareStay s := by
  simp [projectStay, Posts.comparePosts, Posts.byDesign, Posts.byFunction,
    Lodging.compareStay, Lodging.byHabit, Lodging.bySavings]

-- Every pattern of the post model is reached by this correspondence.
theorem allPatterns (p : Posts.Portico) : ∃ s, projectStay s = p := by
  refine ⟨⟨!p.fourthPartition, !p.designedForEntry, !p.framesEntryNow, false, false⟩, ?_⟩
  simp [projectStay, Lodging.savedRent]

-- In both models, a mismatch between background and actual situation
-- matters exactly when the independent prerequisite is present.
theorem twoDirections (s : Lodging.Stay) :
    Posts.byDesign (projectStay s) ≠ Posts.byFunction (projectStay s) ↔
      s.loss = true ∧ s.habitual ≠ Lodging.savedRent s := by
  simpa [Posts.comparePosts, Lodging.compareStay, Posts.byDesign, Posts.byFunction,
    projectStay, Lodging.byHabit, Lodging.bySavings] using Lodging.when_different s

def stayRow (loss : Bool) : List Bool :=
  let s : Lodging.Stay := ⟨loss,true,true,true,true⟩
  [Lodging.byHabit s, Lodging.bySavings s]
def postRow (wall : Bool) : List Bool :=
  let p : Posts.Portico := ⟨wall,false,true⟩
  [Posts.byDesign p, Posts.byFunction p]
#eval [stayRow true, postRow false, stayRow false, postRow true]
