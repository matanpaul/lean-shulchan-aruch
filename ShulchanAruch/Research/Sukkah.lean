import ShulchanAruch.Consistency.Dimensions

/-! Optional editorial inference for OC 640:1. It is never applied by the default scan. -/
namespace ShulchanAruch.Consistency.Dimensions
open ShulchanAruch.Orach ShulchanAruch.Orach.Detail

/-- A reason for removing one exemption never removes the other grounds. -/
structure Priority where
  exempt : Nat
  duties : List Nat
  absolute : List String
  defeasible : String
  exception : String
  label : String

private def yes (labels : List String) := Group.anyOf (labels.map Test.fact)
private def no (labels : List String) := Group.noneOf (labels.map Test.fact)

/-- E iff A or (S and not H). Require both directions so the solver cannot
    choose a new exemption independently. -/
def Priority.constraints (p : Priority) : Exclusions :=
  [[yes [p.label], no (p.defeasible :: p.absolute)],
   [yes [p.label], no p.absolute, yes [p.exception]],
   [no [p.label], yes p.absolute],
   [no [p.label], yes [p.defeasible], no [p.exception]]]

def applyPriority (m : Model) (p : Priority) : Model :=
  let cs := (m.clauses.zipIdx 1).map fun (c, j) =>
    if j == p.exempt then {c with guards := c.guards ++ [yes [p.label]]}
    else if p.duties.contains j then {c with guards := c.guards ++ [no [p.label]]}
    else c
  {m with clauses := cs, profile := {m.profile with avoid := m.profile.avoid ++ p.constraints}}

def sukkah : Priority :=
  ⟨1, [2, 3], ["נשים", "קטנים"], "עבדים", "וכן מי שחציו עבד וחציו בן חורין",
   "פטור עצמאי מישיבה בסוכה"⟩

def refineSukkah (m : Model) : Model :=
  let m := applyPriority m sukkah
  let q : Question := ⟨"sukkah", "main", [yes ["נשים", "קטנים", "עבדים",
    "טומטום ואנדרוגינוס", "וכן מי שחציו עבד וחציו בן חורין"]]⟩
  let bad := [[yes ["נשים"], yes ["טומטום ואנדרוגינוס"]]]
  let prof := {m.profile with questions := m.profile.questions ++ [q], avoid := m.profile.avoid ++ bad}
  {m with profile := prof}

end ShulchanAruch.Consistency.Dimensions
