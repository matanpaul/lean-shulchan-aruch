import ShulchanAruch.Consistency.Competition
import ShulchanAruch.Consistency.Registry

/-! Restrict a comparison to the *entire* unanswered portion of one coverage
    question. Every original alternative must have a refuted guard. No fact
    from an individual example is taken to describe all missing cases. -/
namespace ShulchanAruch.Yoreh.Commentary
open ShulchanAruch.Orach.Detail ShulchanAruch.Consistency
open ShulchanAruch.Consistency.Competition

def unanswered? (cs : List Clause) (p : Profile) (reading issue : String)
    (extra : List Group := []) : Option Domain := do
  let [q] := p.questions.filter (fun x => x.reading == reading && x.issue == issue) | none
  let arms := p.tags.filterMap fun t => do
    guard (t.reading == reading && t.issue == issue)
    let c ← cs[t.row-1]?
    guard (c.role.operational && !c.guards.isEmpty)
    return c.guards
  guard (!arms.isEmpty)
  return ⟨q.domain ++ extra, p.avoid ++ arms, []⟩

/-- The final gloss of 153.3 is contextual. In this comparison only, take
    the preceding clause's terrain alternatives as its missing premise. -/
def contextual153 := (Detail.yd153_3.zipIdx 1).map fun (c, j) =>
  if j == 4 then { c with guards := Detail.yd153_3[2].guards } else c

example : Detail.yd153_3[3].guards.isEmpty := by decide
example : !contextual153[3].guards.isEmpty := by decide

end ShulchanAruch.Yoreh.Commentary
