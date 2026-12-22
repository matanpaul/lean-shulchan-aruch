/-!
Three questions, kept separate. A true result means that a particular
test fires. No row establishes the validity of an appointment or verdict.
The candidate, town and private dispute are parallel examples. In
particular a town office or local custom can change the private case.

CM 7:11 gives a seven-part standard for each judge. CM 8:1, as read by
Sema, rules out either deficient conduct or deficient Torah learning.
Passing these two checks alone does not establish all seven qualities.
-/
def passesSma (good learned : Bool) := good && learned

-- An experimental reading of "and" as banning only a double deficiency
-- would change the test exactly when ONE quality is deficient.
theorem oneDeficiency (good learned : Bool) :
    (good || learned) ≠ passesSma good learned ↔ good ≠ learned := by
  cases good <;> cases learned <;> decide

/-!
Beit Yosef on Tur CM 8 cites two responsa of Rashba, echoed in Rema 8:1.
Fix a need for a local forum to avert recourse to outside courts.
"shortage" means no locally qualified judges. "best" records the search
for the best available upright, discerning people, not proof of fitness.
The first test records only that setting and search, before assent.
The next two ask whether to read the general public acceptance clause on
its own or import the earlier conditions. Restricting it this way is a
hypothesis. Neither test says that bad conduct is excused.
-/
def shortageRoute (shortage best : Bool) := shortage && best
def publicAcceptance (townAccepts : Bool) := townAccepts
def narrowAcceptance (shortage best townAccepts : Bool) :=
  shortageRoute shortage best && townAccepts

def gap (shortage best townAccepts : Bool) :=
  publicAcceptance townAccepts != narrowAcceptance shortage best townAccepts

theorem publicGap (s b a : Bool) :
    gap s b a = true ↔ a = true ∧ (s = false ∨ b = false) := by
  cases s <;> cases b <;> cases a <;> decide

-- Looking only at towns with a shortage AND a search can never
-- distinguish the two readings, even with both answers to assent.
theorem indistinguishable (s b : Bool) :
    (∀ a, publicAcceptance a = narrowAcceptance s b a) ↔
      shortageRoute s b = true := by
  cases s <;> cases b <;> decide

/-!
CM 22:1. Fix explicit in-court acceptance by a litigant of a person
normally disqualified, no known error, no municipal office or custom.
This person is not an expert independently entitled to sit alone.
Was that person accepted in place of a full court of three (two
deficiencies) or only as one judge? A kinyan is a formal undertaking.
True here means the accepting party cannot withdraw on this ground.
Columns follow the Mechaber and the dissent reported by Rema.
-/
def privateLocked (kinyan finalJudgment : Bool) := kinyan || finalJudgment
def privateLockedDissent (asPanel kinyan finalJudgment : Bool) :=
  kinyan || (finalJudgment && !asPanel)
def comparison (asPanel kinyan finalJudgment : Bool) :=
  (privateLocked kinyan finalJudgment,
   privateLockedDissent asPanel kinyan finalJudgment)

-- The only way to distinguish these readings. Changing ANY one of
-- these three facts in this witness removes the disagreement.
theorem privateGap (p k f : Bool) :
    privateLocked k f ≠ privateLockedDissent p k f ↔
      p = true ∧ k = false ∧ f = true := by
  cases p <;> cases k <;> cases f <;> decide

-- Which answers can coexist? Fix both ordinary credentials. The town's
-- two facts (emergency setting with search, public acceptance) can occur
-- in all four combinations with every possible pair of private answers.
-- This remains true even with a search and without a kinyan.
-- The sole restriction is that the dissent never bars withdrawal when
-- the Mechaber permits it. The construction witnesses 4 × 3 patterns.
-- Independence is for these parallel models, not for one court sitting
-- under all three regimes simultaneously.
def profile (g l s b a p k f : Bool) :=
  (passesSma g l, shortageRoute s b, publicAcceptance a, comparison p k f)

theorem possibleProfiles (g l ordinary emergency assent m d : Bool) :
    (∃ s a p f : Bool, profile g l s true a p false f =
      (ordinary, emergency, assent, (m, d))) ↔
    ordinary = passesSma g l ∧ (d = true → m = true) := by
  constructor
  · rintro ⟨s, a, p, f, h⟩
    simp only [profile, comparison, Prod.mk.injEq] at h
    rcases h with ⟨rfl, rfl, rfl, rfl, rfl⟩
    exact ⟨rfl, by cases f <;> cases p <;> decide⟩
  · rintro ⟨rfl, h⟩
    refine ⟨emergency, assent, !d, m, ?_⟩
    cases m <;> cases d <;> simp_all [profile, shortageRoute,
      publicAcceptance, comparison, privateLocked, privateLockedDissent]

-- The witnesses above fix two inputs. Releasing them adds no new pattern.
theorem noFurtherPatterns (g l s b a p k f : Bool) :
    ∃ s' a' p' f' : Bool,
      profile g l s' true a' p' false f' = profile g l s b a p k f := by
  apply (possibleProfiles g l _ _ _ _ _).mpr
  exact ⟨rfl, by cases k <;> cases f <;> cases p <;> decide⟩

-- Emit all eight independent switches first, followed by seven tests.
def row (g l s b a p k f : Bool) :=
  [g,l,s,b,a,p,k,f,passesSma g l,shortageRoute s b,publicAcceptance a,
   narrowAcceptance s b a,privateLocked k f,privateLockedDissent p k f,
   gap s b a]

