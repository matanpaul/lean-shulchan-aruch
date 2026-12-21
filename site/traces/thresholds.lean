-- Build after the two case files, wrapped in namespaces Court and Table.
-- Is there one threshold compatible with both sets of examples?
theorem shared (cut : Nat) : (Court.fits cut ∧ Table.fits cut) ↔ cut = 7 := by
  rw [Court.possible, Table.uniqueCut]
  omega

-- Adding the later source as a premise rules out a shared cutoff.
theorem noShared (cut : Nat) :
    ¬ ((Court.fits cut ∧ Court.joins cut 6 = true) ∧ Table.fits cut) := by
  rw [Court.withSix, Table.uniqueCut]
  omega

def cutoffs (addSix : Bool) := (List.range 11).filter fun k =>
  Court.joins k 9 && !Court.joins k 1 && !Court.joins k 5 &&
  (!addSix || Court.joins k 6)

def tableCutoffs := (List.range 11).filter fun k =>
  Table.threshold k 9 && Table.threshold k 7 && !Table.threshold k 6
#eval [cutoffs false, cutoffs true, tableCutoffs]
