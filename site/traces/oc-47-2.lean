-- OC 47:2 and 47:4. The blessings thank God for "His Torah". Mishnah,
-- Talmud and Midrash carry the names of sages. Two stated reasons for
-- blessing over them, as Arukh HaShulchan 47:8 applies them.
-- We assume the text is Torah of some kind.
-- "law" means its main point explains laws of the Torah. This is Arukh
-- HaShulchan's reading of Rabbeinu Yonah.
-- "spoken" means recited aloud. Thought alone needs no blessing in 47:4.
-- The second test follows Shulchan Arukh HaRav 47:2, where all of it is
-- Torah given to Moses at Sinai. Writing stays outside the model.
def comparison (law spoken : Bool) : Bool × Bool :=
  (spoken && law, spoken)

theorem narrowImpliesBroad (l s : Bool) (h : (comparison l s).1 = true) :
    (comparison l s).2 = true := by
  cases l <;> cases s <;> simp_all [comparison]

-- One separating assignment among the four.
theorem onlyDifference (l s : Bool) :
    (comparison l s).1 ≠ (comparison l s).2 ↔ l = false ∧ s = true := by
  cases l <;> cases s <;> decide

-- Each genre named in the seif or its gloss explains law. No fact about
-- those genres can show which reason is at work.
theorem namedGenresCannotSeparate (s : Bool) :
    (comparison true s).1 = (comparison true s).2 := by
  cases s <;> rfl

-- Knowing only whether the words are spoken cannot decide the first test.
theorem lawIndispensable :
    ¬ ∃ decideWithoutLaw : Bool → Bool, ∀ l s, decideWithoutLaw s = (comparison l s).1 := by
  rintro ⟨_, h⟩
  have impossible := (h false true).symm.trans (h true true)
  contradiction

-- Addendum. Our inference. No source we read states it.
-- Shabbat 23a grounds what the sages command in Deuteronomy 17:11 and 32:7.
-- Suppose that this authority also makes all that they teach "His Torah".
-- "heeded" says the teaching comes from those the verses say to heed.
def byAuthority (heeded spoken : Bool) : Bool := heeded && spoken

-- No genre then needs a reason of its own. For a heeded teacher the route
-- gives the answers of the second test in every case, without the premise
-- that the content was given at Sinai.
theorem authorityMatchesBroad (l s : Bool) :
    byAuthority true s = (comparison l s).2 := by
  cases l <;> cases s <;> rfl

-- It parts from the first test in the same single case, aggadah aloud.
theorem authorityPartsAtAggadah (l s : Bool) :
    byAuthority true s ≠ (comparison l s).1 ↔ l = false ∧ s = true := by
  cases l <;> cases s <;> decide

-- Berakhot 11b in the Bavli as read on Sefaria. A speaker either exempts a
-- genre that the sages teach or exempts none. The Rif orders the speakers
-- differently. There too only the last speaker exempts none.
inductive Speaker where | huna | elazar | yochanan | rava
inductive Genre where | midrash | mishnah | talmud
def exempts : Speaker → Option Genre
  | .huna => some .midrash
  | .elazar => some .mishnah
  | .yochanan => some .talmud   -- bracketed in that edition
  | .rava => none

-- The route never exempts a spoken teaching of the sages, so it fits Rava
-- alone. The three earlier speakers each exempt a genre. Their dispute did
-- not rest on authority alone.
theorem authorityFitsOnlyRava (p : Speaker) :
    (∀ g, exempts p = some g → byAuthority true true = false) ↔ p = .rava := by
  cases p <;> simp [exempts, byAuthority]

def results := [
  comparison true true,
  comparison false true,
  comparison true false,
  comparison false false]
#eval results