def bits := [false, true]
def choices :=
  bits.flatMap fun g => bits.flatMap fun l =>
  bits.flatMap fun s => bits.flatMap fun b => bits.flatMap fun a =>
  bits.flatMap fun p => bits.flatMap fun k => bits.map fun f =>
    row g l s b a p k f

/-!
One further question. Which cases even count as a double deficiency?
CM 22:1, Sema on "two defects" and Shakh §§2–3. The person has no
independent authority to judge alone. Vary personal disqualification
and acting as three rather than as one. Sema counts different kinds
of defect, Shakh also counts two missing seats. The output is the
classification alone: Shakh reserves judgment about the underlying
withdrawal rule. The ordinary qualified member is a baseline control.
-/
def semaDouble (disqualified asPanel : Bool) := disqualified && asPanel
def shakhDouble (disqualified asPanel : Bool) :=
  decide (2 ≤ disqualified.toNat + 2 * asPanel.toNat)

theorem classificationGap (d p : Bool) :
    semaDouble d p ≠ shakhDouble d p ↔ d = false ∧ p = true := by
  cases d <;> cases p <;> decide

-- No test of just one coordinate can reproduce Sema's classification.
theorem bothFactsNeeded :
    (¬ ∃ h : Bool → Bool, ∀ d p, h d = semaDouble d p) ∧
    (¬ ∃ h : Bool → Bool, ∀ d p, h p = semaDouble d p) := by
  constructor
  · rintro ⟨h, e⟩
    exact Bool.false_ne_true ((e true false).symm.trans (e true true))
  · rintro ⟨h, e⟩
    exact Bool.false_ne_true ((e false true).symm.trans (e true true))

-- In the principal example the person is disqualified, so the two
-- ways of counting agree. Varying the procedural rule is a distinct
-- issue from varying what counts as two defects.
theorem fixedDisqualification (p k f : Bool) :
    semaDouble true p = shakhDouble true p ∧
    privateLockedDissent p k f = (k || (f && !semaDouble true p)) := by
  cases p <;> cases k <;> cases f <;> decide

/-!
Can a set of cases separate all three procedural hypotheses?

These are conditional experiments, not three rulings. Extend the
Mechaber's finality test to the qualified substitute as a baseline.
Then apply the dissent's rule in turn with each way of counting
defects. The third experiment is NOT a ruling attributed to Shakh.
The tested ground of withdrawal concerns the acceptance alone.
-/
structure Trial where
  disqualified : Bool
  asPanel : Bool
  kinyan : Bool
  finalJudgment : Bool

def baseline (t : Trial) := privateLocked t.kinyan t.finalJudgment
def byKind (t : Trial) :=
  privateLockedDissent (semaDouble t.disqualified t.asPanel) t.kinyan t.finalJudgment
def byCount (t : Trial) :=
  privateLockedDissent (shakhDouble t.disqualified t.asPanel) t.kinyan t.finalJudgment

def disqualifiedTrial : Trial := ⟨true, true, false, true⟩
def qualifiedTrial : Trial := ⟨false, true, false, true⟩

theorem separatesRule (t : Trial) :
    baseline t ≠ byKind t ↔ t = disqualifiedTrial := by
  rcases t with ⟨d, p, k, f⟩
  cases d <;> cases p <;> cases k <;> cases f <;>
    simp [baseline, byKind, disqualifiedTrial, privateLocked,
          privateLockedDissent, semaDouble]

theorem separatesCounting (t : Trial) :
    byKind t ≠ byCount t ↔ t = qualifiedTrial := by
  rcases t with ⟨d, p, k, f⟩
  cases d <;> cases p <;> cases k <;> cases f <;>
    simp [byKind, byCount, qualifiedTrial, privateLockedDissent, semaDouble,
          shakhDouble]

def separates (tested : Trial → Prop) (a b : Trial → Bool) : Prop :=
  ∃ t, tested t ∧ a t ≠ b t

-- This holds for ANY selection of trials, not just the presets.
-- The two indispensable witnesses differ only in personal eligibility.
theorem minimalExperiment (tested : Trial → Prop) :
    (separates tested baseline byKind ∧ separates tested byKind byCount ∧
     separates tested baseline byCount) ↔
    tested disqualifiedTrial ∧ tested qualifiedTrial := by
  constructor
  · rintro ⟨⟨x, hx, h₁⟩, ⟨y, hy, h₂⟩, _⟩
    exact ⟨(separatesRule x).mp h₁ ▸ hx, (separatesCounting y).mp h₂ ▸ hy⟩
  · rintro ⟨hd, hq⟩
    exact ⟨⟨disqualifiedTrial, hd, by decide⟩,
           ⟨qualifiedTrial, hq, by decide⟩,
           ⟨disqualifiedTrial, hd, by decide⟩⟩

theorem twoSignatures :
    [disqualifiedTrial, qualifiedTrial].map baseline = [true, true] ∧
    [disqualifiedTrial, qualifiedTrial].map byKind = [false, true] ∧
    [disqualifiedTrial, qualifiedTrial].map byCount = [false, false] := by decide

def variants := bits.flatMap fun d => bits.map fun p =>
  [d, p, semaDouble d p, shakhDouble d p]

def trials :=
  bits.flatMap fun d => bits.flatMap fun p =>
  bits.flatMap fun k => bits.map fun f =>
    let t : Trial := ⟨d, p, k, f⟩
    [d, p, k, f, baseline t, byKind t, byCount t]

def results := [comparison false false true, comparison true false true,
                comparison true true true, comparison true false false]
#eval results
#eval choices
#eval variants
#eval trials
