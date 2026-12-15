import ShulchanAruch.Books

namespace ShulchanAruch

def volume : Part → List Chapter
  | .oc => Books.oc
  | .yd => Books.yd
  | .eh => Books.eh
  | .cm => Books.cm

theorem indexed (p : Part) : (volume p).map (fun c => c.text.length) = counts p := by
  cases p with
  | oc => exact Books.oc_indexed
  | yd => exact Books.yd_indexed
  | eh => exact Books.eh_indexed
  | cm => exact Books.cm_indexed

def chapter? (p : Part) : Nat → Option Chapter
  | 0 => none
  | n+1 => (volume p)[n]?

def read? (p : Part) (siman seif : Nat) : Option String :=
  (chapter? p siman).bind (·.read seif)

/-- For every part and all natural indices, the fast count check agrees
    with looking for a string in the actual book, including invalid addresses. -/
theorem resolves_iff_read (p : Part) (s k : Nat) :
    resolves p s k = (read? p s k).isSome := by
  cases s with
  | zero => cases k <;> rfl
  | succ n =>
    simp only [read?, chapter?]
    cases k with
    | zero =>
      cases (volume p)[n]? <;> rfl
    | succ j =>
      simp only [resolves, ← indexed, List.getElem?_map]
      cases (volume p)[n]? with
      | none => simp
      | some c =>
        by_cases h : j < c.text.length <;> simp [Chapter.read, h]

def readCitation (r : Citation) : String :=
  (read? r.part r.siman r.seif).get (by rw [← resolves_iff_read]; exact r.inRange)

def readAppendix : AppendixCitation → String
  | .get k h => Books.get.text[k-1]'(by rw [Books.get_indexed]; omega)
  | .halitzah k h => Books.halitzah.text[k-1]'(by rw [Books.halitzah_indexed]; omega)

end ShulchanAruch
