import ShulchanAruch.Orach.Details.From041

/-!
Opt-in study of OC 47:2–4. The Torah blessings speak of "His Torah", while
Mishnah, Talmud and Midrash carry the names of sages. Which stated reason
for blessing over them does the seif test, and where do the reasons part?

* Rabbeinu Yonah on Berakhot 5b (on the Rif): each genre expounds the verses.
  Arukh HaShulchan reads this as "explains the laws of the Torah". The
  tables use his reading. Rabbeinu Yonah does not mention aggadah.
* Shulchan Arukh HaRav OC 47:2: all of it is Torah, given to Moses at Sinai.
* Levush, as Arukh HaShulchan OC 47:8 reports him: all of it is called Torah.

Arukh HaShulchan applies these to aggadah and kabbalah and leaves the law
open. One section extends his test to a teaching first said today. The next
tries the answer of Shabbat 23a, where the sages' authority comes from a
command to heed them. Both steps are our inference and no source read here
states them.

Hebrew excerpts were read on Sefaria on 2026-12-30, with vowels and most
punctuation removed. Each `Source` names the passage quoted, by the title and
the place of its Sefaria reference, with the words and whether the claim is
direct, reported or an inference. A reported view names the person credited
apart from the passage that reports it. The ledger pins each passage, its
edition and the claim. The edition import and the generated rows stay as
they are. No practical ruling follows.
Run: lake env lean ShulchanAruch/Research/TorahBlessing.lean
-/
namespace ShulchanAruch.Research.TorahBlessing
open ShulchanAruch.Orach ShulchanAruch.Orach.Detail

inductive Answer where
  | yes | no | unknown
  deriving DecidableEq, Repr

inductive Claim where
  | direct      -- the quoted work says it in its own name
  | reported (credited : String)    -- the quoted work says it in the name of `credited`
  | inference   -- a step the quoted work marks as its own
  deriving DecidableEq, Repr

/-- `work` and `place` are the passage the words are quoted from. Joined by a
    space they give its Sefaria reference. -/
structure Source where
  work : String
  place : String
  words : String
  claim : Claim

namespace Src
def bavli : Source := ⟨"Berakhot", "11b",
  "אמר רב הונא למקרא צריך לברך ולמדרש אינו צריך לברך ורבי אלעזר אמר למקרא ולמדרש צריך לברך למשנה אינו צריך לברך ורבי יוחנן אמר אף למשנה נמי צריך לברך [אבל לתלמוד אינו צריך לברך] ורבא אמר אף לתלמוד צריך", .direct⟩
def rif : Source := ⟨"Rif Berakhot", "5b:4",
  "אמר רב הונא למקרא צריך לברך למשנה ולתלמוד אינו צריך לברך ורבי יוחנן אמר למשנה צריך לברך לתלמוד א\"צ לברך ור\"א אמר אפי' לתלמוד צריך לברך למדרש א\"צ לברך ורב אמר אפילו למדרש נמי צריך לברך", .direct⟩
def rashi : Source := ⟨"Rashi on Berakhot", "11b:11",
  "הוא קרוב למקרא כגון מכילתא וספרא וספרי שהם מדרשי מקראות", .direct⟩
def yonah : Source := ⟨"Rabbeinu Yonah on Berakhot", "5b:2",
  "רבי יוחנן אומר למשנה צריך לברך שבמשנה ג\"כ מפרש הפסוקים ומשם לומד טעמי המצות אבל לתלמוד שהוא פירוש המשנה לא דאין צריך לברך על הפירוש ורבי אלעזר אומר דאפי' לתלמוד צריך לברך שבתלמוד ג\"כ מפרש עיקרי הפסוקים ומסקנא דאפי' למדרש צריך לברך שבמדרש ג\"כ לומד מהפסוקים מק\"ו ומג\"ש ומהמדות שהתורה נדרשת בהם", .direct⟩
def harav : Source := ⟨"Shulchan Arukh HaRav, Orach Chayim", "47:2",
  "צריך לברך בין למקרא לבד בין למשנה לבדה בין לתלמוד לבדו בין למדרש לבדו שהכל תורה היא ונתנה למשה מסיני", .direct⟩
