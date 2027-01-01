# מפת דרכים ושאלות מחקר

[למאגר](README.md) · [קריאות אורח חיים](results/details/README.md) · [מלאי לפי סעיף](results/details/inventory.csv) · [מקורות ומהדורות](SOURCES.md)

## Five research phases · חמשת שלבי המחקר

The edition and its import remain independent of every hypothesis below. Keep the Hebrew witness, attribution, evidence type, assumptions and unresolved cases visible throughout. [Version 1.0](https://github.com/matanpaul/lean-shulchan-aruch/releases/tag/v1.0) freezes phase 1 at source tag `v1.0` and site tag `v1.0-pages`. The release includes an offline ZIP. The research leads below remain on record. Reopen evidence questions when a specific new witness or a materially different argument emerges.

The first two post-release milestones implement the cross-book comparisons and dependency graph in phase 2. Phases 3–5 remain proposals.

### 1. Machloket Engine · מנוע המחלוקות

[Open the playground](https://matanpaul.github.io/lean-shulchan-aruch/#en/machloket) or inspect [the models](site/machloket). Each of the 80 remaining questions has a bilingual proposition, facts, cited positions, scope limits and a downloadable Lean check. The engine finds a smallest change from every one of 328 settings. All 80 models now contain opposing answers under at least one set of assumptions. In [CM 334:4](site/machloket/README.md#the-teachers-pay-in-cm-3344), Riva and R. Yoel differ over the ordinary measure of pay. Two research tasks remain for this case. Locate a standalone print witness for Chatam Sofer’s Bava Metzia commentary and seek an explicit ruling from him on a teacher known to prefer rest.

The [20-case review](site/machloket/README.md#open-answers-revisited) revisited all 56 open answers. The [16-case review](site/machloket/README.md#further-review) revisited all 35 remaining answers and supported five more conditional inferences. The [third review](site/machloket/README.md#third-review) covered all 30 remaining answers and added four conditional inferences. The [fourth review](site/machloket/README.md#fourth-review) examined 26 answers across 14 cases, including a second pass testing contrary readings. Eight additional answers follow conditionally. The [fifth review](site/machloket/README.md#fifth-review) tested all 18 remaining answers in 12 cases. Thirteen more follow under explicit assumptions. The [sixth review](site/machloket/README.md#sixth-review) found conditional readings for four of the remaining five. We also checked Beit Ephraim EH I §14 in [two copies of the Lemberg 1818 printing](site/machloket/README.md#beit-ephraim-in-print).

**The last conditional answer.** The [seventh review](site/machloket/README.md#seventh-review) distinguishes suspicion based solely on visits to the new husband in Terumat HaDeshen §243 from an unexplained or independently supported report. All 56 gaps have conditional readings within the chosen assumptions. The [Lean comparison](site/machloket/Residence.lean.inc) preserves the earlier open result without the added premise. The [follow-up on independent evidence](site/machloket/README.md#independently-supported-suspicion) checks nine combinations and separates the distance rule from displacement during a lease. The [twelve evidence comparisons](site/machloket/README.md#evidence-before-a-finding-of-seclusion) isolate a specific complaint of pursuit, a reported eyewitness decision and its objection. Seek a direct ruling on former spouses where neither reports pursuit and the sole independent observation is ambiguous. Does it change the result when every route is public? Check Be’i Chayei CM I §20 in print against Sdei Chemed’s report.

**Check the four inferences against direct evidence.** Look for Maharshal on placement with beef, R. Peretz on a riveted handle, Beit Meir on concurrent households past childbearing and Tosafot on an unknown location. The [answer index](site/machloket/README.md#sixth-review) gives the exact setting and competing reading for each. Follow any concrete leads through the commentary, responsum and printed passage, then have a second reader test the strongest competing interpretation before publication. If both still fit, record what evidence would distinguish them. Keep historical results visible and rerun the model and browser checks.

### 2. Compare principles across books · עקרונות משותפים

[Across books](https://matanpaul.github.io/lean-shulchan-aruch/#en/cross) · [בין החלקים](https://matanpaul.github.io/lean-shulchan-aruch/#he/cross) · [Model inventory and checks](site/cross)

**Implemented.** Thirteen pairwise experiments cover all six pairings. They test personal standards such as מצטער and איסטניס, majority and prior status, declarations, conditions, and preventing loss. A [four-way experiment](https://matanpaul.github.io/lean-shulchan-aruch/#en/cross/words-and-intent/2) isolates the role of speech and אומדנא. Five comparisons agree throughout their stated scope. Nine have counterexamples. The playground exposes all 40 settings, smallest changes where possible, Hebrew passages, assumptions and standalone Lean checks.

**Discovery.** Searching 61,140 readings found 145 complete conditions shared between books and 747 pairs of readings. We reviewed the six pairs with opposing terms individually. One prompted [a test of who may irrigate a field](https://matanpaul.github.io/lean-shulchan-aruch/#en/cross/preventing-loss/1). The citation index separately records 189 references, of which 38 specify a seif.

#### Dependency graph · מפת התלויות

[Open the graph](https://matanpaul.github.io/lean-shulchan-aruch/#en/dependencies) · [למפת התלויות](https://matanpaul.github.io/lean-shulchan-aruch/#he/dependencies) · [Verification and limits](site/dependencies)

**Implemented.** Replace one principle and trace its effects at fixed facts. The 15 changes reach 21 combinations of principle and study. Lean checks all 59 corresponding settings. A change to one conclusion can leave the overall disagreement intact, as in [the sale without a declaration](https://matanpaul.github.io/lean-shulchan-aruch/#en/dependencies/proof-of-intent/words-and-intent/2/1). In [the quorum experiment](https://matanpaul.github.io/lean-shulchan-aruch/#en/dependencies/wedding-quorum), the reported custom changes which comparisons agree.

The Rule Lab index covers each of 30,138 conditional readings. It keeps the effects of changing a local input separate from claims about shared principles. We also reviewed the 38 cross-book references to specific seifim individually. The [citation graph](https://matanpaul.github.io/lean-shulchan-aruch/#en/dependencies/references) records 12 applications, 11 parallels, eight contrasts and seven uncertain connections. The [Tziduk HaDin study](https://matanpaul.github.io/lean-shulchan-aruch/#en/dependencies/tziduk-hadin) models how the practice reported in YD 401:6 reaches three OC cases.

**Next research steps.** Trace the history of the four source-based alternatives. Begin with the Rema’s reported customs on zimun and Tziduk HaDin. For the seven uncertain references, compare the local numbering with dated print witnesses and preserve both addresses if they differ. Identify a specific passage before promoting any of the other 151 siman-level references. Ask independent readers to challenge the assumptions and test a competing interpretation before extending the graph.

### 3. Map the history of each reading · תולדות השיטות

Extend the [18 Discoveries studies](https://matanpaul.github.io/lean-shulchan-aruch/#en/trace) with dated witnesses. Follow Tanakh, Mishnah, Gemara, Rishonim, Tur, Beit Yosef, Shulchan Aruch, Acharonim and responsa where the evidence permits. Mark direct citations, reported readings, historical hypotheses and modern analogies separately.

Pilot a question with two competing transmission paths. Let readers filter by period, inspect the scanned passage and identify the first attested change in a condition. Record missing links and uncertain dates explicitly.

### 4. Independent scholarly validation · ביקורת תורנית בלתי תלויה

Use the 46 explicitly discussed *Beyond the Example* cases as candidates. Have an independent reviewer select and seal a test set, group related cases to prevent leakage, and remove later answers and identifying hints from the material supplied for prediction. Existing models already informed by those answers cannot count as blind predictions.

Freeze predictions from earlier sources and allow abstention. Have scholars independently assess the predicted rule, attribution and scope before revealing the held-out discussion. Report agreement, disagreement, underdetermination, reviewer disagreements and exclusions with denominators. Preserve errors and corrections in a versioned record.

### 5. Compare with Lean Israel Law · השוואה לדין הישראלי

Begin with a custodian, a loss and a disputed standard of care. Supply identical facts to two independently sourced models. Record where the vocabulary, burden of proof, available remedy or triggering condition differs. Give each model its own source version and dates.

Extend the pilot to sales, tenancy, negligence and employment. Publish paired examples, a smallest change that separates the results where possible, and cases where the questions are too different to compare. A structural similarity alone cannot establish historical influence or legal equivalence.

---

## Earlier research plan · התכנית המקורית

The notes below preserve the starting questions for the original Orach Chayim review. See the [current scope](README.md) for subsequent work across all four books.

נקודת המוצא היא [הסריקה הראשונה](results/consistency/oc/README.md). [הבודק](rules/consistency/README.md) מזהה חפיפות, מבחין בין שיטות ומחפש קלטים שאינם מקבלים תשובה בתחומי הבדיקה. [מקרי המבחן](ShulchanAruch/Consistency/Cases.lean) כוללים את האילוץ על דילוג בספירת העומר ואת ההבחנה בין שיטות בדין המחט. לכל קריאה מעשית באורח חיים יש מיפוי ראשוני. בדיקת המיפוי מול המקור נמשכת.

**שאלת המחקר הראשונה היא מתי שתי תוצאות שונות מעידות על בעיה בקידוד.** כדי להשוות ביניהן צריך לזהות מי פועל, מה נעשה, מתי, לפי איזו שיטה ועל איזו שאלה עונה כל תוצאה. בכל שלב נפרסם לצד הממצאים גם את היקף הבדיקה ואת ההנחות שהשפיעו עליהם.

## 1. לבדוק את התראות העקביות באורח חיים

נתחיל במקרים שבהם אפשר לקרוא את הסעיף כולו ולצפות מראש כיצד שינוי בנתון אחד ישפיע על התוצאה. אלה גם מקרי מבחן לכל שינוי במודל.

| שאלת מחקר | ניסוי מוצע | מה נרצה לזהות |
|---|---|---|
| האם שתי העובדות יכולות להתקיים יחד? | [תפ״ט ח׳](results/details/From481.md#סימן-489) · להשוות דילוג ודאי, ספק דילוג, היעדר מידע והזנת ודאות וספק יחד לגבי אותו יום | הקלט האחרון דורש בירור. בנפרד יש לבדוק אם הקידוד של ״שכח לברך״ בתור דילוג על הספירה מוצדק. |
| האם מדובר באותה דעה? | [ש״א ח׳](results/details/From281.md#סימן-301) · לשנות את הנתון ״נקובה״ ולבדוק כל שיטה בנפרד | המילים ״ויש אומרים בהיפך״ מחליפות בין חיוב לפטור. שתי הדעות מופיעות בגוף הסעיף, ולכן סינון לפי הגהה בלבד יחמיץ את ההבחנה. |
| האם מדובר באותה חובה? | [תע״ה ג׳](results/details/From441.md#סימן-475) · להשוות בליעת מצה ומרור יחד עם כריכה בסיב ובלעדיה | אפשר לצאת ידי מצה ולא לצאת ידי מרור באותו מעשה. לכל חובה נדרשת תוצאה משלה. |
| האם הסייג משנה את התוצאה רק בתחום ששויך לו? | [נ״ה כ״ב](results/details/From041.md#סימן-55) · בימים הנוראים לשנות את מספר החסרים משניים עד חמישה ולבדוק מנהג קבוע, היעדר מנהג ומידע חסר | להבדיל בין ענף שאינו מוכרע בגלל מידע חסר לבין מספר שהקריאה אינה מכסה גם אחרי מסירת כל הנתונים. |

[הבירור הראשון](results/consistency/oc/review.md) מתעד את כל 141 הזוגות המקוריים. נשארו שתי שאלות על כוונות חופפות (264.2, 301.31), שאלה על תחולת חריג לברכה על נר בית הכנסת (298.11) ושאלה על בעל חיים המשתייך לשתי קבוצות (316.2). נבדוק אם המקור מצדיק קדימות של תנאי אחד על פני האחר. [הסבב השני](results/consistency/oc/expanded.md) מתעד את 1,348 הזוגות הנוספים. [שכבת הפירושים](results/consistency/oc/commentary.md) מבחינה בין דיון ישיר, צמצום התחולה, מחלוקת והפניה לסעיף אחר. [בבירור ההקשר](results/consistency/oc/context-review.md) שבעה מתוך 190 זוגות קיבלו תנאים מפורשים ועדיין חפפו. [בניסויי הפירושים](results/consistency/oc/experiments.md) הצלחנו להפריד 16 מתוך 43 זוגות בהנחות הניסוי. [ההשוואה בין מפרשים](results/consistency/oc/competition.md) מכסה את 27 הזוגות הנותרים. בשני סעיפים, שכ״ו ג ותק״ע א, נמצא פער גם אחרי החזרת תנאי הניסוי הראשון. [הבדיקה החוזרת](results/consistency/oc/refinements.md) מפרידה בתר״מ א בין המעשה לטעמי החיוב ומאתרת ספק מפורש בסילון ומחלוקת על לשון הנדר. נבדוק את מקרה האיבה מול דחייה בידי טובי העיר, את היקף המנהג ביחס לנסיעה למצווה ואת היחס בין השתתפות חלקית לפרישה מן הציבור. בצורת הקיפול ובזרימה יש להשלים את תיאור המעשה לפני הכרעה. לצד התראות נבדוק גם מדגם של זוגות שלא סומנו כדי לאמוד החמצות. שינוי בקידוד ילווה ב[מבחן שימנע את חזרת התקלה](ShulchanAruch/Orach/DetailCases.lean). שאלה שלא הוכרעה תישאר פתוחה.

[הסריקה לפי תוצאה וטעם](results/consistency/oc/dimensions.md) החילה את ההפרדה על כל אורח חיים. בחמשת הזוגות שנותרו פתוחים כדאי לבדוק תחילה אילו נתונים חסרים להכרעה. שאלה נפרדת היא האם שורת ספק שאין לצדה תשובה באותה שיטה מקבלת מענה בסעיף אחר, או רק בהגהה או בפירוש. נבדוק תחילה את דיני נטילת ידיים בד׳ יב–טו ובקנ״ט טו ואת קבלת התענית בתקס״ב ח. נשמור על הגבול בין הכרעה חדשה לבין זיהוי ספק קיים.

## 2. לחפש מקרים חסרים וכללים שקולים

### מתי יחידות המידה מסתירות הבדל בין שיטות?

ב[שמ״ה י׳](results/details/From321.md#סימן-345) מופיעים שני תנאי גובה במקום שרבים מכתפים עליו. בקידוד הנוכחי הם שקולים לכל גובה בטפחים שלמים. אפשר לבדוק את החשבון ב־Lean.

```lean
import ShulchanAruch.Orach.Detail

example (h : Nat) : (h = 9) ↔ (9 ≤ h ∧ h < 10) := by omega

-- ביחידות של חצי טפח, 19 מייצג תשעה טפחים וחצי
example : ∃ x : Nat, 18 ≤ x ∧ x < 20 ∧ x ≠ 18 := by
  exact ⟨19, by decide⟩
```

נבחן אילו הבדלים נוספים מתגלים כשמייצגים שברי יחידות. לכל המרה נבדוק שהתוצאות בקלטים השלמים נשמרות. השקילות שהוכחה כאן מוגבלת לתנאי הגובה.

### האם דוגמאות מספריות ממצות את הדין?

ב[נ״ה ט״ז](results/details/From041.md#סימן-55) נקבע את מבנה שתי החצרות כמתואר ונמנה את תשע הדרכים לחלק עשרה אנשים כך שבכל חצר יש לפחות אחד. הטקסט מדגים שלוש חלוקות. נשווה את הקידוד הצמוד לדוגמאות להשערה שמספיק רוב בחצר הגדולה. המקרה של שישה בגדולה וארבעה בקטנה יבחין בין השערת הרוב לבין השארת השאלה פתוחה. נציין בנפרד מה נאמר בדין, מה נלמד מהטעם ומה מצריך מקור נוסף.

### אילו הנחות עושות כלל מיותר או בלתי אפשרי?

ב[שס״ד ב׳](results/details/From361.md#סימן-364) נבדוק מה משתנה כשמוסיפים את ההנחה שדלתות הננעלות בלילה ראויות להינעל. לכל ענף נחפש קלט אפשרי שמפעיל אותו, ואז קלט שבו הסרת הענף משנה את התשובה לאותה שאלה באותה שיטה. נבדיל בין חוסר אפשרות להפעיל את הענף לבין חפיפה עם ענף אחר. היעדר דוגמה בחיפוש מוגבל יירשם בצירוף גבולות החיפוש.

## 3. לחקור מחלוקות, מנהגים והפניות

**האם המנהג המתועד מאמץ את הדעה הראשונה?** ב[תרצ״ה ג׳](results/details/From681.md#סימן-695) סעודת פורים התחילה ביום ונמשכה בלילה. המנהג מתואר במפורש כעוקב אחר הסברה הראשונה. ב[ל״א ב׳](results/details/From001.md#סימן-31) ההגהה מתעדת מנהג הנחת תפילין בחול המועד לצד סייג בעניין הברכה בקול רם. נבדוק בנפרד את עצם ההנחה, את הברכה ואת אופן אמירתה.

ב[מלאי אורח חיים בגרסה זו](https://github.com/matanpaul/lean-shulchan-aruch/blob/cf766ad4d7bf550ebf4c9cd26ffc05bcf251b979/results/details/inventory.csv) יש 814 סעיפים עם שורה מסוג `opinion`. מתוכם 284 כוללים גם `custom`, ו־132 כוללים גם `decision`. הקבוצות חופפות ב־46 סעיפים. נתחיל ב־46 האלה ונבדוק ידנית אם שלושת הסימונים מתייחסים לאותו מקרה. נחשב שיעורי הסכמה רק במקרים בני השוואה ונדווח גם כמה נפסלו ומדוע.

**האם שינוי יעד הפניה משנה מסקנה?** נתחיל ב[תקס״ה ב׳](results/README.md) ונשווה בין ההפניה לרל״ד בנוסח למברג לבין הקריאה החלופית רצ״ד ד׳–ה׳. נשחזר את [ניסוי השמטת עננו](ShulchanAruch/Orach/Cases.lean) פעם בלי להעביר דין דרך ההפניה החורגת מהטווח ופעם בהנחה שהקריאה החלופית נכונה. בהמשך נסמן אילו הפניות מעבירות תנאי או תוצאה ואילו נועדו לעיון. במעגל הפניות נבדוק אם יש בסיס עצמאי למסקנה בכל אחד מהסעיפים.

## 4. לנסות את הבדיקה בשלושת החלקים הנוספים

בכל חלק נתחיל ביחידה קטנה, ננסח את העובדות ואת התוצאות בלשון המתאימה לה ונשמור את הקישור למהדורה, לחלק, לסימן, לסעיף ולמילים המדויקות. בבדיקה בין סעיפים נזהה במפורש אילו עובדות משותפות להם. נמדוד את מספר הכללים הממופים, מספר הזוגות בני ההשוואה, זמן הריצה וצריכת הזיכרון כאשר מוסיפים סימנים.

| חלק ודוגמה ראשונה | שאלת מחקר | משתנים שיש לקודד |
|---|---|---|
| [יורה דעה צ״ח א׳–ג׳](ShulchanAruch/Books/YorehDeah/From061.lean#L692) | מה משתנה כשאי אפשר למדוד את התערובת מפני שנשפכה לעומת תערובת שעדיין לפנינו? | מין במינו, ידיעת הרוב, אפשרות מדידה ויחס הכמויות |
| [אבן העזר מ״ב א׳–ב׳](ShulchanAruch/Books/EvenHaEzer/From001.lean#L941) | מתי הסעיף עצמו מגדיר ספק גם כשפרטי האירוע ידועים? | זהות הצד, רצון, מספר העדים, הודאה או הכחשה והדעה המובאת |
| [חושן משפט ש״ו א׳](ShulchanAruch/Books/ChoshenMishpat/From301.lean#L102) | כיצד סדר הדרישה לתשלום ולאיסוף משפיע על סיווג האומן ועל האחריות בהמשך? | נוסח ההודעה, שלב העבודה, סוג השומר ומצב הראיות לפי [ניסוי האומנים](ShulchanAruch/Artisan.lean) |

## 5. להשוות לדין הישראלי

1. **היכן תוצאות המודלים נפרדות?** בניסוי האומנים נתחיל בשתי הוראות התשלום ונשנה הנחה אחת בכל הרצה. נפריד בין פשיעה, שאלת הצפיות ואפשרות מניעת הנזק. נספור בנפרד הסכמה, הבדל ומקרים שבהם חסרה תשובה באחד המודלים.
2. **איך מייצגים שאלה שנותרה ללא מענה?** נשווה את [מודל הפנייה לעקרונות המשפט העברי ומורשת ישראל](ShulchanAruch/Foundations.lean) למצבים שבהם אין התאמה בכלל המקודד. נבחין בין מקור שטרם נבדק, מקור שנבדק והשאלה נשארה פתוחה, ופער בכיסוי של המאגר.
3. **מתי יש עדות להשפעה היסטורית?** נבדוק כל דמיון לצד [המקורות והדיונים בכנסת](SOURCES.md#ההשוואה-למשפט-הישראלי). לכל טענת השפעה נצמיד תיעוד היסטורי ונפרט לאיזה רכיב בהסדר הוא נוגע. דמיון בתוצאות לבדו יכול לשמש נקודת מוצא למחקר.

כל המסקנות כאן מוגבלות לנוסחים ולהנחות שנבחרו. אין להסיק מהן פסק הלכה או הכרעה משפטית.
