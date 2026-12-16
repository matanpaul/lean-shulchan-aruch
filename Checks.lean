import ShulchanAruch.Research.Interpretations

open ShulchanAruch

-- Regression checks at the end of each volume and at the empty numbering slot.
example : resolves .oc 697 1 ∧ ¬resolves .oc 698 1 := by decide +kernel
example : resolves .yd 403 1 ∧ ¬resolves .yd 404 1 := by decide +kernel
example : resolves .eh 178 1 ∧ ¬resolves .eh 179 1 := by decide +kernel
example : resolves .cm 427 1 ∧ ¬resolves .cm 428 1 := by decide +kernel
example : read? .yd 169 1 = none := by decide +kernel
example : read? .cm 41 5 = none := by decide +kernel
example : read? .cm 306 1 = some (readCitation Artisan.CM.artisanSource) := by
  decide +kernel
example : Books.oc001.refs.map (fun r => (r.siman, r.seif)) = [(47, some 13)] := by
  decide +kernel

-- These are positions in the list of references, not seif numbers.
example : Books.yd160.misses.length = 1 := by decide +kernel
example : Books.oc515.misses.length = 1 := by decide +kernel

example : ((Books.eh169.refs.find? (fun r => r.fromSeif == 12)).bind
    (Audit.lookup .eh 169)).map (·.status) = some .layout := by decide +kernel

-- The one-seif siman at the end of OC cannot be covered by a draft or a gap.
example : Orach.checkSiman 697 [] = false := by decide +kernel
example : Orach.checkSiman 697
    [⟨697, 1, .conditional, [.fact "מקרה"], "תוצאה"⟩] = false := by decide +kernel
example : Orach.checkSiman 697
    [⟨697, 1, .selected, [.fact "מקרה"], "תוצאה"⟩,
     ⟨697, 1, .directive, [.fact "מקרה"], "תוצאה"⟩] = false := by decide +kernel

#print axioms resolves_iff_read
#print axioms Artisan.exactly_one_agrees
#print axioms Foundations.referral_iff
#print axioms Audit.audit_checked
#print axioms Orach.conclusion_iff
#print axioms Orach.conclusion_iff_holds
#print axioms Orach.all_answered
#print axioms Orach.Cases.one_response
#print axioms Orach.Cases.small_dimensions_iff
#print axioms Orach.every_seif_has_rule
#print axioms Orach.Cases.gap_threshold
#print axioms Orach.Detail.Group.eval_iff
#print axioms Orach.Detail.Clause.match_iff
#print axioms Orach.Detail.mem_select
#print axioms Orach.Detail.no_trigger_without_facts
#print axioms Orach.Detail.omerParts_iff
#print axioms Yoreh.Detail.every_seif_has_reading
#print axioms Yoreh.Detail.every_seif_has_rule
#print axioms Yoreh.Detail.reference_only
#print axioms Yoreh.Detail.Cases.sixty_rescale
#print axioms Consistency.solve_none_iff
#print axioms Consistency.conflict_exists_iff
#print axioms Consistency.divergence_exists_iff
#print axioms Consistency.gap_iff