def levush : Source := ⟨"Arukh HaShulchan, Orach Chaim", "47:8",
  "או משום דכולהו תורה מקרי (לבוש)", .reported "Levush"⟩
def ahsYonah : Source := ⟨"Arukh HaShulchan, Orach Chaim", "47:8",
  "ולפי זה משמע שאין החיוב רק בדברים שמפרשים דיני התורה אבל דברי אגדה או קבלה שאין עיקרם לדינים והלכות אינם צריכים ברכה", .inference⟩
def ahsOthers : Source := ⟨"Arukh HaShulchan, Orach Chaim", "47:8",
  "אבל אם נאמר הטעם משום שהכל ניתנה למשה מסיני (הגר\"ז) או משום דכולהו תורה מקרי (לבוש) פשיטא שגם אגדה וקבלה ניתנה למשה מסיני ומקרו תורה", .direct⟩
def ahsOpen : Source := ⟨"Arukh HaShulchan, Orach Chaim", "47:8",
  "אבל מלשון תלמידי רבינו יונה לא משמע כן וצריך עיון לדינא", .direct⟩
def mbMidrash : Source := ⟨"Mishnah Berurah", "47:3",
  "והמחבר ג\"כ מודה בזה אלא דס\"ל דהוא בכלל מקרא", .direct⟩
def megillah : Source := ⟨"Megillah", "19b:5",
  "מלמד שהראהו הקדוש ברוך הוא למשה דקדוקי תורה ודקדוקי סופרים ומה שהסופרים עתידין לחדש", .direct⟩
def berakhot5a : Source := ⟨"Berakhot", "5a:3",
  "מלמד שכולם נתנו למשה מסיני", .direct⟩
def haravManner : Source := ⟨"Shulchan Arukh HaRav, Orach Chayim", "47:2",
  "שיכול לפסק דין בלא נתינת טעם לדבריו שזהו גם כן אינו אלא הרהור", .direct⟩
def haravWriting : Source := ⟨"Shulchan Arukh HaRav, Orach Chayim", "47:3",
  "ולענין מעשה אין לסמך על דבריו לברך על כתיבה לבדה בשום ענין", .direct⟩
def mbWriting : Source := ⟨"Mishnah Berurah", "47:4",
  "ולענין מעשה הסכימו האחרונים שלא לסמוך על דעת המחבר לברך על הכתיבה לבדה", .direct⟩
def mbThought : Source := ⟨"Mishnah Berurah", "47:5",
  "דהרהור לאו כדיבור דמי ולפ\"ז יש ליזהר לאותן הלומדים בעיון מתוך הספר שיזהרו להוציא קצת ד\"ת בפה אחר הברכה", .direct⟩
def mbReason : Source := ⟨"Mishnah Berurah", "47:7",
  "שהטעם שהוא עיקר הדין אינו אלא מהרהר בלבו", .direct⟩
def mbGra : Source := ⟨"Mishnah Berurah", "47:7",
  "והגר\"א בביאורו חולק ע\"ז וס\"ל דלא גרע זה מהקורא מקרא בלבד דצריך לברך ואפי' בהרהור לבד מחמיר שלא להרהר כ\"ז שלא בירך בה\"ת", .reported "Beur HaGra"⟩
def gra : Source := ⟨"Beur HaGra on Shulchan Arukh, Orach Chayim", "47:4:2",
  "אבל כ\"ז צריך עיון דכאן מברך על המצוה וכי ליכא מצוה בהרהור והלא נאמר והגית בו כו' ר\"ל בלב כמ\"ש והגיון לבי וכ\"ש לפסוק דין כו' והלא למקרא צריך לברך", .direct⟩
def ahsWriting : Source := ⟨"Arukh HaShulchan, Orach Chaim", "47:10",
  "ולכן כיון שבעת הכתיבה מהרהר בלבו ומוציאה לחוץ על ידי כתיבה הוי כדיבור וחייב לברך וכן נראה לעניות דעתי עיקר לדינא", .direct⟩
