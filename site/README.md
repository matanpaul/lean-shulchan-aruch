# Shulchan Aruch Lab

Start at [Home](http://127.0.0.1:8741/#en/home) or [בית](http://127.0.0.1:8741/#he/home). The courtyard demonstration reads the same Lean results as the guided experiment. Open `dist/index.html` after building, or serve `site/dist` on loopback. The Hebrew text, available English translations, search, diagrams, and model results work offline. Edition links open external sources on request.

## Using the playground

[Open the gallery](http://127.0.0.1:8741/#en/play) or [גלריית הניסויים](http://127.0.0.1:8741/#he/play). Each experiment in the export gets an illustrated link. Hover or focus a drawing to preview a different configuration without changing your inputs. Choose a volume to filter the gallery. The link includes that filter when copied or opened in the other language. Playground and All experiments return to the full gallery.

Brass diamonds mark interactive objects in an open engraving. Hover over a marked part or focus a linked control to preview the change beside the object. Click to apply. On a touchscreen, tap an object to preview, then tap it again or choose **Apply change**. A different object previews a different change. Tap elsewhere, scroll or press Escape to dismiss. The controls below the engraving and the draggable roof still respond immediately. In comparisons the hint also shows how the two readings would respond. Guided predictions keep the answer hidden.

### Guided cases

The sixteen illustrated cases use the inputs defined in `build.py`. Each engraving changes the same facts as the keyboard controls. Predict lets readers compare their answer with the result computed by Lean at build time. Study shows the result immediately. Source, English and Lean 4 open the selected evidence. Predictions are held in memory for this page and cleared on reload.

[Compare the two courtyard readings](https://matanpaul.github.io/lean-shulchan-aruch/#en/play/courts/5/readings) · [השוואת הקריאות בשתי החצרות](https://matanpaul.github.io/lean-shulchan-aruch/#he/play/courts/5/readings). אוהב בן ינאי ([@ohavben](https://github.com/matanpaul/lean-shulchan-aruch/issues/1)) proposed the comparison and supplied the first Lean checks. The [bounded Lean model](../ShulchanAruch/External/Courtyards.lean) checks all nine positive splits of ten in the given layout. Arukh HaShulchan 55:22 addresses six and four directly. Reading “individual” as a strict numerical limit in Mishnah Berurah 55:55 and Levushei Serad 55:17 is a hypothesis. Compare is opt-in and never changes the score or the three printed examples.

### Dependency graph · מפת התלויות

[English](http://127.0.0.1:8741/#en/dependencies) · [עברית](http://127.0.0.1:8741/#he/dependencies) · [Principles, inputs and citations](dependencies)

Choose a principle and switch between the original and alternative. The gold paths show changed answers. Choose a node to read its original passage. The fractions above the graph count settings affected by the alternative in each experiment. The checkboxes change the facts for both readings together. Copy the URL to share a setting. Every Across books experiment opens its graph with the same facts.

**Rule inputs** lists Boolean and numeric inputs used by the Rule Lab. Filter for multiple books, pick an input and compare the before and after links. **Reviewed citations** connects passages in the direction of the printed references. Select a node to follow the connected passages or use Explorer’s **Trace citations** link.

The build generates `Dependencies.lean` and checks it with the repository toolchain. For the optional end-to-end test run `node site/check-dependencies-browser.cjs` with Playwright and Chromium installed. Set `DEPENDENCIES_BASE` to a hosted URL ending in `#` to check a deployment.

### Across books · בין החלקים

[Compare the four books](http://127.0.0.1:8741/#en/cross) · [השוואה בין ארבעת החלקים](http://127.0.0.1:8741/#he/cross) · [Model inventory](cross)

Open **When must intent be spoken?** and change the facts. Each answer addresses the act in its column. **Find agreement** and **Try the counterexample** make a smallest change when one exists. Expand **Try every setting** to select any combination directly. Copy the URL to share the selected facts, or switch languages without losing them.

Select a book pair to narrow the experiments and both indexes. **Shared conditions** compares indexed Hebrew conditions and preserves the role and layer of each reading. Filter by **Opposing terms** to see the six individual reviews. **Cross-references** shows the cited phrase in context. A whole-siman reference opens at its first seif. The Explorer links back to the experiments that quote each passage.

The build verifies the quotations against the local edition and runs Lean. Run `node site/check-cross-browser.cjs` with Playwright and Chromium installed to exercise both languages offline. Set `CROSS_BASE` to a hosted site URL ending in `#` for a deployment check.

### Machloket Engine · מנוע המחלוקות

[English](http://127.0.0.1:8741/#en/machloket) · [עברית](http://127.0.0.1:8741/#he/machloket) · [Model format and verification](machloket/README.md)

Search by topic, seif or authority. Each checkbox states a fact. Clearing it means the stated alternative applies. The link preserves the selected facts across languages. Compare the positions, try the nearest difference, inspect all combinations and download the standalone Lean file. The source panel includes the reviewed commentaries, responsa and Arukh HaShulchan scans. Some sources discuss only the reason or a related case. Open answers stay open.

חפשו לפי נושא, סעיף או פוסק. סמנו אילו פרטים מתקיימים ובדקו מהו השינוי הקטן ביותר המבדיל בין הקריאות. הקישור שומר את הבחירה במעבר בין השפות. בכל מקרה אפשר לקרוא את המקורות, לבחון את כל הצירופים ולהוריד את קובץ ההוכחה. היעדר הכרעה אינו תשובה שלילית.

The [three-case follow-up](machloket/README.md#three-cases-revisited) adds sources, scanned witnesses and six positions to both the reveal and the engine. In [CM 334:4](https://matanpaul.github.io/lean-shulchan-aruch/#en/machloket/cm-334-4/0), switch between the usual preference and a proven preference for rest, then compare the seven groups of texts and scans. [Open answers revisited](https://matanpaul.github.io/lean-shulchan-aruch/#en/machloket/review) lists all 20 reviewed cases and loads a reviewed setting. [Further review](https://matanpaul.github.io/lean-shulchan-aruch/#en/machloket/deeper) lists the 16 cases in the next round. Five of those 35 answers followed conditionally. [Third review](https://matanpaul.github.io/lean-shulchan-aruch/#en/machloket/third) lists all 15 cases revisited after that, with totals for the active search and book. It gives four more conditional answers. [Fourth review](https://matanpaul.github.io/lean-shulchan-aruch/#en/machloket/fourth) revisits 26 answers in 14 cases. Each answer has a separate test of an alternative reading. Eight more answers follow under the stated assumptions. In the [fifth review](https://matanpaul.github.io/lean-shulchan-aruch/#en/machloket/fifth), 13 of 18 answers follow conditionally. The [sixth review](https://matanpaul.github.io/lean-shulchan-aruch/#en/machloket/sixth) covers the last five answers. Four follow conditionally. Earlier filters show the totals at that stage. Each setting shows the newest evidence first. The [seventh review](https://matanpaul.github.io/lean-shulchan-aruch/#en/machloket/seventh) opens [EH 119:7](https://matanpaul.github.io/lean-shulchan-aruch/#en/machloket/eh-119-7/3) with the last conditional inference. Expand “What prompted the suspicion?” to compare the limited inference with the earlier open question. The [Venice reading copy](src/terumat-hadeshen-venice.pdf) includes the printed question and reply. The current open filter has no matching rows under the model’s stated assumptions. [EH 17:26](https://matanpaul.github.io/lean-shulchan-aruch/#en/machloket/eh-17-26/3) links the [Lemberg facsimile](src/beit-ephraim-1818.pdf) to the passages it verifies.

Open [independent evidence in EH 119:7](https://matanpaul.github.io/lean-shulchan-aruch/#en/machloket/eh-119-7/3/residence/0) or [ביסוס נוסף לחשד](https://matanpaul.github.io/lean-shulchan-aruch/#he/machloket/eh-119-7/3/residence/0). Change the evidence and the location separately. The URL preserves both choices. Expand each source group to compare the printed text and the digital edition. The [six scanned pages](src/eh-119-witnesses.pdf) and the downloadable Lean file accompany the comparison. Its nine results concern the additional distance requirement alone and leave the 328 original settings intact. Run `python3 site/check_beyond_sources.py --residence-only --online --scans` to verify this study.

Choose [What evidence justifies separation?](https://matanpaul.github.io/lean-shulchan-aruch/#en/machloket/eh-119-7/3/threshold/pursuit) or [אילו ראיות מצדיקות הרחקה?](https://matanpaul.github.io/lean-shulchan-aruch/#he/machloket/eh-119-7/3/threshold/pursuit) for twelve examples. Try **Existing neighbors** and then **Known reputation**. The first answer stays the same while the burden changes. Each link preserves the example and language. Read the [five-page facsimile](src/eh-119-evidence.pdf) alongside the [source notes](machloket/README.md#evidence-before-a-finding-of-seclusion). Verify this layer with `python3 site/check_beyond_sources.py --threshold-only --online --scans`.

[עיון חוזר בתשובות פתוחות](https://matanpaul.github.io/lean-shulchan-aruch/#he/machloket/review) מציג את 20 המקרים שנבדקו. בחרו צירוף עובדות ועיינו בנימוק, במפרשים, בתשובות ובדפוסים. המסנן ״יש תשובות פתוחות״ מוביל ל־16 המקרים שבהם נותרו שאלות.

The gallery still counts the original 90 questions with differing views. The separate five requests for evidence remain open.

### Discoveries · תגליות

[From the Tanakh to the Shulchan Aruch](http://127.0.0.1:8741/#en/trace) · [מהתנ״ך לשולחן ערוך](http://127.0.0.1:8741/#he/trace)

The [timeline](http://127.0.0.1:8741/#en/trace/map/oc-671-2/2) connects 190 stops in 18 studies. Select a question or a commentator, step through the excerpts, and follow a shared source into another question. The flow graph opens on the overview and each study. Scroll sideways on phones, or choose **Show one path** for a compact timeline. A gold path represents the study’s reading order. Numbered points group studies by author or work. Coral arrows run from an earlier voice to a writer who names it in the displayed excerpt. They cover seven references in six passages, including Rashbam’s choice between two opinions. Purple diamonds group studies by a logical comparison that we proposed and checked with Lean. Both modes keep the current source in the URL, separately from the Lean scenario.

[ציר הזמן](http://127.0.0.1:8741/#he/trace/map/yd-110-3/1) מחבר 190 תחנות ב־18 עיונים. בחרו שאלה ועברו בין הדורות בעזרת החצים. במקור משותף אפשר לעבור לעיון אחר. תרשים הזרימה מוצג גם בכל עיון. בטלפון אפשר לגלול לצדדים או לבחור **למסלול יחיד**. הקווים מסמנים את סדר הקריאה שלנו. אזכור מפורש של פרשן מסומן בנפרד מן הקשרים הנושאיים שהצענו.

The [biblical paths](origins/) add 81 stops to the 109 in the [study files](traces/). The nine book counts include each study once per book. Select a verse to distinguish other uses of that passage from a shared chapter or book. A link can mark context, a foundation, a text used in a derivation or a discussion. For example, Abraham’s payment provides context for the field study, while Kiddushin 26a cites Jeremiah. The stops follow the argument, so a midrash may precede a Bavli excerpt without implying which was written first.

[Jethro · From the well to the courtroom](http://127.0.0.1:8741/jethro-en.html) opens a five-chapter interactive study linked from the flow graph. The [final experiment](http://127.0.0.1:8741/#en/jethro/lean) lets you include or remove any of the 16 cases. Compare the answers for all three models. The link preserves your choices when switching languages. The study uses the same excerpts and Lean tables as the graph.

[יתרו · מהבאר לבית הדין](http://127.0.0.1:8741/jethro-he.html) הוא עיון אינטראקטיבי בחמישה פרקים, מקושר מתרשים הזרימה. [בניסוי המסכם](http://127.0.0.1:8741/#he/jethro/lean) אפשר להוסיף ולהסיר כל אחד מ־16 המקרים ולהשוות את התשובות של שלושת המודלים. הקישור שומר את הבחירות גם במעבר בין השפות. העיון משתמש במקורות ובטבלאות של Lean שמוצגים בתרשים.

The [Jethro path in the graph](http://127.0.0.1:8741/#en/trace/cm-7-11) follows Moses at the well into Rambam’s definition of courage. The [town](http://127.0.0.1:8741/#en/trace/cm-7-11/1/5/town) tests scarcity and public consent. The [private case](http://127.0.0.1:8741/#en/trace/cm-7-11/1/7/test) compares three conditional models of withdrawal. The [proof](traces/cm-7-11.lean) shows exactly which two cases distinguish all three models. Applying the dissent with Shakh’s count is hypothetical. He leaves the practical ruling open. The [overlap proof](traces/principles/overlap.lean) connects Sema’s ordinary conduct and knowledge tests to the markets and quorum studies.

[דייני יתרו](http://127.0.0.1:8741/#he/trace/cm-7-11) מחבר את מעשה משה בבאר להגדרת אומץ הלב אצל הרמב״ם. [במינוי ציבורי](http://127.0.0.1:8741/#he/trace/cm-7-11/1/5/town) בודקים מחסור וקבלת הציבור. [במקרה הפרטי](http://127.0.0.1:8741/#he/trace/cm-7-11/1/7/test) משווים בין שלושה מודלים לחזרה מקבלת דיין. ההוכחה מראה אילו שני מקרים הכרחיים ומספיקים כדי להבחין בין שלושתם. החלת הדעה החולקת לפי מניין הפגמים של הש״ך היא השערה. הוא משאיר את הדין למעשה בצריך עיון.

For a worked example, open `dist/connections-en.html` or `dist/connections-he.html`. [Beit Yosef in Free lodging](http://127.0.0.1:8741/#en/trace/map/cm-363-7/4/shared) also appears in the Hanukkah, silent prayer and Jethro studies. The [reference](http://127.0.0.1:8741/#en/trace/map/cm-363-7/4/citation) names Rashba. The [model comparison](http://127.0.0.1:8741/#en/trace/map/cm-363-7/4/principle) connects Free lodging to Doorposts. The three panels answer different questions.

ב[דוגמה של בית יוסף](http://127.0.0.1:8741/#he/trace/map/cm-363-7/4/shared) המספר 4 מציין ארבעה עיונים שבהם מופיע החיבור, מגורים בחינם, נרות חנוכה, מי שאינם עונים ודייני יתרו. החץ מצביע על אזכור הרשב״א בבית יוסף. המעוינים הסגולים מקשרים את המודל של מגורים בחינם לזה של מזוזה. זו השוואה שלנו בין המודלים.

The [comparison files](traces/principles/) are proof fragments. The [builder](source_traces.py) prepends the actual models under separate namespaces, runs Lean and exports the standalone download and its example rows. The eight comparisons test the role of silence, evidence of distress, thresholds, the role of context, correction of a sale, information lost in a summary, overlapping qualifications and the limits of using a numerical cutoff. The OC 47:2 study stands outside them. A study may appear in several comparisons. The file [directions.lean](traces/principles/directions.lean) proves that the original examples witness every possible direction of disagreement for each model pair. It then counts the two reversible pairs. A model comparison makes no claim about authorship or historical dependence.

#### Community comparisons · השוואות מהקהילה

[Ohav Ben Yanai (@ohavben)](https://github.com/matanpaul/lean-shulchan-aruch/issues/1#issuecomment-7786982048) proposed three tests at OC 55:6 and supplied Lean examples. Open `dist/silent-en.html` or `dist/silent-he.html`. Among ten people otherwise counted, assume all who cannot respond are in the same situation. [Lean checks](traces/oc-55-6.lean) that the three tests are distinguishable by a pair of observations exactly when one involves sleep, one prayer, and both counts fall between two and four. [The joint proof](traces/principles/silence.lean) compares all nine splits with the two courtyards. The Taz’s objection to even one sleeper is discussed separately.

The [reverse search](scan_number_examples.py) follows the same contributor’s proposal. Run `python3 -B site/scan_number_examples.py` for a TSV of candidates with source URLs. The first run found 11 passages among the 61 with both a possible number and linked excerpts. The scan covers only selected excerpts for 80 of 4,171 OC passages. Alphabetical letters can look like numbers and a marker can refer to another question. Every hit needs review.

[@cohenaba770](https://github.com/matanpaul/lean-shulchan-aruch/issues/2) proposed two standards and the first Lean witnesses. The [research module](../ShulchanAruch/Research/Distress.lean) anchors both readings to the original clauses, preserving negative wording and distinguishing an eligible claim from a full exemption. Check it with `lake env lean ShulchanAruch/Research/Distress.lean`. A separate [joint proof](traces/principles/distress.lean) adds the sensitive group reading of Taz and Mishnah Berurah. It checks all 256 combinations of eight facts in two hypothetical cases. Each unknown input allows both completions. Each result remains unknown unless all matching completions agree. The two standards for the sukkah yield only three pairs. Each is compatible with either result for the mourner. Search treats אסטניס and איסטניס alike while preserving distinct conditions in the models.

A reader’s question on OC 47:2 asks why the Torah blessings cover Mishnah, Talmud and Midrash. Open `dist/blessing-en.html` or `dist/blessing-he.html`. The [study](traces/oc-47-2.lean) compares Arukh HaShulchan’s reading of Rabbeinu Yonah with the reason in Shulchan Arukh HaRav. Only aggadah recited aloud separates them. An addendum on the page tries the authority of Shabbat 23a as a further reason of ours and tests it against Berakhot 11b. The [research module](../ShulchanAruch/Research/TorahBlessing.lean) anchors the baseline to the generated rows of OC 47:2–4 and records 26 quoted sources. It also tries the answer of Shabbat 23a and Deuteronomy 17:11 as an inference of ours. Check it with `lake env lean ShulchanAruch/Research/TorahBlessing.lean`. Run `python3 tools/research_sources.py --check --online` to compare each quotation with its pinned Sefaria passage. One [ledger](../rules/research/torah-blessing.tsv) covers the module and [another](../rules/research/oc-47-2.tsv) covers the 13 quotations on this page that come from outside the Shulchan Aruch. Each row also pins the attribution and the kind of claim, so a change to either fails the offline check. The build joins the ledger to the page. Under each excerpt the page names the edition it was read in and that edition’s license. A heading that opens Wikisource is marked as an alternate reading link. Five of the 13 excerpts come from CC BY-NC editions.

בעקבות [אוהב בן ינאי](https://github.com/matanpaul/lean-shulchan-aruch/issues/1#issuecomment-7786982048) אפשר לשנות את מספר הישנים ואת מספר המתפללים ולבדוק אילו דוגמאות מבחינות בין שלוש הקריאות. בעקבות [@cohenaba770](https://github.com/matanpaul/lean-shulchan-aruch/issues/2) אפשר להשוות בין צער בסוכה לרגישות באבלות. שני התורמים הציעו שאלות ובדיקות ראשונות ב־Lean. הניסויים זמינים גם במעבדת הכללים כבחירה נפרדת. הנתונים והקריאות המקוריים נשמרו.

The broad period labels give historical orientation. They group selected works, with overlapping periods and no claim about the date of any reported teaching. See Sefaria’s [Bavli dating](https://www.sefaria.org/Taanit.29b?lang=bi&with=About), [survey of halakhic works](https://www.sefaria.org/texts/Halakhah), [Tur and Beit Yosef](https://www.sefaria.org/texts/Halakhah/Tur) and [Arukh HaShulchan](https://www.sefaria.org/Arukh_HaShulchan%2C_Orach_Chaim.625.1?lang=bi&with=About).

The local bundle also opens directly from `dist/discoveries-en.html` or `dist/discoveries-he.html`. With Playwright and Chromium available, run `node site/check-traces-browser.cjs` to test both local entry points, every scenario, language switching, proof downloads and navigation at four viewport sizes.

Ten illustrated questions have a second, independent experiment. The original question and the Explorer link back to it. Follow the cited excerpts in order, then choose a scenario or jump to a difference. Switching languages preserves the selected facts. The gallery compares the numerical examples at OC 55:16 and 197:2. Toggle the extra premise from Arukh HaShulchan to test whether the same cutoff can describe both. This is a test of a simplifying assumption. The two passages concern different questions.

בעשרה ניסויים אפשר לעבור מהשאלה המקורית ומהסעיף אל המקורות ואל ההשוואה ב־Lean. הבחירה נשמרת במעבר בין עברית לאנגלית. בגלריה אפשר להוסיף ולהסיר את דברי ערוך השולחן ולראות כיצד הם משנים את ההשוואה בין שתי החצרות לזימון. כל מסקנה תלויה בהנחות המוצגות לצד הבדיקה.

The [study files](traces/) pair bilingual notes with independent Lean 4 programs. Run `lean site/traces/eh-31-3.lean` from the repository root to reproduce the market case. The [exporter](source_traces.py) validates question IDs, checks the Hebrew of each codified excerpt against the local edition ignoring punctuation and space, runs every proof, and parses the paired Boolean results in scenario order. For the joint proof it places the courtyard and meal programs in separate namespaces and appends [thresholds.lean](traces/thresholds.lean). Download the complete runnable file from the gallery. These experiments have no effect on the baseline corpus, other commentary results or prediction scores.

The source links identify the texts consulted, including Hebrew Wikisource and the Wikisource Talmud Bavli and Mishneh Torah editions via Sefaria ([CC BY-SA](https://creativecommons.org/licenses/by-sa/4.0/)). The short Hebrew excerpts and their linked editions are distinct from our AI-assisted notes and proposed applications. The chain presents selected evidence and does not assert that each author drew directly on the preceding work.

### Beyond the Example · מעבר לדוגמה

[Illustrated gallery](http://127.0.0.1:8741/#en/beyond) · [גלריית האיורים](http://127.0.0.1:8741/#he/beyond) · [New questions](http://127.0.0.1:8741/#en/beyond/new) · [שאלות חדשות](http://127.0.0.1:8741/#he/beyond/new)

The collection follows [Ohav Ben Yanai’s courtyard question](https://github.com/matanpaul/lean-shulchan-aruch/issues/1). All 213 questions have individual illustrations and bilingual controls. The gallery opens with 24 previews per page. Hover or focus to preview the change. In a case, select the drawing or use the labeled controls. On a touch screen, tap the drawing to preview and again to apply. Switching languages keeps the selected variation. The 16 pairs in [beyond.lean](beyond.lean) use the existing evaluator at build time. In each pair the original input matches a conditional outcome. A condition of each matching rule fails on the second input and the model returns no matching conditional outcome after excluding classifications. The rope and pool illustrations show arithmetic only. The original survey treats the other 195 comparisons as thought experiments. The separate Machloket Engine tests specific interpretations for 80 of these. Each shows the original situation and a proposed variation, with a link to the highlighted source. Responses are unscored and temporary.

In Orach Chayim and Yoreh De’ah we screened 4,884 annotated reasons across 3,017 passages for numeric conditions, number words, general phrasing, risk language and repeated wording. The first sample of 114 included three outside those filters. Three parallel AI-assisted reviews checked another 1,227 flagged passages.

In round three we reviewed **all 871 passages with annotated reasons** in Even HaEzer, Choshen Mishpat and both appendices. Together those passages contain 1,081 reason clauses. We selected one reason per passage, recorded a bilingual classification and tested proposed changes against the Hebrew context. The [review table](beyond.tsv) now covers 2,212 passages. The totals are 80 numerical questions (N), 133 analogies (A), 265 explicit extensions (E), 277 parallels (P) and 1,457 cases set aside (R). Screening labels and [paraphrases](beyond-reasons.txt) are editorial and await human review.

| Collection | Reviewed | Questions | Explicit discussion | Inference | Related evidence only |
| --- | ---: | ---: | ---: | ---: | ---: |
| [Even HaEzer](http://127.0.0.1:8741/#en/beyond/illustrated/eh) | 232 | 18 | 8 | 10 | 0 |
| [Choshen Mishpat](http://127.0.0.1:8741/#en/beyond/illustrated/cm) | 628 | 52 | 19 | 33 | 0 |
| [Seder HaGet](http://127.0.0.1:8741/#en/beyond/all/get) | 8 | 0 | 0 | 0 | 0 |
| [Seder Halitzah](http://127.0.0.1:8741/#en/beyond/all/halitzah) | 3 | 0 | 0 | 0 | 0 |

Each new question has at least one commentary and one responsum. A cited responsum may address only part of the argument. For example, [CM 308:4](http://127.0.0.1:8741/#en/beyond/cm-308-4) tests 180 litrin in place of 200. Sema and Tashbetz discuss relative weight and volume. The specific change to 180 is our inference. Six new Lean comparisons cover EH 12:2 and CM 143:1, 227:10, 227:12, 232:1 and 308:4. A failed guard in the model leaves the proposed case open.

הסקירה החלה בעקבות [שאלת החצרות של אוהב בן ינאי](https://github.com/matanpaul/lean-shulchan-aruch/issues/1). בסבב השלישי בדקנו את כל 871 הסעיפים שבהם סומן טעם באבן העזר, בחושן משפט ובשני הנספחים. בחרנו 18 שאלות באבן העזר ו־52 בחושן משפט. בכל אחת נבדקו מפרשים ותשובות. בכל שלושת הסבבים נבחרו 213 שאלות מתוך 2,212 סעיפים. לכל שאלה איור אינטראקטיבי משלה. בחרו באיור או באחד משני המצבים כדי להשוות ביניהם. במסך מגע לחצו פעם אחת לתצוגה מקדימה ופעם נוספת להחלת השינוי. החלפת השפה שומרת על המצב שנבחר. ב־16 מקרים נבדקו שני מצבים ב־Lean. בדוגמאות החבל והמקוואות מוצג החישוב בלבד. ב־80 מן הניסויים המחשבתיים אפשר לבדוק פירושים גם במנוע המחלוקות. ב־195 הניסויים המחשבתיים אפשר לבחור עמדה ולבדוק את הטעם המודגש במקור. כשאין התאמה במודל השאלה נשארת פתוחה. הסיווגים ותמציות הטעמים הוכנו בסיוע בינה מלאכותית וממתינים לביקורת אנושית.

#### Further study · עיון נוסף

The first follow-up covered three questions in [Even HaEzer](https://matanpaul.github.io/lean-shulchan-aruch/#en/beyond/followup/eh) and 17 in [Choshen Mishpat](https://matanpaul.github.io/lean-shulchan-aruch/#en/beyond/followup/cm) that initially had only related evidence. Each has additional commentary and responsa. After predicting, expand the earlier reading to compare the two rounds. Meiri explicitly discusses the length of the fair in CM 143:1. The other 19 applications are inferences. Two became possible after a further review of the [printed sources](https://matanpaul.github.io/lean-shulchan-aruch/#en/beyond/prints/cm).

- [CM 97:2](https://matanpaul.github.io/lean-shulchan-aruch/#en/beyond/cm-97-2/1) considers an unavoidable encounter. Maharam Schiff distinguishes the lender’s intent from the pressure the borrower perceives. The sources leave open whether a lender must change hours if the borrower understands why the lender passes but still feels ashamed.
- [CM 321:1](https://matanpaul.github.io/lean-shulchan-aruch/#en/beyond/cm-321-1/1) considers a second canal. Kessef HaKodashim tentatively distinguishes losing most of the undertaking from losing half or less. Translating that into a measure of irrigated acreage or a separate test for each tract remains uncertain.

העיון הנוסף החל בעשרים השאלות שבתחילה נמצא להן רק דיון קרוב באבן העזר ובחושן משפט. אחרי בחירת השערה אפשר לפתוח את העיון הקודם ולהשוות בין המקורות. המאירי דן במפורש במשך היריד בחו״מ קמג א. ב־19 שאלות החלת הכלל היא הסקה שלנו. [השוואת הדפוסים](https://matanpaul.github.io/lean-shulchan-aruch/#he/beyond/prints/cm) מציגה את שני הבירורים האחרונים. בחו״מ צז ב נשאר ספק אם צריך לשנות את זמן ההליכה כשהלווה מבין שאין כאן תביעה אך עדיין מתבייש. בחו״מ שכא א לא ברור כיצד למדוד את הפגיעה בעסק כשחלק מהשדה עדיין מושקה.

The next review covered all 72 remaining related readings. Each question links to the printed se’if, quotes a short phrase and explains its role in the comparison. The earlier reading remains available after a prediction. The new citations include commentary and a responsum for each question. A responsum may supply a premise from a different case. No source was classified as directly deciding the new variation in this round.

| Printed sources | Questions revisited | Conditional inferences | Open after that review |
| --- | ---: | ---: | ---: |
| [Orach Chayim](https://matanpaul.github.io/lean-shulchan-aruch/#en/beyond/prints/oc) | 33 | 32 | [339:2](https://matanpaul.github.io/lean-shulchan-aruch/#en/beyond/oc-339-2/1) |
| [Yoreh De’ah](https://matanpaul.github.io/lean-shulchan-aruch/#en/beyond/prints/yd) | 39 | 35 | [190:28, 201:71, 286:6, 331:89](https://matanpaul.github.io/lean-shulchan-aruch/#en/beyond/open/yd) |

בעיון הבא נבדקו 33 שאלות ב[אורח חיים](https://matanpaul.github.io/lean-shulchan-aruch/#he/beyond/prints/oc) ו־39 ב[יורה דעה](https://matanpaul.github.io/lean-shulchan-aruch/#he/beyond/prints/yd). בכל שאלה נוספו פירוש ותשובה, קישור לסריקת הסעיף ומובאה קצרה מהדפוס. ב־67 שאלות הסקנו מסקנה מותנית. ב[חמש שאלות](https://matanpaul.github.io/lean-shulchan-aruch/#he/beyond/open) נדרש עדיין מקור קרוב יותר. העיון הקודם נשמר לצד הבירור החדש.

#### Arukh HaShulchan · ערוך השולחן

[All 213 questions](https://matanpaul.github.io/lean-shulchan-aruch/#en/beyond/ahs) · [כל השאלות](https://matanpaul.github.io/lean-shulchan-aruch/#he/beyond/ahs) · [Five questions revisited](https://matanpaul.github.io/lean-shulchan-aruch/#en/beyond/focus) · [עיון חוזר בחמש השאלות](https://matanpaul.github.io/lean-shulchan-aruch/#he/beyond/focus)

The table shows how closely **Arukh HaShulchan alone** addresses each proposed change. An explicit discussion can include a range that expressly covers the new number. Applying a broader principle to new facts is our inference. Each reveal also shows the earlier assessment and the strongest evidence across all sources.

| Book | Questions | Explicit discussion | Our inference | Related only |
| --- | ---: | ---: | ---: | ---: |
| Orach Chayim | 77 | 4 | 72 | 1 |
| Yoreh De’ah | 66 | 2 | 57 | 7 |
| Even HaEzer | 18 | 2 | 13 | 3 |
| Choshen Mishpat | 52 | 9 | 42 | 1 |
| Total | 213 | 17 | 184 | 12 |

The [individual readings](beyond-ahs.json) include 220 citations across 175 chapters. We checked the Hebrew passages visually in [eight scanned volumes](beyond-ahs-volumes.json). Links give the one-based PDF page and the physical column. The quoted text follows the named digital edition. Spelling, punctuation and abbreviations can differ in print. These scans document the printings consulted, without claiming first editions. For 21 questions the first citation comes from a different siman. Among the gaps in the copies checked are YD 123–182 and 203–239 and EH 66–118. A parallel passage cannot establish the wording of a missing chapter.

Before this review the combined counts were 42 explicit discussions, 166 inferences and five related discussions. OC 534:1, CM 232:1 and CM 381:1 now have explicit coverage in Arukh HaShulchan. The following five still have specific research requests.

| Question | What remains open |
| --- | --- |
| [OC 339:2](https://matanpaul.github.io/lean-shulchan-aruch/#en/beyond/oc-339-2) | Does a continuous slope that keeps water inside the basin count as a rim? |
| [YD 190:28](https://matanpaul.github.io/lean-shulchan-aruch/#en/beyond/yd-190-28) | Can finding two lice establish that they were crushed together and support attributing the remaining gris? |
| [YD 201:71](https://matanpaul.github.io/lean-shulchan-aruch/#en/beyond/yd-201-71) | Does the rule for fixed locations apply to the three pools? |
| [YD 286:6](https://matanpaul.github.io/lean-shulchan-aruch/#en/beyond/yd-286-6) | When do support posts already constitute an entrance for passage? |
| [YD 331:89](https://matanpaul.github.io/lean-shulchan-aruch/#en/beyond/yd-331-89) | Does a fixed ladder count as a separate domain? |

For the first four we offer conditional inferences. In YD 331 Arukh HaShulchan refers readers elsewhere. The [later discussion](beyond-ladder.json) is independent. R. Yechiel Itamar poses the movable ladder question in [Ohalei Zeraim 146, p. 28](https://drive.google.com/file/d/1NMpJifCCTfreMH5wu-aqt-4znfDjudMx/view). R. Moshe Yisrael Schmidt [replies in 148, p. 30](https://drive.google.com/file/d/1YHJJh53N25am8lzdkSr3ommUkkLjPuBM/view) tentatively and leaves the fixed ladder open. The [secondary quotation, source 9](https://www.yelonmoreh.co.il/lessonsFiles/2332_pdf.pdf#page=1) led us to Zeraim 101:15. We subsequently verified it in print.

הטבלה מתייחסת לערוך השולחן לבדו. בדקנו 220 מובאות ב־175 סימנים מול סריקות של שמונה כרכים. בכל שאלה מוצג מספר העמוד בקובץ והטור בדפוס. ב־21 שאלות המקור הראשון הוא מסימן אחר. בארבע מחמש השאלות שנותרו פתוחות בסבב הקודם הצענו הסקה מותנית. בשאלת הסולם ערוך השולחן מפנה לחיבור אחר. הדיון המפורש בסולם מיטלטל נמצא באהלי זרעים. המשיב כתב בלשון ספק והשאיר את שאלת הסולם הקבוע פתוחה. את דברי ערוך השולחן העתיד, זרעים קא טו, מצאנו תחילה בציטוט משני ובהמשך בדקנו בדפוס.

#### Five focused readings · בירור חמש השאלות

The [new readings](beyond-focus.json) add [26 digital citations](beyond-focus-sources.tsv) and five printed sources. Each question now has another commentary and responsum, sometimes about an analogous case. The original assessments remain visible. The new pairs of attributed views concern the interpretation of movement in the pool and the height of the walls relative to the tree.

* **OC 339:2**. In [Gam Ani Odech XI, `2, p. 8](https://beinenu.com/alonim/download/alon-68396.pdf#page=14), R. Netanel Edri discusses a slope and slight displacement on entry. [Din 89, p. 5](https://din.org.il/wp-content/uploads/newsletter/he_89.pdf#page=5) considers water escaping during swimming. Whether a slope itself constitutes the rim remains open.
* **YD 190:28**. Rashash and Shulchan Arukh HaRav distinguish a demonstrated contribution from an assumed one. [Arukh HaShulchan 190:35](https://upload.wikimedia.org/wikipedia/commons/0/0c/AHS-YD-B-HB14244.pdf#page=82) treats separately identifiable kinds of blood within a connected mark. Applying that distinction to two lice requires evidence of what each contributed.
* **YD 201:71**. The forgotten choice among known locations differs from uncertainty about a location itself. Compare Shoel uMeshiv [I 3:2:7](https://www.sefaria.org/Shoel_uMeshiv_Mahadura_I.3.2.7) and [II 4:160:6](https://www.sefaria.org/Shoel_uMeshiv_Mahadura_II.4.160.6) on whether immovable sites count as fixed. Neither decides the three-pool case.
* **YD 286:6**. [Rambam’s responsum 27](https://www.sefaria.org/Teshuvot_HaRambam.27.2) concerns doors to be hung in an existing entrance. Maaseh Rokeach addresses posts serving solely as supports. [Aspaklaria 25, p. 15](https://www.machonhalacha.org.il/journals/archive) discusses an opening designed into a structure. Does the intended entrance already exist?
* **YD 331:89**. The landing reached by a fixed ladder can follow the courtyard. A picker standing on a rung presents a different question. Compare [Ohalei Zeraim 154, p. 19](https://drive.google.com/file/d/1nYZpUnl7OygrOsNiFvzGVUz-RVwAGTpw/view) and [158, p. 14](https://drive.google.com/file/d/1YLIYUNAxuvNIqPfq90RvzNr1dkY7kvVT/view).

The [four scanned pages](src/heatid-zeraim-iii.pdf) come from R. Yechiel Michel Epstein, *Arukh HaShulchan HeAtid*, Zeraim III, Mossad Harav Kook, Jerusalem 5706. We recovered the 160-page HebrewBooks 38169 file from the digital bookshelf collection. The current HebrewBooks viewer could not serve the third part. [Part I](https://hebrewbooks.org/38168) and [part II](https://hebrewbooks.org/38170) cover earlier laws. The excerpt preserves the original title page and printed pages 14, 26 and 27 (source PDF pages 1, 15, 27, 28). We compared the rendered pages with the originals. See 96:15 for the landing, 101:15 for fruit grown inside, 101:17 for the tree and 101:19 for entering from the garden. The passage in 101:17 quotes Rambam.

[ארבעת העמודים הסרוקים](src/heatid-zeraim-iii.pdf) לקוחים מערוך השולחן העתיד, חלק שלישי על דיני זרעים, מוסד הרב קוק, ירושלים תש״ו, היברובוקס 38169. בקובץ שער הספר ועמודים יד, כו וכז. יש להשוות את דין המרפסת (צו, טו), את טעם החילוק בפירות שגדלו בחצר (קא, טו), את לשון הרמב״ם על העומד בראש התאנה (קא, יז) ואת דין הנכנס מן הגינה (קא, יט). לא מצאנו כאן הכרעה מפורשת בעומד על שלב בסולם קבוע. גם בארבע השאלות האחרות מוצגות מסקנות מותנות לצד המקורות והספק שנותר.

#### Predictions and source requests · השערות וחיפוש מקורות

[Help find sources](http://127.0.0.1:8741/#en/beyond/open) · [עזרה בחיפוש מקורות](http://127.0.0.1:8741/#he/beyond/open)

All 213 questions reveal commentary after a prediction, including “Unsure”. The choice stays in page memory across language changes and disappears on reset or reload. The review covers selected sources. Across all sources we found 46 explicit discussions and 167 applications of broader rules. Explicit discussions can be tentative. The five specific research requests remain open independently of these labels. In 90 cases we identify differing views, sometimes about the premise or an adjacent example. The 196 positions distinguish an author's own words from views they report. The summaries are bilingual. Brief quotations retain their original Hebrew and link to the work and location on Sefaria or the cited edition. The evidence is for study and does not determine a practical ruling.

בכל 213 השאלות אפשר לעיין במפרשים אחרי בחירת השערה, גם אם בוחרים ״לא בטוח״. הבחירה נשמרת בזיכרון הדף בעת החלפת שפה ונמחקת באיפוס או בטעינה מחדש. במקורות שנבדקו מצאנו 46 דיונים מפורשים ו־167 מקרים שבהם החלת כלל רחב היא הסקה שלנו. גם דיון מפורש יכול להסתיים בספק. חמש הבקשות הממוקדות למקור נשארו פתוחות. ב־90 מקרים מוצגות דעות שונות, לעיתים בנוגע להנחה או לדוגמה סמוכה. ב־196 העמדות המוצגות הבחַנו בין דעת המחבר לדעות שהוא מביא. התמציות מופיעות בשתי השפות, והמובאות הקצרות בעברית מקושרות למראה המקום בספריא או במהדורה המצוטטת. העיון נועד ללימוד ואין בו פסיקה למעשה.

Use one GitHub issue per question. Search by the shared title key (for example `BTE-YD-87-3`) before opening a draft. The courtyard links to the original issue. Only the reader submits a post. Include an exact location, a short quote and the fact that connects it to the proposed variation. A reviewer should check the source in context, identify direct or reported views, explain what changed in both languages and credit the contribution in the issue. Retain competing views and record any remaining gap. An issue can close after the reviewed update or a documented decision. Closing a thread alone never changes the classification.

רכזו את הדיון בכל שאלה בפנייה אחת ב־GitHub. לפני פתיחת טיוטה חפשו לפי המזהה המשותף בכותרת, למשל `BTE-YD-87-3`. שאלת החצרות מקושרת לדיון המקורי. הפרסום נעשה רק ביוזמת הקורא. צרפו מראה מקום מדויק, מובאה קצרה והסבר מה קושר אותה למקרה המוצע. בבדיקה יש לעיין בהקשר, להבחין בין דעת המחבר לדעה המובאת בשמו של אחר, להסביר את השינוי בשתי השפות ולתת קרדיט לתורמים בדיון. יש לשמור על דעות חולקות ולתעד את מה שנותר פתוח. אפשר לסגור פנייה לאחר עדכון שנבדק או החלטה מנומקת. סגירת הפנייה כשלעצמה אינה משנה את הסיווג.

The first two rounds use [the original evidence](beyond-commentary.json) and the [OC](beyond-views-oc.json) and [YD](beyond-views-yd.json) positions. The [third round](beyond-commentary-additions.json) has 180 citations to 176 distinct references, including 77 citations to responsa. The [EH](beyond-views-eh.json) and [CM](beyond-views-cm.json) files add 50 attributed positions in 25 cases. A position indexes the question’s sources starting at zero. The [ledger](beyond-sources.tsv) binds each new citation to a lookup, edition, license label and SHA-256 of the cleaned Hebrew text. The [follow-up readings](beyond-followup.json) add 58 citations, including 23 responsa, and 14 attributed positions. The [second ledger](beyond-followup-sources.tsv) indexes these separately. Each round numbers its own sources from zero. The build preserves the earlier citations and adjusts the new indices for display.

The [print review](beyond-print-review.json) has nine additional digital citations in a [separate ledger](beyond-print-sources.tsv) and nine links to scanned pages. These include the Wilhermsdorf 1670–71 and Jerusalem 5720 printings, two Lemberg volumes and the Vienna Chatam Sofer volume. The images establish what these editions print. No priority among editions is assumed. The Kessef HaKodashim heading at CM 97 and the Chatam Sofer title page explain the differences in digital labels.

For YD 300:4 the earlier Taz 300:10 transcription has מודה רבי חליא דילבש. Both Sefaria endpoints now read מודה רבי אליא דילבש. The name falls outside our excerpt. The checker preserves the original fingerprint and accepts this one documented difference only at that reference. It leaves the printed name undecided.

The [OC and YD review](beyond-oc-yd-review.json) adds [165 digital citations](beyond-oc-yd-sources.tsv), including 77 citations to responsa, and 18 attributed positions. Its 72 visual checks concern the underlying se’if. The new commentaries and responsa are verified against the digital texts. OC uses the Jerusalem 5721 volumes. YD volumes I and II show Jerusalem 5718. For [YD III](https://commons.wikimedia.org/wiki/File:שולחן_ערוך_יורה_דעה_חלק_שלישי.pdf) the Jerusalem identification comes from the file catalog. YD 216:7 onward uses the [Amsterdam 1746 volume](https://iiif.nli.org.il/IIIFv21/990011951030205171/manifest). Scan links use one-based PDF or library image numbers. The test compares the excerpt with its own se’if, ignoring punctuation and expanding the abbreviations recorded for YD 240:9, 251:12 and 280:2. These witnesses are separate from the pinned Lemberg transcriptions.

Run `python3 -B site/check_beyond_sources.py --online` from the repository root to replay 94 original, 43 follow-up, seven CM print-review, 133 OC and YD and 25 focused lookups plus 175 chapters of Arukh HaShulchan and check the source and viewpoint extracts. The check also verifies the file digest of the [Mishpetei HaTorah scan](https://baishavaad.org/wp-content/uploads/2021/10/MM-Loans-Bankruptcy-final-PART3.pdf#page=11). Check the transcription manually on PDF pages 11–12, printed pages 178–179, note 2. Add `--scans` to download and verify the additional print files (over 1.9 GB, including the Arukh HaShulchan volumes and ladder discussion). The local build checks the four-page excerpt. To check the complete archived volume, pass `--heatid-pdf /path/to/38169.pdf`. If Beinenu requires a browser download, pass `--pool-pdf /path/to/alon-68396.pdf` with `--scans`. SHA-256 identifies the exact file. Verify the Hebrew manually at the cited page, allowing for normalized punctuation and marked omissions. The normal local build checks addresses, fingerprints and ledger bindings offline. Keep [source requests](src/beyond-requests.js) aligned with the five focus questions.

#### Research findings · ממצאי המחקר

[Explore the findings](http://127.0.0.1:8741/#en/home/research) · [עיון בממצאים](http://127.0.0.1:8741/#he/home/research)

Each question belongs to one of three groups. A gold diamond marks a question with differing views. The [90 questions with differing views](http://127.0.0.1:8741/#en/beyond/research-disagreements) are included in those groups. The disagreement may concern the original example, its reasoning or the proposed variation. The [site builder](build.py) derives the totals and overlap from the same reviewed evidence used in the question lists.

כל שאלה שייכת לאחת משלוש הקבוצות. מעוין זהוב מסמן שאלה שבה נמצאו דעות חלוקות. [90 השאלות שבהן מצאנו דעות חלוקות](http://127.0.0.1:8741/#he/beyond/research-disagreements) כבר כלולות בשלוש הקבוצות. המחלוקת עשויה לעסוק בדוגמה המקורית, בטעם שלה או בשינוי המוצע. המספרים והחפיפה מחושבים מתוך הממצאים המשמשים גם ברשימות השאלות.

| Findings | ממצאים | Questions · שאלות | Differing views · דעות חלוקות |
| --- | --- | ---: | ---: |
| [Explicit discussion](http://127.0.0.1:8741/#en/beyond/research-explicit) | [דיון מפורש](http://127.0.0.1:8741/#he/beyond/research-explicit) | 46 | 20 |
| [Our inference](http://127.0.0.1:8741/#en/beyond/research-inferred) | [הסקה שלנו](http://127.0.0.1:8741/#he/beyond/research-inferred) | 167 | 70 |
| [Related evidence only](http://127.0.0.1:8741/#en/beyond/research-related) | [מקורות קרובים בלבד](http://127.0.0.1:8741/#he/beyond/research-related) | 0 | 0 |

#### Community activity · פעילות הקהילה

[Latest activity](http://127.0.0.1:8741/#en/home/community) · [פעילות אחרונה](http://127.0.0.1:8741/#he/home/community) · [GitHub labels](https://github.com/matanpaul/lean-shulchan-aruch/labels)

Keep the bracketed key at the beginning of the issue title, such as `[BTE-YD-87-3]`. The original [courtyard discussion](https://github.com/matanpaul/lean-shulchan-aruch/issues/1) maps to OC 55:16. Only questions with a linked GitHub discussion have a community status. Maintainers choose one label per issue and remove the previous label when moving a case. Status changes appear on the next refresh. To change an editorial conclusion, check the underlying source and update the bilingual evidence separately.

השאירו בתחילת כותרת הפנייה את המזהה בסוגריים מרובעים, לדוגמה `[BTE-YD-87-3]`. הדיון המקורי על החצרות מקושר לאורח חיים נ״ה ט״ז. רק שאלות שיש להן דיון מקושר ב־GitHub מקבלות תווית מצב בקהילה. מנהלי המאגר בוחרים תווית אחת ומסירים את הקודמת בעת שינוי המצב. השינוי יופיע ברענון הבא. שינוי במסקנה מחייב עיון במקור ועדכון נפרד של ההסבר בשתי השפות.

| GitHub label · תווית | English | עברית |
| --- | --- | --- |
| `bte: open` | [Open](http://127.0.0.1:8741/#en/beyond/community-open) for sources or corrections | [פתוח](http://127.0.0.1:8741/#he/beyond/community-open) להצעת מקור או תיקון |
| `bte: source proposed` | [Source proposed](http://127.0.0.1:8741/#en/beyond/community-proposed) and awaiting verification | [הוצע מקור](http://127.0.0.1:8741/#he/beyond/community-proposed) שממתין לאימות |
| `bte: disputed` | [Disputed](http://127.0.0.1:8741/#en/beyond/community-disputed) readings need review | [במחלוקת](http://127.0.0.1:8741/#he/beyond/community-disputed) ויש לברר את הדעות |
| `bte: reviewed` | [Reviewed](http://127.0.0.1:8741/#en/beyond/community-reviewed) with the finding incorporated and credited | [נבדק](http://127.0.0.1:8741/#he/beyond/community-reviewed), הממצא שולב וניתן קרדיט |

The homepage lists five recently updated threads and up to three links per thread from the latest 100 repository comments. Counts cover distinct questions. If several threads match, the original courtyard issue takes priority, then the latest labeled thread, then the latest remaining thread. Conflicting labels on one issue count as disputed. A linked discussion without a status label defaults to Open. Closing a thread does not mark it reviewed.

דף הבית מציג את חמשת הדיונים שעודכנו לאחרונה ועד שלושה קישורים לתגובות בכל דיון מתוך מאה התגובות האחרונות במאגר. כל שאלה נספרת פעם אחת. כשיש כמה פניות לאותה שאלה, ניתנת קדימות לדיון המקורי בחצרות, אחריו לדיון האחרון עם תווית מצב ולבסוף לדיון האחרון ללא תווית. תוויות סותרות באותה פנייה מסומנות כמחלוקת. דיון מקושר ללא תווית מצב מסווג כפתוח. סגירת פנייה אינה מעידה על השלמת הבדיקה.

[The browser](src/community.js) checks public GitHub issues while Home or Beyond the Example is visible, about every four minutes or on manual refresh. It reads up to ten pages of 100 issues and pull requests, ignoring pull requests. On error or incomplete pagination it shows the last complete issue snapshot or the dated [bundled copy](src/community-snapshot.js). Reply links are optional if the comments service is unavailable. Requests omit credentials and referrers. Cached metadata excludes issue bodies, titles, comment text and reader predictions.

הדפדפן קורא את הפניות הפומביות ב־GitHub כל עוד דף הבית או ״מעבר לדוגמה״ מוצג, בערך אחת לארבע דקות או ברענון ידני. הוא בודק עד עשרה עמודים של מאה רשומות ומסנן בקשות מיזוג. אם הקריאה נכשלת או חלקית, מוצג העותק המלא האחרון או העותק המתוארך המצורף לאתר. אם שירות התגובות אינו זמין, קישורי התגובות עשויים להיעדר. הבקשות נשלחות ללא פרטי התחברות או כתובת הדף המפנה. כותרות, תוכן הפניות והתגובות והשערות הקוראים אינם נשמרים במטמון.

### Commentators · מפרשים

[Commentators](http://127.0.0.1:8741/#en/study) and [מפרשים](http://127.0.0.1:8741/#he/study) open 98 illustrated cases in 76 passages. Search by citation, case or commentator and filter by volume. Select a name for the bilingual study summary and citations to Sefaria, Wikisource or the relevant edition. The case, selected perspective and language travel in the link. In Explorer, select an annotated phrase in either language to see the related reading. On narrow screens the commentary opens in a sheet. The original Lean readings remain available.

* [A lamp for two](http://127.0.0.1:8741/#en/study/lamp) distinguishes a [documented disagreement](../results/consistency/oc/competition.md#oc-276-1-1-4) from the wider set of inputs where the encodings diverge.
* [A seat in the sukkah](http://127.0.0.1:8741/#en/study/sukkah) explores the [combined clauses](../results/consistency/oc/refinements.md) and separates action, degree of obligation and grounds.
* [Awake all night](http://127.0.0.1:8741/#en/study/wash) keeps the [open question](../results/consistency/oc/external/README.md#oc-4-13) distinct from the Rema’s guidance, additional circumstances and reported views.

The Orach Chayim collection has 43 illustrated comparisons, the combined sukkah analysis, four additional passages with notes and 17 external studies. It includes 97 attributed notes, 11 related disputes, 59 competing readings, 39 follow-up branches, 76 external readings and 40 parallel passages. A linked source without a reviewed note or interpretation does not establish a position. The 29 Yoreh De’ah cases include 72 initial readings and 60 follow-up readings, with 15 responsa. Use the case selector to change the question at a shared address.

The exporters in `oc_studies.py`, `external_studies.py`, `yd_studies.py` and `pair_reviews.py` consume the repository’s commentary research. The browser runs the bounded tests locally. Where a study uses representative sizes, the Rule Lab retains the underlying numeric controls. All 76 study passages now include English text. Study summaries in both languages are editorial. The original text, gloss and translation credits remain in Explorer. Run `node site/check-studies.cjs` to verify the cases against the repository’s JSONL research records and source tables.

The three Even HaEzer diagrams address the timing of an objection in [50:1](http://127.0.0.1:8741/#en/study/eh-50-1-1-4), a trustee’s role in [118:19](http://127.0.0.1:8741/#en/study/eh-118-19-14-15) and evidence of incomplete signs in [164:6](http://127.0.0.1:8741/#en/study/eh-164-6-1-6). [Choshen Mishpat 410:16](http://127.0.0.1:8741/#en/study/cm-410-16-1-5) varies the side from which the animal fell. These are editorial scope tests. Each one links to its complete review.

### Compare readings

[Even HaEzer](http://127.0.0.1:8741/#en/compare/eh) has 163 pairs and [Choshen Mishpat](http://127.0.0.1:8741/#en/compare/cm) has 364. The lists include four guarded alerts and 523 context comparisons. Search by author, address, model label or Hebrew wording. Open a pair to read the editorial notes and links to the cited editions. The three open questions include a separate list of [printed witnesses](../results/consistency/eh/print-audit.md). Row links select the source words in Explorer. Where the passage contains conditional rules, Rule Lab accepts the shared inputs. It evaluates only those conditional rules. Unconditional clauses still need interpretation.

The build checks row identities and source links against the pair ledgers. It loads the full reviews on demand. The English summaries, Hebrew study notes and print observations are separate from the source text and original consistency results.

[Compare readings](http://127.0.0.1:8741/#en/compare) and [השוואת קריאות](http://127.0.0.1:8741/#he/compare) cover all 43 pairs from [the commentary experiments](../results/consistency/oc/experiments.md) across 36 Orach Chayim passages. Open the [torn corner](http://127.0.0.1:8741/#en/compare/15-5-2-4) and switch between the original model and the proposed reading. Each comparison has its own interactive illustration. Select an object to change the corresponding fact, or use Tab and Enter or Space. Focusing an object shows the fact and its current value. The two text rows report which readings match. Switching models preserves the facts. Open either reading to inspect its Hebrew excerpt, conditions and proposed additions. An empty original condition in this comparison uses the context assumed by the repository’s consistency scan.

The across-input result is independent of the current example. Under the proposed restrictions, 16 pairs have no common input and 27 still do. These findings describe the encoding. A proposed interpretation or a restricted case does not establish a ruling. The English questions, model labels, study paraphrases and notes in `compare_titles.txt` and `compare_glosses.py` are editorial. The commentary links and Hebrew explanations come from the project’s experiment records.

### Rule lab

[Rule lab](http://127.0.0.1:8741/#en/lab) and [מעבדת הכללים](http://127.0.0.1:8741/#he/lab) generate controls from 30,138 conditional readings in 10,515 passages. Search by citation or phrase, choose a reading in Explorer, or bring the shared inputs from a guided case or comparison. The lab evaluates the original conditions only. The catalog includes 3,681 Orach Chayim passages, 3,535 Yoreh De’ah, 1,094 Even HaEzer, 63 Seder HaGet, 20 Seder Halitzah and 2,122 Choshen Mishpat. A passage may appear in multiple collections.

The browser evaluates exported conditions locally using `rule-engine.js`. Missing facts remain unknown. Natural numbers, Boolean alternatives, conjunctions and negated groups retain their Lean semantics. The lab excludes notes and rows without explicit conditions. It warns about incompatible inputs from the registered profiles. Load example replaces the facts with one set that triggers the chosen reading. The Lean panel supplies the corresponding query. English model tags come from the anchored consistency tables. Untranslated conditions retain their Hebrew text.

## Build

From the repository root, with the Lean toolchain, Python 3, curl, and the detailed files for all four books and both appendices present, run

```sh
lake build ShulchanAruch.Consistency.Registry ShulchanAruch.Consistency.Experiments ShulchanAruch.External.Courtyards
python3 site/fetch_english.py --fetch
python3 site/build.py
node site/check.cjs
node site/check-preview.cjs
node site/check-beyond.cjs
node site/check-machloket.cjs
node site/check-cross.cjs
node site/check-dependencies.cjs
node site/check-traces.cjs
node site/check-community.cjs
node site/check-studies.cjs
node site/check-rules.cjs --lean
python3 -B site/check_comparisons.py
python3 -m http.server 8741 --bind 127.0.0.1 --directory site/dist
```

[Open the explorer](http://127.0.0.1:8741/#en/read/oc/55/16/5) or [compare the three playground studies](http://127.0.0.1:8741/concepts.html#en/folio/9). All three use the nine courtyard distributions at OC 55:16. Switching design or language preserves the distribution.

Run `python3 site/fetch_english.py` without flags to reconstruct the bilingual data from the ignored local cache. Both `dist-private/` and `dist/` are ignored by Git. Only serve `dist/`. The download step checks SHA-256 pins, edition names, actual language and licenses. If an export changes, review the new source, license, coverage, and address exceptions before updating a pin. Node is only used for tests.

## Texts and credits

- Hebrew comes from the public-domain Lemberg editions of Rabbi Yosef Karo’s Shulchan Aruch, including the glosses of Rabbi Moshe Isserles, via [Sefaria](https://www.sefaria.org/texts/Halakhah/Shulchan%20Arukh). See [SOURCES.md](../SOURCES.md). The explorer preserves empty YD 169 in the numbering and offers both appendices separately.
- Most English text comes from individual [Sefaria exports](https://github.com/Sefaria/Sefaria-Export) selected in [fetch_english.py](fetch_english.py). The edition, translator or contributor credit, source and license are recorded per version. The reader links to each translated passage and its license. **Editions & credits** lists all editions used and shows coverage by volume. Third-party texts retain their respective licenses. See [Sefaria’s data use guidance](https://developers.sefaria.org/docs/usage-of-our-name-and-logo).
- The default selection includes public domain, CC0, CC BY and CC BY-SA versions. It omits unknown licenses and noncommercial editions. The optional `--include-nc` flag on the importer adds a CC BY-NC edition by Rabbi Ari Enkin for noncommercial use. The flag must be supplied with `--fetch` when initially obtaining that edition.
- We normalize whitespace, remove HTML, images and marked footnotes, and join reviewed split segments at OC 449:1 and YD 185:4. The importer skips known mismatches and flags known partial translations. A match is by seif, without any claim of word-level alignment or complete translation. The default snapshot covers 7,800 of 13,552 addresses, including 27 known partials. Missing passages link to Sefaria and, when available, the next translated passage in the volume.
- The [twelve supplemental translations](study-translations.json) are paired with the original Hebrew by [the site builder](study_translations.py). OC 204:12 comes from the [Sefaria Community Translation](https://www.sefaria.org/Shulchan_Arukh%2C_Orach_Chayim.204.12?lang=bi&ven=Sefaria%20Community%20Translation), CC0. The other eleven are AI-assisted project drafts based directly on the pinned Lemberg Hebrew and await human review. The drafts cover OC 161:2, 240:5, 303:18, 570:1 and YD 37:3, 153:3, 218:1, 227:1, 267:80, plus CM 94:2 and 410:16. The partial Asher Meza text at YD 267:80 was excluded. Original citation abbreviations are retained where their expansion is uncertain. The English links follow the project's clause divisions. Translation choices and segment boundaries remain editorial.
- Lean readings and highlights refer to the Hebrew edition. The experimental controls, English summaries and model labels belong to the project. The translations do not verify the project’s interpretations. These results are for study only.
- The bundled DM Sans and Rubik font files retain their SIL Open Font License notices in `src/fonts/`.

## How results work

The exporter verifies Hebrew source hashes, parses detailed readings, compares them with the generated Lean source at the inventory line and runs every guided configuration through Lean. The separate Lean checks verify all 30,138 generated example presets and every one of the 2,472 Boolean combinations across the 43 pairs. It checks that matched rows reproduce the displayed query outcomes. The courtyard query excludes the geometry classifications from the question of joining. After changing rules, regenerate the Lean files and inventories and rebuild Lean before exporting the site.

The search indexes load on first search. A book loads when opened. Search accepts English and Hebrew text, citations such as `OC 55:16` or `או״ח נ״ה ט״ז`, and guided case names. The URL fragment stores language, case and input selection or passage and reading. Localhost links work on the same machine while the server runs.