def ahsThought : Source := ⟨"Arukh HaShulchan, Orach Chaim", "47:10",
  "ולכן לא נתקנה ברכת התורה על הרהור תורה רק על לימוד בפה", .direct⟩
def ahsRuling : Source := ⟨"Arukh HaShulchan, Orach Chaim", "47:11",
  "וכן כשמשיב על שאלה אסור מותר כשר פסול כיון שאינו מפרש הטעם הוי כהרהור ולא יברך אף על גב שמצוה גדולה היא וכן המנהג", .direct⟩
def shabbat23a : Source := ⟨"Shabbat", "23a:7",
  "והיכן צונו רב אויא אמר מלא תסור רב נחמיה אמר שאל אביך ויגדך זקניך ויאמרו לך", .direct⟩
def rambamBlessings : Source := ⟨"Mishneh Torah, Blessings", "11:3",
  "אשר קדשנו במצותיו שצוה בהן לשמע מאלו שצונו להדליק נר של חנכה או לקרות את המגלה", .direct⟩
def deutCommand : Source := ⟨"Deuteronomy", "17:11",
  "על פי התורה אשר יורוך ועל המשפט אשר יאמרו לך תעשה לא תסור מן הדבר אשר יגידו לך ימין ושמאל", .direct⟩
def deutPlace : Source := ⟨"Deuteronomy", "17:10",
  "ועשית על פי הדבר אשר יגידו לך מן המקום ההוא", .direct⟩
end Src

/-! ## The generated rows -/

private def anchored (c : Clause) (first last : Nat) (layer : Layer) (text : String) :=
  c.first == first && c.last == last && c.layer == layer && c.role == .rule && c.outcome == text

def listed := oc047_2[0]'(by decide)
def midrashGloss := oc047_2[1]'(by decide)
def writingRow := oc047_3[0]'(by decide)
def thoughtRow := oc047_4[0]'(by decide)
def rulingGloss := oc047_4[1]'(by decide)

#guard anchored listed 1 8 .body "צריך לברך"
#guard anchored midrashGloss 9 12 .gloss "צריך לברך"
#guard anchored writingRow 1 8 .body "אע\"פ שאינו קורא צריך לברך"
#guard anchored thoughtRow 1 5 .body "א\"צ לברך"
#guard anchored rulingGloss 6 23 .gloss "וה\"ה דיכול לפסוק דין בלא נתינת טעם לדבריו"

inductive Matter where
  | mikra | midrash | mishnah | talmud | aggadah | kabbalah
  deriving DecidableEq, Repr

namespace Matter
def label : Matter → String
  | mikra => "מקרא" | midrash => "מדרש" | mishnah => "משנה" | talmud => "גמרא"
  | aggadah => "אגדה" | kabbalah => "קבלה"

def inSeif : Matter → Bool
  | aggadah | kabbalah => false
  | _ => true
end Matter

/-- A row answers only for a genre it names. Silence stays unknown. -/
def rowSays (c : Clause) (m : Matter) : Answer :=
  if c.assess [(m.label, .yes)] == .supported then .yes else .unknown

def body := rowSays listed
def gloss := rowSays midrashGloss

/-- Midrash enters through the gloss. The body row neither includes nor excludes it. -/
theorem baseline (m : Matter) :
    body m = (if m = .mikra ∨ m = .mishnah ∨ m = .talmud then .yes else .unknown) ∧
    gloss m = (if m = .midrash then .yes else .unknown) := by
  cases m <;> decide

/-- Mishnah Berurah 47:3 reads the body as placing Midrash under Mikra.
    A separate reading. The baseline row keeps its silence. -/
def bodyPerMishnahBerurah (m : Matter) : Answer :=
  if m = .midrash then .yes else body m

/-! ## Berakhot 11b in two witnesses

`stated` holds the explicit words. `carried` adds the earlier speaker's
affirmations where a statement opens with אף or אפילו, which is our reading
of those words. The last speaker is Rava in the printed Bavli and Rav in the Rif. -/

inductive Witness where | bavli | rif
inductive Speaker where | huna | elazar | yochanan | last

def stated : Witness → Speaker → Matter → Answer
  | .bavli, .huna, .mikra | .bavli, .elazar, .mikra | .bavli, .elazar, .midrash => .yes
  | .bavli, .huna, .midrash | .bavli, .elazar, .mishnah => .no
  | .bavli, .yochanan, .mishnah | .bavli, .last, .talmud => .yes
  | .bavli, .yochanan, .talmud => .no    -- bracketed in this edition
  | .rif, .huna, .mikra | .rif, .yochanan, .mishnah => .yes
  | .rif, .huna, .mishnah | .rif, .huna, .talmud | .rif, .yochanan, .talmud => .no
  | .rif, .elazar, .talmud | .rif, .last, .midrash => .yes
  | .rif, .elazar, .midrash => .no
  | _, _, _ => .unknown

def carried : Witness → Speaker → Matter → Answer
  | .bavli, .yochanan, .mikra | .bavli, .yochanan, .midrash => .yes
  | .bavli, .last, m | .rif, .last, m => if m.inSeif then .yes else .unknown
  | .rif, .elazar, .mikra | .rif, .elazar, .mishnah => .yes
  | w, s, m => stated w s m

theorem carriedExtends (w : Witness) (s : Speaker) (m : Matter)
    (known : stated w s m ≠ .unknown) : carried w s m = stated w s m := by
  revert known
  cases w <;> cases s <;> cases m <;> decide

/-- In both witnesses the last position covers the four genres of 47:2 and
    its gloss. The seif cannot tell the witnesses apart. -/
theorem lastCoversSeif (w : Witness) (m : Matter) (h : m.inSeif = true) :
    carried w .last m = .yes ∧ (body m = .yes ∨ gloss m = .yes) := by
  revert h
  cases w <;> cases m <;> decide

/-- The witnesses give Rabbi Elazar opposite explicit answers on Midrash.
    Rashi's "close to Mikra" is a gloss on the Bavli order, where Midrash
    enters first. Rabbeinu Yonah explains the Rif's order, where it enters last. -/
theorem witnessesConflict :
    stated .bavli .elazar .midrash = .yes ∧ stated .rif .elazar .midrash = .no ∧
    stated .bavli .elazar .mishnah = .no ∧ carried .rif .elazar .mishnah = .yes := by decide

/-! ## Three reasons, as Arukh HaShulchan 47:8 applies them -/

inductive Reason where
  | explainsLaw -- Src.ahsYonah, his reading of Src.yonah
  | sinai       -- Src.harav
  | named       -- Src.levush
  deriving DecidableEq, Repr

def reasons := [Reason.explainsLaw, .sinai, .named]

def applied (r : Reason) (m : Matter) : Answer :=
  if m.inSeif then .yes
  else match r with
    | .explainsLaw => .no    -- Src.ahsYonah
    | _ => .yes           -- Src.ahsOthers

/-- Arukh HaShulchan's own conclusion. -/
def ahs (m : Matter) : Answer := if m.inSeif then .yes else .unknown    -- Src.ahsOpen

def reasonsAgree (m : Matter) : Bool := reasons.all fun r => applied r m == applied .explainsLaw m

/-- Every reason yields the four genres, so the list in 47:2 with its gloss
    cannot show which reason is at work. -/
theorem seifCannotSeparate (r : Reason) (m : Matter) (h : m.inSeif = true) :
    applied r m = .yes := by simp [applied, h]

/-- He leaves the law open in the cases where the reasons part, and in no others. -/
theorem openWhereReasonsPart (m : Matter) : (ahs m = .unknown) ↔ reasonsAgree m = false := by
  cases m <;> decide

theorem aggadah :
    applied .explainsLaw .aggadah = .no ∧ applied .sinai .aggadah = .yes ∧
    applied .named .aggadah = .yes ∧ ahs .aggadah = .unknown := by decide

/-! ## A teaching first said today

Our extension of the test above. `law` asks whether the main point of the
teaching explains laws of the Torah, in Arukh HaShulchan's phrase. `sinai`
is the premise that its content was given to Moses. `Src.megillah` and
`Src.berakhot5a` could be brought for yes. Neither speaks of this blessing
or of a teaching said today. The answer no is a hypothesis for the test. We
read no source for it. `Src.harav` joins "all of it is Torah" to "given to
Moses at Sinai". Testing the second clause alone is our step. So is
treating a stated reason as a necessary condition, which follows Arukh
HaShulchan's own step with Rabbeinu Yonah. The reported Levush is left out
because the report does not say what makes a teaching "called Torah". -/

structure Teaching where
  law : Bool
  sinai : Option Bool

def extend : Reason → Teaching → Answer
  | .explainsLaw, t => if t.law then .yes else .no
  | .sinai, t => match t.sinai with
    | some true => .yes
    | some false => .no
    | none => .unknown
  | .named, _ => .unknown

/-- The extension reproduces his aggadah case at one corner. -/
theorem agreesWithAggadah :
    extend .explainsLaw ⟨false, some true⟩ = applied .explainsLaw .aggadah ∧
    extend .sinai ⟨false, some true⟩ = applied .sinai .aggadah := by decide

/-- Under Arukh HaShulchan's reading of Rabbeinu Yonah the premise about
    Sinai is never consulted. -/
theorem originNotConsulted (law : Bool) (s s' : Option Bool) :
    extend .explainsLaw ⟨law, s⟩ = extend .explainsLaw ⟨law, s'⟩ := rfl

/-- Under the Sinai reason a new legal teaching has no answer until the
    premise is supplied. -/
theorem premiseNeeded :
    extend .sinai ⟨true, none⟩ = .unknown ∧ extend .explainsLaw ⟨true, none⟩ = .yes ∧
    extend .sinai ⟨true, some true⟩ = .yes := by decide

/-- With the premise settled, the two reasons part only at the two mixed
    corners. Aggadah held to come from Sinai is one. A legal teaching held
    to be new is the other. -/
theorem partAtMixedCorners (law s : Bool) :
    extend .explainsLaw ⟨law, some s⟩ ≠ extend .sinai ⟨law, some s⟩ ↔ law ≠ s := by
  cases law <;> cases s <;> decide

/-! ## Authority to be heeded, from Shabbat 23a

The blessing over the Hanukkah lamp says God "commanded us", yet the sages
enacted the lamp. `Src.shabbat23a` asks where He commanded it. Rav Avya
answers from "do not turn aside" (`Src.deutCommand`) and Rav Nehemiah from
"ask your father" (Deuteronomy 32:7). `Src.rambamBlessings` reads the
blessing as a command to heed those who commanded the act. Both speak of
"commanded us" over commandments of the sages. Neither speaks of study or
of "His Torah". Carrying the answer to the Torah blessing is our inference.

On 2026-12-30 we searched Sefaria and the web for a text that joins these
verses to the Torah blessing and found none. The search was narrow and
could not see a paraphrase or a work outside those collections. We make no
claim to be first.

`heeded` is the premise that the speaker is among those the verse says to
heed. `Src.deutPlace` speaks of the court in "that place". Whom that includes
today is left open here. `commands` records whether the words instruct us to
act. It is kept apart from `Teaching.law`. A teacher can explain a law of the
Torah and command nothing, and the model also admits a command that explains
no law. Whether the lamp of Shabbat 23a is such a command is left open here.
`Scope` holds two readings of our own step. The passage and Rambam speak
only of what the sages command. -/

inductive Scope where
  | commands   -- what they instruct us to do, the case in Shabbat 23a
  | teachings  -- all that they teach
  deriving DecidableEq, Repr

structure Said where
  teaching : Teaching
  commands : Bool
  heeded : Option Bool

def delegated (scope : Scope) (said : Said) : Answer :=
  match said.heeded with
  | none => .unknown
  | some false => .no
  | some true => match scope with
    | .teachings => .yes
    | .commands => if said.commands then .yes else .no

/-- This route never consults the premise about Sinai. -/
theorem delegationIgnoresOrigin (scope : Scope) (law commands : Bool) (s s' heeded : Option Bool) :
    delegated scope ⟨⟨law, s⟩, commands, heeded⟩ = delegated scope ⟨⟨law, s'⟩, commands, heeded⟩ := rfl

/-- Kept to commands, it does not consult what the teaching explains either. -/
theorem commandsIgnoreLaw (t t' : Teaching) (commands : Bool) (heeded : Option Bool) :
    delegated .commands ⟨t, commands, heeded⟩ = delegated .commands ⟨t', commands, heeded⟩ := rfl

/-- A legal teaching held to be new, commanded by one who is to be heeded.
    The Sinai reason says no. This route says yes under either scope. -/
theorem delegationWithoutSinai (scope : Scope) :
    extend .sinai ⟨true, some false⟩ = .no ∧
    delegated scope ⟨⟨true, some false⟩, true, some true⟩ = .yes := by
  cases scope <;> decide

/-- The teacher explains a law and commands nothing. Kept to commands the
    route says no, where Arukh HaShulchan's reading of Rabbeinu Yonah says
    yes. Read over all that the sages teach it says yes. -/
theorem explanationWithoutCommand (s : Option Bool) :
    delegated .commands ⟨⟨true, s⟩, false, some true⟩ = .no ∧
    extend .explainsLaw ⟨true, s⟩ = .yes ∧
    delegated .teachings ⟨⟨true, s⟩, false, some true⟩ = .yes := ⟨rfl, rfl, rfl⟩

/-- Suppose every command explains a law of the Torah. The premise is ours
    and no source read here states it. Then, kept to commands, this route
    never requires a blessing that Arukh HaShulchan's reading of Rabbeinu
    Yonah omits. -/
theorem commandsWithinLaw (said : Said)
    (commandsExplainLaw : said.commands = true → said.teaching.law = true)
    (h : delegated .commands said = .yes) : extend .explainsLaw said.teaching = .yes := by
  obtain ⟨⟨law, s⟩, commands, heeded⟩ := said
  rcases heeded with _ | _ | _ <;> cases commands <;> simp_all [delegated, extend]

/-- The premise is needed. A command that explains no law gets yes from
    this route and no from his reading. -/
theorem commandBeyondLaw (s : Option Bool) :
    delegated .commands ⟨⟨false, s⟩, true, some true⟩ = .yes ∧
    extend .explainsLaw ⟨false, s⟩ = .no := ⟨rfl, rfl⟩

/-- A teaching held to be new that explains no law and commands nothing. Of
    the routes tested, only this one read over all that the sages teach says
    yes. Nothing we read chooses that scope. -/
theorem onlyWideScopeReaches :
    extend .explainsLaw ⟨false, some false⟩ = .no ∧ extend .sinai ⟨false, some false⟩ = .no ∧
    delegated .commands ⟨⟨false, some false⟩, false, some true⟩ = .no ∧
    delegated .teachings ⟨⟨false, some false⟩, false, some true⟩ = .yes := by decide

/-- The route gives no answer until one settles who is to be heeded. -/
theorem standingNeeded (scope : Scope) (t : Teaching) (commands : Bool) :
    delegated scope ⟨t, commands, none⟩ = .unknown := rfl

/-! ### A fourth reason, ours

Read over all that the sages teach, the route would make the sorting by
genre unnecessary. Authority is what was given, and no genre needs a reason
of its own. Berakhot 11b tests that reading. Every speaker before the last
exempts a genre of the seif, and the passage raises no doubt about the
sages' authority. So their dispute did not rest on authority alone. The
reading fits the last position and the ruling of 47:2. -/

/-- With the speaker heeded, the wide scope says yes whatever the teaching. -/
theorem wideScopeCoversAll (t : Teaching) (commands : Bool) :
    delegated .teachings ⟨t, commands, some true⟩ = .yes := rfl

/-- In both witnesses each earlier speaker states an exemption for a genre
    that the seif or its gloss requires. -/
theorem earlierSpeakersExempt (w : Witness) (s : Speaker) (h : s ≠ .last) :
    ∃ m, m.inSeif = true ∧ stated w s m = .no := by
  match w, s with
  | .bavli, .huna => exact ⟨.midrash, rfl, rfl⟩
  | .bavli, .elazar => exact ⟨.mishnah, rfl, rfl⟩
  | .bavli, .yochanan => exact ⟨.talmud, rfl, rfl⟩
  | .rif, .huna => exact ⟨.mishnah, rfl, rfl⟩
  | .rif, .elazar => exact ⟨.midrash, rfl, rfl⟩
  | .rif, .yochanan => exact ⟨.talmud, rfl, rfl⟩
  | _, .last => exact absurd rfl h

/-! ## Manner of study in 47:3–4

The same words of Torah, engaged in different ways. `unknown` means the
voice gives no ruling we could quote, including צריך עיון. Mishnah Berurah
47:6–7 explains the gloss and then records the Gra's dissent, so its own
answer on a bare ruling stays unknown. On writing, Shulchan Arukh HaRav and
Mishnah Berurah say not to rely on the body and to say some words aloud so
that the blessing is not in vain. That is a practice for doubt. It stays
unknown and is not counted as a ruling against the body. -/

inductive Manner where
  | writing       -- writing while studying, without reading aloud
  | thought
  | bareRuling    -- ruling a case without stating the reason
  deriving DecidableEq, Repr

inductive Voice where
  | body | gloss | harav | mishnahBerurah | ahs
  | gra             -- his own words on 47:4
  | graReported     -- as Mishnah Berurah 47:7 reports him
  deriving DecidableEq, Repr

def needsBlessing : Voice → Manner → Answer
  | .body, .writing => .yes               -- writingRow
  | .body, .thought => .no                -- thoughtRow
  | .gloss, .bareRuling => .no            -- rulingGloss
  | .harav, .thought | .harav, .bareRuling => .no    -- Src.haravManner
  | .mishnahBerurah, .thought => .no      -- Src.mbThought
  | .ahs, .writing => .yes                -- Src.ahsWriting
  | .ahs, _ => .no                        -- Src.ahsThought, Src.ahsRuling
  | .graReported, .thought | .graReported, .bareRuling => .yes    -- Src.mbGra
  | _, _ => .unknown

/-- The body gives opposite answers for the same words, so content alone
    does not settle the obligation. -/
theorem mannerMatters :
    needsBlessing .body .writing = .yes ∧ needsBlessing .body .thought = .no := by decide

/-- On writing only the body and Arukh HaShulchan rule. No voice read here
    rules that writing needs no blessing. See Src.haravWriting, Src.mbWriting. -/
theorem writingUnsettled :
    needsBlessing .ahs .writing = .yes ∧ needsBlessing .harav .writing = .unknown ∧
    needsBlessing .mishnahBerurah .writing = .unknown ∧
    ∀ v, needsBlessing v .writing ≠ .no := by
  refine ⟨by decide, by decide, by decide, ?_⟩
  intro v
  cases v <;> decide

/-- A spoken ruling without its reason is treated as thought. In the Gra's
    own words the matter needs study. The report in his name is a ruling.
    The two stay separate. -/
theorem bareRuling :
    needsBlessing .gloss .bareRuling = .no ∧ needsBlessing .ahs .bareRuling = .no ∧
    needsBlessing .gra .bareRuling = .unknown ∧
    needsBlessing .graReported .bareRuling = .yes := by decide

def sources := [Src.bavli, Src.rif, Src.rashi, Src.yonah, Src.harav, Src.levush,
  Src.ahsYonah, Src.ahsOthers, Src.ahsOpen, Src.mbMidrash, Src.megillah,
  Src.berakhot5a, Src.haravManner, Src.haravWriting, Src.mbWriting, Src.mbThought,
  Src.mbReason, Src.mbGra, Src.gra, Src.ahsWriting, Src.ahsThought, Src.ahsRuling,
  Src.shabbat23a, Src.rambamBlessings, Src.deutCommand, Src.deutPlace]

#guard sources.all fun s => !s.work.isEmpty && !s.place.isEmpty && !s.words.isEmpty
-- Each reported view. The person credited stays apart from the passage that reports it.
#guard sources.filterMap (fun s => match s.claim with
    | .reported credited => some (credited, s.work, s.place)
    | _ => none) ==
  [("Levush", "Arukh HaShulchan, Orach Chaim", "47:8"), ("Beur HaGra", "Mishnah Berurah", "47:7")]

end ShulchanAruch.Research.TorahBlessing
