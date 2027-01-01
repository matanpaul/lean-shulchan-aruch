# שולחן ערוך ב־Lean 4

[Open the Lab](https://matanpaul.github.io/lean-shulchan-aruch/#en/home) · [למעבדה בעברית](https://matanpaul.github.io/lean-shulchan-aruch/#he/home) · [Data sources and license](#data-sources-and-license) · [מקורות ורישיון](#מקורות-ורישיון)

[Build the four-book playground](site/README.md) to explore the Hebrew text, 10,515 interactive Rule Lab passages and the linked [Even HaEzer](results/consistency/eh/refinements.md) and [Choshen Mishpat](results/consistency/cm/competition.md) reviews locally.

[Beyond the Example](site/README.md#beyond-the-example--מעבר-לדוגמה) invites predictions on 213 illustrated questions before revealing the sources. The [Arukh HaShulchan review](https://matanpaul.github.io/lean-shulchan-aruch/#en/beyond/ahs) covers every question, with Hebrew excerpts and links to the scanned pages. We found 17 explicit discussions in this work, drew 184 inferences and identified 12 related discussions. [Five questions revisited](https://matanpaul.github.io/lean-shulchan-aruch/#en/beyond/focus) shows four conditional applications and a separate, tentative discussion of the ladder in *Ohalei Zeraim*. The next review adds 26 digital citations, five printed sources and a [facsimile of *Arukh HaShulchan HeAtid*, Zeraim III](site/src/heatid-zeraim-iii.pdf). All five retain narrower requests for evidence.

[ערוך השולחן](https://matanpaul.github.io/lean-shulchan-aruch/#he/beyond/ahs) נבדק בנפרד בכל 213 השאלות. לכל שאלה מצורפים מובאה וקישור לסריקה. מצאנו 17 דיונים מפורשים, 184 מקרים שבהם היישום הוא הסקה שלנו ו־12 דיונים קרובים בלבד. ב[חמש השאלות שחזרנו לעיין בהן](https://matanpaul.github.io/lean-shulchan-aruch/#he/beyond/focus) מוצגים מקורות נוספים, [סריקות ערוך השולחן העתיד, זרעים ג](site/src/heatid-zeraim-iii.pdf) והספקות שנותרו.

## Dependency graph · מפת התלויות

[Change a principle](https://matanpaul.github.io/lean-shulchan-aruch/#en/dependencies) · [מפת התלויות בעברית](https://matanpaul.github.io/lean-shulchan-aruch/#he/dependencies) · [Models and verification](site/dependencies)

[Who counts for zimun?](https://matanpaul.github.io/lean-shulchan-aruch/#en/dependencies/wedding-quorum/wedding-quorum/1/0) Start with nine eligible adults and a boy who understands whom they bless. Switch from the main text of OC 199:10 to the custom Rema reports. The group loses its zimun of ten. The answer for the full wedding blessings in EH 62:4 stays the same. Now add another eligible adult and try the switch again.

The graph keeps the facts fixed while you replace one principle. It covers the 14 cross-book experiments and a [study of three references to YD 401:6](https://matanpaul.github.io/lean-shulchan-aruch/#en/dependencies/tziduk-hadin). Four alternatives draw on sources and eleven are explicit hypotheses. Lean checks 59 combinations of change, study and facts. In 24 combinations at least one answer changes. In 22 the comparison also switches between agreement and disagreement.

* [Rule inputs](https://matanpaul.github.io/lean-shulchan-aruch/#en/dependencies/inputs) traces 51,855 connections from individual inputs to 30,138 conditional readings in 10,515 passages. Change one fact in each reading’s own example, then open the before and after states in Rule Lab.
* [Reviewed citations](https://matanpaul.github.io/lean-shulchan-aruch/#en/dependencies/references) follows all 38 detected cross-book references that name a seif. Seven links remain uncertain. Citation arrows show where the text points. Only a declared model can carry a change to another conclusion.

[מי מצטרף לזימון?](https://matanpaul.github.io/lean-shulchan-aruch/#he/dependencies/wedding-quorum/wedding-quorum/1/0) השוו בין גוף הסעיף למנהג שמביא הרמ״א. מה משתנה בזימון בעשרה ומה נשאר בעינו בברכת חתנים? במפת התלויות אפשר לשנות עיקרון אחד בלי לשנות את העובדות. ארבע חלופות מבוססות על מקורות ואחת עשרה הן השערות לצורך הבדיקה. אפשר גם [לשנות נתון](https://matanpaul.github.io/lean-shulchan-aruch/#he/dependencies/inputs) או [לעקוב אחר ההפניות](https://matanpaul.github.io/lean-shulchan-aruch/#he/dependencies/references).

## Across books · בין החלקים

[Open the experiments](https://matanpaul.github.io/lean-shulchan-aruch/#en/cross) · [לניסויים בעברית](https://matanpaul.github.io/lean-shulchan-aruch/#he/cross) · [Sources and Lean checks](site/cross) · [Roadmap](ROADMAP.md)

[When must intent be spoken?](https://matanpaul.github.io/lean-shulchan-aruch/#en/cross/words-and-intent/0) Start with an intention kept private. In the selected readings, it can establish tomorrow’s fast during Mincha. Now switch on compelling evidence of the seller’s purpose. Only the land sale changes. Compare the fast, the vow, the betrothal and the sale side by side, then follow each answer back to its Hebrew source.

**14 experiments cover all six book pairings and one four-way comparison.** Across 40 combinations of facts, five analogies hold throughout their stated scope and nine have counterexamples. Lean checks the consequences of the proposed readings and the smallest changes between agreement and disagreement. The interpretations still require scholarly judgment.

Explore [747 pairs with a shared condition](https://matanpaul.github.io/lean-shulchan-aruch/#en/cross/matches) or [189 detected cross-references](https://matanpaul.github.io/lean-shulchan-aruch/#en/cross/refs). The six pairs with opposing terms have individual reviews. A shared phrase alone cannot establish that the acts, people and circumstances coincide.

[מתי צריך לבטא את הכוונה?](https://matanpaul.github.io/lean-shulchan-aruch/#he/cross/words-and-intent/0) השוו קבלת תענית, נדר, קידושין ומכר. סמנו שיש אומדנא דמוכח לכוונת המוכר ובדקו איזו תשובה משתנה. ב־14 ניסויים נבדקו 40 צירופי עובדות. בחמש השוואות נמצאה התאמה בכל המצבים שנבדקו ובתשע נמצאה דוגמה נגדית. לכל ניסוי מצורפים המקורות, גבולות ההשוואה וקובץ Lean.

[Version 1.0](https://github.com/matanpaul/lean-shulchan-aruch/releases/tag/v1.0) preserves the source, the deployed site and a downloadable offline copy at the close of the Machloket Engine review. Across books is the first addition after that snapshot.

## Machloket Engine · מנוע המחלוקות

[Try the engine](https://matanpaul.github.io/lean-shulchan-aruch/#en/machloket) · [למנוע המחלוקות](https://matanpaul.github.io/lean-shulchan-aruch/#he/machloket) · [Five research phases](ROADMAP.md) · [Models and verification](site/machloket)

In [OC 12:1](https://matanpaul.github.io/lean-shulchan-aruch/#en/machloket/oc-12-1/0), two marked ends of different tzitzit threads have broken. Try breaking a third. Under the stated assumptions, the two readings reported by Arukh HaShulchan now diverge. The playground shows each source, what changes its answer, and the smallest change needed to expose a difference.

| Book | Cases | Attributed positions | Fact combinations |
| --- | ---: | ---: | ---: |
| Orach Chayim | 25 | 55 | 100 |
| Yoreh De’ah | 26 | 57 | 108 |
| Even HaEzer | 9 | 19 | 36 |
| Choshen Mishpat | 20 | 45 | 84 |
| **Total** | **80** | **176** | **328** |

These are the 80 of 90 *Beyond the Example* questions with differing views that had neither a paired Lean test nor a Discoveries study. The ten earlier experiments retain their own scope. Each new case includes mefarshim and teshuvos, with direct statements distinguished from reports and model inferences. A responsum can illuminate just one premise. Some questions ask about the reasoning behind a ruling.

**All 80 models** have at least one combination with opposing answers. The [follow-up review](site/machloket/README.md#three-cases-revisited) adds 30 digital citations and 26 print references. The [first open-answer review](https://matanpaul.github.io/lean-shulchan-aruch/#en/machloket/review) examined all 56 open answers across 20 cases. It added 92 digital citations and 43 print excerpts and supported 21 conditional answers.

The [second answer review](https://matanpaul.github.io/lean-shulchan-aruch/#en/machloket/deeper) examined the other 35 answers individually across 16 cases, adding 80 digital citations and 34 print excerpts. Five more answers followed under stated assumptions, leaving 30 open.

The [third review](https://matanpaul.github.io/lean-shulchan-aruch/#en/machloket/third) gives each of these 30 answers a separate bilingual note, drawing on 76 digital citations and 37 print excerpts. Four more answers follow conditionally. That left 26 answers across 14 cases. See the [case index](site/machloket/README.md#third-review), the [newly located Ra’anach passage](https://matanpaul.github.io/lean-shulchan-aruch/#en/machloket/cm-321-1/0), or [Maharam on subletting](https://matanpaul.github.io/lean-shulchan-aruch/#en/machloket/cm-312-7/1).

The [fourth review](https://matanpaul.github.io/lean-shulchan-aruch/#en/machloket/fourth) tests an alternative reading for each of those 26 answers using 78 digital citations and 33 printed excerpts. Eight answers now follow under stated assumptions. That left 18 answers across 12 cases. The [answer index](site/machloket/README.md#fourth-review) links to the exact facts for each position. Try [first-day doubt about the shofar](https://matanpaul.github.io/lean-shulchan-aruch/#en/machloket/oc-587-2/2) or [a collective description in a draft sale](https://matanpaul.github.io/lean-shulchan-aruch/#en/machloket/cm-209-2/0).

The [fifth review](https://matanpaul.github.io/lean-shulchan-aruch/#en/machloket/fifth) covers those 18 answers individually. Thirteen more follow conditionally. The [sixth review](https://matanpaul.github.io/lean-shulchan-aruch/#en/machloket/sixth) examined the final five individually. The [seventh review](https://matanpaul.github.io/lean-shulchan-aruch/#en/machloket/eh-119-7/3) gives the last answer a narrow reading. **All 56 previously open answers now have conditional results in the model.** In EH 119:7 we assume the suspicion comes solely from the visits described in Terumat HaDeshen §243. If its basis is unspecified or independently supported, permission for the homes remains open. Read the [evidence and objections](site/machloket/README.md#seventh-review), compare the [Venice scans](https://matanpaul.github.io/lean-shulchan-aruch/terumat-hadeshen-venice.pdf) or inspect the [1818 Lemberg pages of Beit Ephraim](https://matanpaul.github.io/lean-shulchan-aruch/beit-ephraim-1818.pdf) used to check EH 17:26.

[What if the suspicion has independent support?](https://matanpaul.github.io/lean-shulchan-aruch/#en/machloket/eh-119-7/3/residence/0) Compare nine combinations of evidence and location. If the court finds that the pair meet in private, we infer from Arukh HaShulchan EH 22:4 that a public road within one neighborhood is insufficient. The road alone tells us little about the neighborhood boundary. [See the printed sources and limits of the inference](site/machloket/README.md#independently-supported-suspicion).

[What evidence justifies separation?](https://matanpaul.github.io/lean-shulchan-aruch/#en/machloket/eh-119-7/3/threshold/pursuit) Twelve comparisons distinguish a firsthand complaint of pursuit, an eyewitness report and a rumor that recycles one observation. EH 178:20 gives a concrete ground for preventive separation before a finding of seclusion. [Who has to move?](https://matanpaul.github.io/lean-shulchan-aruch/#en/machloket/eh-119-7/3/threshold/neighbors) Arukh HaShulchan distinguishes an existing home from a proposed move. Applying these precedents to former spouses is an analogy. [Read the evidence](site/machloket/README.md#evidence-before-a-finding-of-seclusion) or [open five printed pages](https://matanpaul.github.io/lean-shulchan-aruch/eh-119-evidence.pdf).

- [YD 87:3](https://matanpaul.github.io/lean-shulchan-aruch/#en/machloket/yd-87-3/5) compares two wordings in §52 of Yam Shel Shlomo with Maharshal’s own reference back to the dish in §102. For chicken we now use the rim. His view on beef with almonds inside alone stays open.
- [EH 17:26](https://matanpaul.github.io/lean-shulchan-aruch/#en/machloket/eh-17-26/1) compares readings of the three-day limit when a body remained frozen on land. Delayed examination after recovery from water remains a separate question.
- [CM 312:7](https://matanpaul.github.io/lean-shulchan-aruch/#en/machloket/cm-312-7/1) contrasts the reported restriction with Ketzot’s express permission to sublet after prepayment.
- [CM 334:4](https://matanpaul.github.io/lean-shulchan-aruch/#en/machloket/cm-334-4/0) asks how to value a missed lesson when only the parent knew of the recurring illness. R. Yoel awards full pay. Riva calls for an idle-worker assessment. For [a teacher known to prefer rest](https://matanpaul.github.io/lean-shulchan-aruch/#en/machloket/cm-334-4/1), our reading of Chatam Sofer through Sema and Rema calls for assessment if the teacher rests. We infer full pay for a place in a group lesson when [the teacher delivers it without saving any effort](https://matanpaul.github.io/lean-shulchan-aruch/#en/machloket/cm-334-4/5). [Compare the printed sources](site/machloket/README.md#the-teachers-pay-in-cm-3344).

Lean checks the finite results and shortest changes under the encoded assumptions. The interpretations are AI-assisted research proposals awaiting scholarly review. These experiments are for study only. The imported edition, baseline rules and five outstanding requests for sources remain unchanged.

ב[אורח חיים י״ב א׳](https://matanpaul.github.io/lean-shulchan-aruch/#he/machloket/oc-12-1/0) נפסקו שני ראשים מסומנים מחוטים שונים. סמנו שגם השלישי נפסק ובדקו מדוע השיטות שמביא ערוך השולחן מניבות כעת תשובות שונות. המנוע מציג את השינוי המזערי, את לשון המקורות ואת גבולות ההסקה.

[בעיון חוזר](https://matanpaul.github.io/lean-shulchan-aruch/#he/machloket/review) נבדקו כל 56 התשובות שנותרו פתוחות ב־20 מקרים. התקבלו 21 מסקנות מותנות. [בעיון נוסף](https://matanpaul.github.io/lean-shulchan-aruch/#he/machloket/deeper) נבדקו בנפרד כל 35 התשובות הנותרות ב־16 מקרים, בעזרת 80 הפניות למקורות דיגיטליים ו־34 קטעי דפוס. נוספו חמש מסקנות מותנות. [בעיון השלישי](https://matanpaul.github.io/lean-shulchan-aruch/#he/machloket/third) נבדקו בנפרד 30 התשובות שנותרו, בעזרת 76 הפניות דיגיטליות ו־37 קטעי דפוס. נוספו ארבע מסקנות מותנות. ב[עיון הרביעי](https://matanpaul.github.io/lean-shulchan-aruch/#he/machloket/fourth) נבדקו 26 התשובות הנותרות ב־14 מקרים, בעזרת 78 הפניות דיגיטליות ו־33 קטעי דפוס. לכל תשובה נבחנה גם קריאה חלופית. נוספו שמונה מסקנות מותנות. ב[עיון החמישי](https://matanpaul.github.io/lean-shulchan-aruch/#he/machloket/fifth) נבדקו 18 התשובות הנותרות ב־12 מקרים. נוספו 13 הסקות מותנות. ב[עיון השישי](https://matanpaul.github.io/lean-shulchan-aruch/#he/machloket/sixth) נבדקו חמש התשובות הנותרות ונוספו ארבע הסקות מותנות. ב[עיון השביעי](https://matanpaul.github.io/lean-shulchan-aruch/#he/machloket/eh-119-7/3) נבחנה השאלה האחרונה באבן העזר קיט, ז. **לכל 56 התשובות שנותרו פתוחות בתחילה יש כעת מענה מותנה במודל.** ההיתר האחרון מותנה בכך שמקור החשד הוא רק ביקורי המסחר המתוארים ב[תרומת הדשן רמג, דפוס ונציה](https://matanpaul.github.io/lean-shulchan-aruch/terumat-hadeshen-venice.pdf). אם מקור החשד אינו ידוע או שיש לו ביסוס נוסף, דין המגורים נשאר פתוח. נוספו גם [סריקות בית אפרים מדפוס לבוב תקע״ח](https://matanpaul.github.io/lean-shulchan-aruch/beit-ephraim-1818.pdf) לבדיקת אבן העזר יז, כו.

[ומה אם יש לחשד ביסוס נוסף?](https://matanpaul.github.io/lean-shulchan-aruch/#he/machloket/eh-119-7/3/residence/0) בתשעה צירופים אפשר לשנות את טיב הראיות ואת מיקום הבתים. אם נראה לבית הדין שהם מתייחדים, הסקנו מערוך השולחן אה״ע כב, ד שרשות הרבים בתוך אותה שכונה אינה מספיקה. עצם קיומו של כביש אינו מברר את גבולות השכונה. [דפי המקור](https://matanpaul.github.io/lean-shulchan-aruch/eh-119-witnesses.pdf) זמינים לעיון.

[אילו ראיות מצדיקות הרחקה?](https://matanpaul.github.io/lean-shulchan-aruch/#he/machloket/eh-119-7/3/threshold/pursuit) בשנים עשר מקרים נבחן מה ניתן ללמוד גם בלי קביעה של ייחוד. בתלונה מפורשת על רדיפה, אה״ע קעח, כ מורה על הרחקה גם כשהאיש מכחיש. ערוך השולחן מבחין בין הרחקה לחיוב האיש לעזוב את ביתו. החלת הדין על גרושים היא השוואה שלנו. [חמישה דפי דפוס](https://matanpaul.github.io/lean-shulchan-aruch/eh-119-evidence.pdf).

ב־80 ניסויים חדשים נבדקו 176 עמדות ב־328 צירופי עובדות. בכל ניסוי נמצא לפחות צירוף אחד שבו התשובות מנוגדות, כולל זיהוי ביבשה בקור עז באבן העזר י״ז כ״ו ושכירות משנה לאחר תשלום מראש בחושן משפט שי״ב ז׳. בחושן משפט של״ד ד׳ רבנו יואל מחייב בשכר מלא וריב״א מצריך שומת פועל בטל במקרה הרגיל. לפי קריאתנו בחתם סופר על פי הסמ״ע והרמ״א, כשידוע שהמלמד מעדיף בטלה והוא אכן בטל יש לשום את שכרו. אם השכר נקבע בעד מקום בשיעור קבוצתי והשיעור התקיים בלי שנחסך למלמד טורח, הסקנו שכר מלא גם כשהוא מעדיף בטלה. כל ניסוי כולל מפרשים ותשובות, לעיתים בדרך ההשוואה בלבד. Lean בודק את תוצאות ההנחות שבמודל. הפירושים הוכנו בסיוע בינה מלאכותית וטעונים ביקורת תורנית. ללימוד בלבד.

## Discoveries · תגליות

[Open Discoveries](https://matanpaul.github.io/lean-shulchan-aruch/#en/trace) · [למדור תגליות](https://matanpaul.github.io/lean-shulchan-aruch/#he/trace)

Follow 18 questions through 190 stops on a bilingual timeline. Begin with Jethro’s judges, the ten scouts, Zelophehad’s daughters or Abraham’s field. Each study distinguishes biblical context from the texts a later writer uses to derive a rule. [Start with Beit Yosef](https://matanpaul.github.io/lean-shulchan-aruch/#en/trace/map/cm-363-7/4/shared) and see where studies share a work, where one writer names another, and where our models share a logical pattern. Compare 94 cases and download the Lean proofs. [Free lodging and Doorposts](https://matanpaul.github.io/lean-shulchan-aruch/#en/trace/map/cm-363-7/4/principle) are the only two studies in which each test can say yes while the other says no.

באתר בחרו **ניסויים ← תגליות**. בציר הזמן 18 שאלות ו־190 תחנות. אפשר להתחיל בדייני יתרו, בעשרת המרגלים, בבנות צלפחד או בשדה אברהם. בכל עיון מבחינים בין הרקע המקראי ובין המקורות שמהם נלמד הדין. [התחילו בבית יוסף](https://matanpaul.github.io/lean-shulchan-aruch/#he/trace/map/cm-363-7/4/shared) וגלו היכן שני עיונים חולקים מקור, מי מזכיר את מי ואיזה דפוס לוגי משותף למודלים שלנו. אפשר להשוות 94 מקרים ולהוריד את ההוכחות ב־Lean. רק בשני עיונים, [מגורים בחינם ומזוזה](https://matanpaul.github.io/lean-shulchan-aruch/#he/trace/map/cm-363-7/4/principle), כל אחת משתי הבדיקות יכולה לענות כן כשהאחרת עונה לא.


### Community questions · שאלות מהקהילה

[Ohav Ben Yanai (@ohavben)](https://github.com/matanpaul/lean-shulchan-aruch/issues/1#issuecomment-7786982048) proposed testing whether the number of people who cannot answer matters differently in sleep and prayer. [Try two cases](https://matanpaul.github.io/lean-shulchan-aruch/silent-en.html) · [נסו שני מקרים](https://matanpaul.github.io/lean-shulchan-aruch/silent-he.html).

[@cohenaba770](https://github.com/matanpaul/lean-shulchan-aruch/issues/2) proposed comparing evidence of distress in the sukkah with evidence of sensitivity during mourning. [Change the evidence](https://matanpaul.github.io/lean-shulchan-aruch/distress-en.html) · [שנו את הנתונים](https://matanpaul.github.io/lean-shulchan-aruch/distress-he.html).

Both contributors supplied initial Lean checks. The additional proofs and interactive tests are research comparisons.

A reader asked why the Torah blessings thank God for “His Torah” over Mishnah, Talmud and Midrash, which carry the names of sages. Arukh HaShulchan OC 47:8 sets stated reasons side by side and leaves the law open for aggadah. [Compare two reasons](https://matanpaul.github.io/lean-shulchan-aruch/blessing-en.html) · [השוו שני טעמים](https://matanpaul.github.io/lean-shulchan-aruch/blessing-he.html). The [research module](ShulchanAruch/Research/TorahBlessing.lean) labels each of its 26 quoted sources as direct, reported or an inference. Two ledgers pin every quoted passage of the [module](rules/research/torah-blessing.tsv) and the [page](rules/research/oc-47-2.tsv) to its Sefaria edition, together with the declared attribution and kind of claim. A reported view names the person credited apart from the passage that reports it. The page shows the edition and license under each excerpt. Applying the reasons to a teaching first said today is our inference. So is carrying over the answer of Shabbat 23a, where “do not turn aside” (Deuteronomy 17:11) grounds a blessing over what the sages command.

מדוע מברכים ״ונתן לנו את תורתו״ גם על משנה, תלמוד ומדרש שנמסרו בשם חכמים? ערוך השולחן או״ח מז, ח מעמיד טעמים זה מול זה ומשאיר את דין האגדה בצריך עיון. ב[מודול המחקר](ShulchanAruch/Research/TorahBlessing.lean) כל מקור מסומן כלשון מפורשת, כדבר המובא בשם אחר או כהסקה. החלת הטעמים על חידוש שנאמר היום היא הסקה שלנו, וכך גם ההשוואה לשבת כג ע״א, שם הברכה על מצוות חכמים נסמכת על ״לא תסור״ (דברים יז, יא).

## What can a formal model tell us about a text?

[Orach Chayim 55:16](https://www.sefaria.org/Shulchan_Arukh%2C_Orach_Chayim.55.16?lang=bi) describes two adjoining courtyards. Nine people in the larger courtyard and one in the smaller count together for a minyan. Five in each do not. What about six and four? The passage mentions a majority, but applying that reason to another division of the ten is an interpretive step.

We use [Lean 4](https://lean-lang.org/) to make steps like that visible. The goal is to trace a claim to its wording, state the assumptions behind a reading, and find cases where two readings disagree or leave a question open. Lean checks what follows from the encoded assumptions. Readers still have to judge whether those assumptions fit the text. This is a study and research project and provides no practical halachic rulings.

**Start with the source.** The default import contains the four Hebrew volumes from the [Lemberg editions on Sefaria](SOURCES.md), including the glosses printed in those editions. The [research layer](ShulchanAruch/Research/Interpretations.lean) is a separate import. Its [attribution audit](results/consistency/oc/provenance.md) and [commentary studies](results/consistency/oc/competition.md) let you inspect the evidence for a reading.

```sh
lake build
lake env lean --run Read.lean oc 55 16
```

**Companion project.** [Lean Israel Law](https://matanpaul.github.io/lean-israel-law/) applies the same approach to Israeli legislation. Both projects connect formal claims to specific source passages and make the assumptions available for inspection. Here we can also compare how commentators read the same words. [Browse the legislation project on GitHub](https://github.com/matanpaul/lean-israel-law).

## Research by seif

Each seif has source quotations, editable readings and Lean checks. The new readings are AI-assisted drafts. Their word spans are checked against the edition. Their interpretation and the suggested division between body and gloss still need review.

| Research volume | Seifim | Seifim with tags | Tagged / operational rows | Coverage questions | Checks |
| --- | ---: | ---: | ---: | ---: | --- |
| [Even HaEzer](results/eh/README.md) | 1,830 | 1,826 | 5,608 / 5,608 | 206 | [Scan](results/consistency/eh/README.md) · [Cases](ShulchanAruch/EvenHaEzer/Cases.lean) · [Alerts](results/consistency/eh/competition.md) · [Context](results/consistency/eh/context-review.md) |
| [Seder HaGet](results/get/README.md) | 101 | 100 | 309 / 309 | 4 | [Scan](results/consistency/get/README.md) · [Cases](ShulchanAruch/SederHaGet/Cases.lean) |
| [Seder Halitzah](results/halitzah/README.md) | 57 | 57 | 143 / 143 | 1 | [Scan](results/consistency/halitzah/README.md) · [Cases](ShulchanAruch/SederHalitzah/Cases.lean) |
| [Choshen Mishpat](results/cm/README.md) | 3,692 | 3,644 | 11,158 / 11,158 | 291 | [Scan](results/consistency/cm/README.md) · [Cases](ShulchanAruch/ChoshenMishpat/Cases.lean) · [Alerts](results/consistency/cm/competition.md) · [Context](results/consistency/cm/context-review.md) |

Read the [pair review guide](rules/review/PAIR_REVIEW.md) for source attribution and reproducible checks. The Even HaEzer studies cover 3 alerts and 160 context comparisons. [Follow-up studies of 50:1, 118:19 and 164:6](results/consistency/eh/refinements.md) compare the responsa and identify the limits of each reading. The [printed witnesses](results/consistency/eh/print-audit.md) document the variants by page and edition. The Choshen Mishpat studies cover 1 alert and 363 context comparisons.

Each operational row has a reading, question and result. In the Even HaEzer and Choshen Mishpat tables, these appear beside the quoted words as `reading / issue = result`. Within one seif, different results for the same issue can trigger a comparison. Different readings remain separate. The [registry](rules/consistency/books.json) requires complete mappings. Seifim that only point elsewhere remain in the index with zero operational rows.

The AI-assisted division into clauses uses wording, punctuation and printed gloss markers. A clause can contain several rulings. Its tag identifies the primary question used for the comparison. Check the quoted words and surrounding seif before relying on any condition. A positive match means only that the supplied facts satisfy that row. No commentary resolution or practical ruling follows from it.

```sh
lake build ShulchanAruch.Research.Interpretations
lake env lean --run Details.lean eh 38 12 --matches 'התנה בעבודה או דיבור לשלטון=כן' 'יש עדים לקיום=לא'
lake env lean --run Details.lean get 61
lake env lean --run Details.lean halitzah 1
python3 tools/consistency.py eh 38 12
lake env lean --run Details.lean cm 379 2 --matches 'בעל הקורה ראשון ונשברה החבית בקורה=כן' 'עמד לנוח=כן' 'הזהיר=לא'
python3 tools/consistency.py cm 410 16
```

The appendices retain their own numbering. Use `get 61` in the reader and `get 1 61` in a scan. The first coordinate is always 1 for an appendix.

Edit `rules/<book>/FromNNN.txt` and the corresponding `rules/consistency/<book>.tsv` and `.json` files. The [format guide](rules/consistency/README.md) explains the anchors and the meaning of each report. Regenerate with `make generate` and verify with `make check-external`.

## מה אפשר ללמוד ממודל פורמלי?

[באורח חיים נ״ה ט״ז](https://www.sefaria.org/Shulchan_Arukh%2C_Orach_Chayim.55.16?lang=he) מתוארות שתי חצרות סמוכות. תשעה בגדולה ואחד בקטנה מצטרפים למניין. חמישה בכל חצר אינם מצטרפים. ומה הדין בשישה וארבעה? הסעיף מזכיר את הרוב, אבל החלת הטעם על חלוקה נוספת היא צעד פרשני.

המטרה היא לאפשר לקורא לחזור מלשון הטענה למילות הסעיף, לבחון את ההנחות של כל קריאה ולמצוא מקרים שבהם הקריאות חולקות או מותירות שאלה פתוחה. Lean בודק מה נובע מן ההנחות שקודדו. את התאמת ההנחות למקור צריך לבחון בלימוד הטקסט. המיזם נועד ללימוד ולמחקר ואינו פסק הלכה.

[המיזם המקביל, Lean Israel Law](https://matanpaul.github.io/lean-israel-law/), משתמש באותה דרך עיון בחקיקה הישראלית. בשני המיזמים אפשר לעבור מהטענה הפורמלית אל הסעיף שעליו היא נשענת ולבדוק את ההנחות שביסודה. כאן אפשר גם להשוות בין קריאות של מפרשים שונים באותו סעיף.

## Data sources and license

The [MIT License](LICENSE) covers our original Lean, Python and website code and our original documentation. Source texts, third-party translations, link data and fonts retain their own terms.

**Hebrew text.** We thank [Sefaria](https://www.sefaria.org/texts/Halakhah/Shulchan%20Arukh) for making the four Lemberg editions of Rabbi Yosef Karo’s *Shulchan Aruch*, including the printed glosses of Rabbi Moshe Isserles, available through [Sefaria-Export](https://github.com/Sefaria/Sefaria-Export). Sefaria marks all four as public domain. We preserve the [original exports](source/) and normalize markup and spacing for Lean. [SOURCES.md](SOURCES.md) records the editions, library catalog links and numbering decisions.

| Volume | Lemberg edition | Export |
| --- | --- | --- |
| Orach Chayim | Maginei Eretz, 1893 | [Hebrew JSON](source/oc.json.gz) |
| Yoreh De’ah | Ashlei Ravrevei, 1888 | [Hebrew JSON](source/yd.json.gz) |
| Even HaEzer | Apei Ravrevei, 1886 | [Hebrew JSON](source/eh.json.gz) |
| Choshen Mishpat | Hoshen ha-Mishpat, 1898 | [Hebrew JSON](source/cm.json.gz) |

**Commentary and references.** We built the [commentary index](rules/commentary/links.tsv) from [Sefaria’s links dataset](https://developers.sefaria.org/docs/usage-of-our-name-and-logo#links-license), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). We selected five works, grouped the links by passage and removed duplicate references. Our [comparison sources](rules/commentary/comparison-sources.tsv), [follow-up sources](rules/commentary/refinement-sources.tsv) and [external readings](rules/external/oc/sources.tsv) identify the editions consulted. The study summaries, assumptions and formal rules are our interpretations.

We checked [unresolved references](results/README.md) against Torat Emet via Sefaria and Hebrew Wikisource. The Lab also cites [Torat Hayim](https://torat-hayim.com/) and [Yeshivat Birkat Moshe](https://www.ybm.org.il/) in its Yoreh De’ah studies. The Israeli law examples draw on [legislation and parliamentary records from the Knesset](SOURCES.md#ההשוואה-למשפט-הישראלי).

**English translations in the Lab.** The [Explorer](https://matanpaul.github.io/lean-shulchan-aruch/#en/read/oc/55/16) credits each passage. Open **Editions & credits** there for version titles, source links and licenses. We normalized spacing, removed formatting, images and marked footnotes, and joined some split segments for display.

| English text supplied through Sefaria | Terms listed for these editions |
| --- | --- |
| Sefaria Community Translation contributors | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| [Wikisource contributors](https://en.wikisource.org/wiki/Translation:Shulchan_Aruch) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| Hebrew Union College translations by [Jan M. Brahms](https://www.sefaria.org/Shulchan_Arukh%2C_Orach_Chayim?tab=versions), [Steven H. Garten and Norman T. Roman](https://www.sefaria.org/Shulchan_Arukh%2C_Even_HaEzer?tab=versions) | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| [Chaim N. Denburg](https://www.nli.org.il/he/books/NNL_ALEPH002610264), *Code of Hebrew Law* | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| [Louis Feinberg, *Section on Charity*](https://www.nli.org.il/he/books/NNL_ALEPH002610269) | Public domain |

Nine additional English passages are AI-assisted project drafts translated from the Lemberg Hebrew and await human review. The Lab uses [DM Sans](https://matanpaul.github.io/lean-shulchan-aruch/fonts/dm-sans-LICENSE.txt) and [Rubik](https://matanpaul.github.io/lean-shulchan-aruch/fonts/rubik-LICENSE.txt) under the SIL Open Font License 1.1.

## מקורות ורישיון

הקוד והתיעוד המקוריים של המיזם מופצים ב[רישיון MIT](LICENSE). לכל מהדורה, תרגום, מאגר קישורים וגופן תנאי שימוש משלו.

תודה ל[ספריא](https://www.sefaria.org/texts/Halakhah/Shulchan%20Arukh) על ארבע [מהדורות למברג](SOURCES.md) של השולחן ערוך לרבי יוסף קארו, ובהן הגהות הרמ״א. ספריא מסמנת את ארבע המהדורות כנחלת הכלל. שמרנו את [קובצי המקור](source/) וניקינו תגיות ורווחים לצורך הקריאה ב־Lean.

את [מפתח הפירושים](rules/commentary/links.tsv) בנינו מ[מאגר הקישורים של ספריא](https://developers.sefaria.org/docs/usage-of-our-name-and-logo#links-license) ברישיון [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). בחרנו חמישה חיבורים, קיבצנו את ההפניות לפי סעיף והסרנו כפילויות. ב[בירור ההפניות](results/README.md) נעזרנו גם בתורת אמת דרך ספריא ובוויקיטקסט. בלימוד יורה דעה נעזרנו גם באתרי תורת חיים וישיבת ברכת משה. [ההשוואה למשפט הישראלי](SOURCES.md#ההשוואה-למשפט-הישראלי) מסתמכת על חקיקה ועל דברי הכנסת. תמציות הפירושים, ההנחות והכללים ב־Lean הם פרי עבודת המיזם.

ב[עמוד העיון](https://matanpaul.github.io/lean-shulchan-aruch/#he/read/oc/55/16) מופיע מקור התרגום לצד כל סעיף מתורגם. תחת **מהדורות וקרדיטים** מופיעים שמות המתרגמים, קישורים למקורות ורישיונות. תשעה תרגומים נוספים הם טיוטות שהכנו בסיוע בינה מלאכותית על פי נוסח למברג והם ממתינים לביקורת אנושית.

## קריאה במהדורה ובשכבת המחקר

כל ארבעת חלקי השולחן ערוך במהדורות למברג של ספריא זמינים לקריאה ולחיפוש ב־Lean. ברירת המחדל של `import ShulchanAruch` ושל [Read.lean](Read.lean) כוללת את נוסח המהדורה המנורמל, הכתובות ובדיקות המספור בלבד. ההגהות שבמהדורה נשמרות במקומן.

> **כלל מחייב. אסור לייחס לשולחן ערוך עצמו הכרעה שהציע מפרש או שהסקנו בעצמנו.** יש לתעד אותה בנפרד, לציין מי הציע אותה ולהבחין בין דבריו לבין ההנחות שהוספנו בקידוד.

לקריאה מריצים `lake build` ואז `lake env lean --run Read.lean oc 640 1`. לעיון בפענוח ההפניות, בכללים ובניסויי הפירושים בונים במפורש את [שכבת המחקר](ShulchanAruch/Research/Interpretations.lean) באמצעות `lake build ShulchanAruch.Research.Interpretations`. בקובץ Lean מייבאים אותה באמצעות `import ShulchanAruch.Research.Interpretations`.

[בדיקת מקור לכל שורה](results/consistency/oc/provenance.md) · [בדיקת גבולות הדפוס והייחוס](results/consistency/oc/print-audit.md) · [סריקות לאחר סינון](results/consistency/oc/screen.md) · [אימות שכבת המקור](tools/source_guard.py)

[אורח חיים לפי קטעי המקור](results/details/README.md) · [יורה דעה לפי קטעי המקור](results/yoreh/README.md) · [מלאי אורח חיים](results/details/inventory.csv) · [בירור 15 ההפניות](results/README.md) · [המהדורות והמספור](SOURCES.md)

### המיפוי לפי סעיף

[אבן העזר](results/eh/README.md) · [דוח הדפוס](results/eh/layout.md) · [סדר הגט](results/get/README.md) · [דוח הדפוס](results/get/layout.md) · [סדר חליצה](results/halitzah/README.md) · [דוח הדפוס](results/halitzah/layout.md) · [חושן משפט](results/cm/README.md) · [דוח הדפוס](results/cm/layout.md)

הקריאות נוסחו בסיוע בינה מלאכותית. כל כתובת כוללת את מלוא מילות המהדורה. סימון ״מופה״ מציין שורה שנקשרה לשיטה, שאלה ותוצאה. לכל שורה מעשית יש מיפוי. סעיף שכולו הפניות נשאר במפתח ללא תוצאה עצמאית. במקום שמופיע ״ייחוס לבירור״ יש לבדוק את הגבול בין הטקסט העיקרי לתוספת. תחומי הכיסוי מוגבלים לשאלות שהוגדרו במפורש. היעדר התראה אינו מעיד על נכונות הקריאה.

לשני הנספחים מספור עצמאי. לבדיקת סעיף בסדר הגט או בסדר חליצה משתמשים בסימן 1 לפני מספר הסעיף.

* [אבן העזר](results/consistency/eh/README.md) · 5,608 שורות מעשיות ב־1,826 סעיפים ועוד 4 סעיפי הפניה. נבדקו 12,006 זוגות. מתוכם 1,254 עונים תשובות שונות לאותה שאלה. [התראות באותה שיטה](results/consistency/eh/conflict.md) · 3 בתנאים מפורשים ועוד [מקרים לבירור ההקשר](results/consistency/eh/context_conflict.md) · 160. [פערי כיסוי](results/consistency/eh/gap.md) · 0 מתוך 206 תחומים. [פירושים להתראות](results/consistency/eh/competition.md) · [בירור כל זוג תלוי הקשר](results/consistency/eh/context-review.md).
* [חושן משפט](results/consistency/cm/README.md) · 11,158 שורות מעשיות ב־3,644 סעיפים ועוד 48 סעיפי הפניה. נבדקו 22,490 זוגות. מתוכם 2,018 עונים תשובות שונות לאותה שאלה. [התראות באותה שיטה](results/consistency/cm/conflict.md) · 1 בתנאים מפורשים ועוד [מקרים לבירור ההקשר](results/consistency/cm/context_conflict.md) · 363. [פערי כיסוי](results/consistency/cm/gap.md) · 0 מתוך 291 תחומים. [פירושים להתראות](results/consistency/cm/competition.md) · [בירור כל זוג תלוי הקשר](results/consistency/cm/context-review.md).

## בדיקת עקביות

[הבדיקה העדכנית של אורח חיים](results/consistency/oc/adjudicated.md) · [הנמקה לכל שורה](results/consistency/oc/decisions.md) · [הקידוד המתוקן](rules/quarantine/oc.tsv)

נבדקו כל 544 השורות שהושהו. תיקנו 163 מהן והשארנו 161 ללא שינוי. הפרדנו 205 שורות שמצריכות צירוף הקשרים או פירוש ו־15 שורות שייחוסן אינו ברור. תיקנו גם 14 שורות קשורות. הסריקה המתוקנת בוחנת 17,232 שורות ומצאה 44 התראות באותה שיטה, שלושה פערים ו־17 שאלות ללא הכרעה. אלה תוצאות של המודל. נוסח המהדורה לא השתנה.

מריצים `python3 tools/adjudicate.py --check` או בודקים סעיף יחיד באמצעות `lake env lean --run ActionScan.lean 325 11`. [ניסוי נפרד](ReviewAssumptions.lean) בוחן אילו מארבע ההתראות החדשות תלויות בצירופי קלט שאפשר לשלול בהנחה נוספת. ההנחות אינן מופעלות בסריקה הרגילה.

### סריקות קודמות להשוואה

[דוח אורח חיים](results/consistency/oc/README.md) · [דוח יורה דעה](results/consistency/yd/README.md) · [הפעלה, הנחות והוספת חלק](rules/consistency/README.md) · [מפת דרכים ושאלות מחקר](ROADMAP.md)

הבודק מחפש קלט שמפעיל בו־זמנית שני כללים באותו סעיף. כדי לזהות חשד לסתירה נדרש מיפוי מפורש לאותה שאלה, לאותה שיטה ולתוצאות שמוציאות זו את זו. מחלוקות בין שיטות מדווחות בנפרד. הבדיקה הסמנטית מכסה רק את השורות שמופו, ובדיקת המקרים החסרים מוגבלת לתחומים שהוגדרו.

```sh
lake build ShulchanAruch.Research.Interpretations
make consistency
python3 tools/consistency.py oc 325 11
python3 tools/consistency.py oc 489 8 --json
```

באורח חיים [המיפוי](rules/consistency/oc.tsv) מכסה את כל 17,452 הקריאות המעשיות ב־4,166 סעיפים. הסריקה הראשונה התמקדה ב־512 שורות שנבחרו להשוואת חלופות. בשלב הנוכחי לכל קריאה מעשית יש שאלה, שיטה ותוצאה. שורה בלי תנאי מפורש מצריכה בירור של ההקשר. הכיסוי המלא של השורות אינו מבטיח שכל השאלות זוהו נכון. ההשוואות נערכות בתוך סעיף בלבד.

[בדקנו את 141 ההתראות המקוריות](results/consistency/oc/review.md) מול נוסח הסעיפים. ב־67 זוגות תוקן קידוד התנאים, ב־68 הקלט הניח עובדות שאינן מתיישבות ובזוג אחד הופרדו שתי שאלות. חמישה זוגות נשארו פתוחים. לדוגמה, ב[שכ״ה י״א](results/details/From321.md#סימן-325) התיקון מבחין בין ״מכירו״ כשיש חשש שירבה בשבילו ובין אותו מקרה ללא החשש. [מבחן Lean](ShulchanAruch/Consistency/Cases.lean) משחזר את ההתראה הישנה ומוודא שכל אחת מהתוצאות עדיין אפשרית בנפרד.
[בסבב השני](results/consistency/oc/expanded.md) נבדקו עוד 1,348 זוגות ב־731 סעיפים. ב־1,232 זוגות אין קלט משותף תקף לאחר תיקון התנאים והאילוצים, ב־73 נבדלות השאלות, שמונה זוגות משקפים עמדות שונות ובארבעה תוקנה התוצאה. נותרו 31 זוגות פתוחים, ובצירוף הסבב הראשון 36 זוגות. אלה שאלות על הקידוד והפרשנות. עדיין לא הוכחה סתירה במקור.

[בירור ההקשר](results/consistency/oc/context-review.md) מכסה 190 זוגות ב־146 סעיפים. אחרי השלמת התנאים ותיקון המיפוי הוסרו 183 חשדות. בשבעה זוגות נמצאה חפיפה גם בתנאים מפורשים. יחד עם 36 הזוגות הקודמים נותרו [43 זוגות חשודים במודל הבסיס](results/consistency/oc/conflict.md) ב־36 סעיפים.

[שכבת הפירושים](results/consistency/oc/commentary.md) מציגה 97 הערות מיוחסות ב־40 סעיפים ומפתח לחמישה פירושים לאורך הספר. [הניסויים לפי זוג](results/consistency/oc/experiments.md) בודקים את כל 43 הזוגות בעותקים נפרדים של הסעיפים. ב־13 מהזוגות המקוריים ובשלושה מהזוגות החדשים החפיפה נעלמת בעותק. חלק מהתוצאות תלויות בהשערות פרשניות. ב־27 זוגות עדיין יש קלט משותף.

[השוואת הפירושים](results/consistency/oc/competition.md) בודקת 59 קריאות לכל 27 הזוגות שנותרו. ב־17 זוגות לפחות קריאה אחת נותנת תשובה יחידה לכל קלט שנבדק. בחמישה זוגות לפחות קריאה אחת משאירה פער. ארבעה זוגות מייצגים שתי מחלוקות מתועדות, על חציצה בחומר של בעל אומנות ועל כוונה כפולה בהדלקת נר. הניסוי הקודם הגביל את שטח הכיסוי ולכן המחלוקת הראשונה נראית רק כשבודקים מחדש את תחום המקור. אפשר לעיין בקלטים ובתוצאות בעזרת `python3 tools/competition.py 276 1`.

[הבדיקה החוזרת](results/consistency/oc/refinements.md) מקיפה את כל עשרת הזוגות שנותרו בלי פתרון ואת ששת הפערים בחמשת הזוגות. בתר״מ א בודקים את שלוש השורות יחד ומפרידים בין ישיבה בסוכה, דרגת החיוב וחינוך. בחמישה מעשרת הזוגות נמצאה תשובה אחת למעשה לכל קלט לפי ההנחות שנבדקו. חמשת האחרים נשארו פתוחים בחלקם. אפשר להציג את כל 14 הצירופים בתר״מ א בעזרת `python3 tools/refinements.py 640 1`.

[הסריקה לפי תוצאה וטעם](results/consistency/oc/dimensions.md) מפרידה בין ההוראה, תוקפה וטעמיה בכל 17,452 השורות המעשיות. במודל העריכתי נשארות **41 התראות באותה שיטה ב־35 סעיפים**. [ניסוי נפרד](results/consistency/oc/priority.json) מניח שלפטור עצמאי בתר״מ א׳ יש קדימות. רק בהנחה הזאת נעלמות שתי חפיפות נוספות ונשארות **39 התראות**. בשני המצבים יש שלושה פערי כיסוי בתחומים שהוגדרו ו־17 שאלות שבהן קלט מסוים מפעיל רק שורות ספק באותה שיטה. המספרים מתארים את המודל. הם אינם מוכיחים סתירות בנוסח הספר.

```sh
python3 tools/dimensions.py 640 1
python3 tools/dimensions.py --sukkah-priority 640 1
```

[עיון חיצוני ב־17 השאלות הפתוחות](results/consistency/oc/external/README.md) מציג בנפרד את גוף הסעיף וההגהה, הקבלות בתוך אורח חיים ופירושים חיצוניים. ארבע שאלות מקבלות מענה חיצוני בכל תחום הבדיקה, 11 מקבלות מענה חלקי ושתיים נשארות בלי הכרעה בפירושים שנבדקו. כל 17 השאלות נשארות פתוחות במודל שנבדק ללא תוספת הפירושים. אפשר לבדוק את השכבה הנפרדת בפקודה `make check-external`.

```sh
lake build ShulchanAruch.Research.Interpretations
python3 tools/commentary.py 90 12
lake env lean --run Compare.lean 90 12 'כשיוצא מבית הכנסת=כן' 'לדבר מצווה=כן' 'הולך לבית המדרש ללמוד=כן'
```

## יורה דעה ב־Lean

[טבלת הקריאות](results/yoreh/README.md) · [מלאי לכל סעיף](results/yoreh/inventory.csv) · [בדיקת עקביות](results/consistency/yd/README.md) · [מקרי מבחן](ShulchanAruch/Yoreh/Cases.lean)

במהדורת למברג משנת 1888 יש 3,701 סעיפים. הכותרת של קס״ח כוללת גם את קס״ט, ולכן אין סעיפים בכתובת 169. הכותרת הנוספת ברצ״ז נשמרה בסעיף 41. כל שורה בטבלה מקשרת למילות המקור ולהגדרה המתאימה ב־Lean.

| סוג השורה | מספר שורות |
|---|---:|
| קריאות עם תנאי קלט | 11,695 |
| קריאות בהקשר המקומי של הסעיף | 3,662 |
| הסברים והפניות לעיון | 3,492 |
| **סך הכול** | **18,849** |

כל 3,701 הסעיפים [נערכו בנפרד](rules/yoreh/README.md) בסיוע בינה מלאכותית. ב־3,535 סעיפים יש לפחות קריאה אחת עם תנאי קלט. ב־165 נוספים כל הקריאות המעשיות תלויות בהקשר הסעיף. [שכ״א כ״ג](results/yoreh/From321.md#סימן-321) מפנה לשט״ו בלבד. [הוכחת הכיסוי](ShulchanAruch/Yoreh/Coverage.lean) מאמתת את ההפניה כשורת עיון ואת קיומה של קריאה ניתנת לבחירה בכל אחת מ־3,700 הכתובות האחרות.

[בדיקת השחזור](tools/check.py) משווה את כל 198,819 המילים, כולל הכותרות, למהדורה השמורה במאגר. הבדיקות אינן מאשרות את הפרשנות ההלכתית. ייתכן שתנאי נשאר בנוסח התוצאה, שהגהה יוחסה לגוף הסעיף או שחריג מגביל גם שורה קודמת.

### מספר התלמידים ומספר המלמדים

ב[רמ״ה ט״ו](results/yoreh/From241.md#סימן-245) גוף הסעיף מבחין בין 25 תלמידים, 26 עד 40 תלמידים ו־41 תלמידים ומעלה. בהגהה יש שתי דעות על חובת השכירות בפחות מ־25. כדי לראות את ההבדל מריצים את הבדיקה בכל שכבה בנפרד.

```sh
lake env lean --run Details.lean yd 245 15 --body --matches 'תינוקות=40'
lake env lean --run Details.lean yd 245 15 --body --matches 'תינוקות=41'
lake env lean --run Details.lean yd 245 15 --gloss --matches 'תינוקות=24'
```

### תערובת שנשפכה

```sh
lake build
lake env lean --run Details.lean yd 98 2
lake env lean --run Details.lean yd 98 2 --body --matches 'מין במינו=כן' 'נשפך=כן' 'אפשר לשער=לא' 'נודע שרובו היתר=כן'
lake env lean --run Details.lean yd 98 3 --matches 'התערובת לפנינו=כן' 'אפשר לשער=לא'
lake env lean --run Details.lean yd 98 5 --gloss --matches 'כף ישנה=כן' 'בת יומה=כן'
lake env lean --run Details.lean yd 120 3 --matches 'מספר כלים=2'
python3 tools/consistency.py yd 98 2
```

ב[צ״ח ב׳](results/yoreh/From081.md#סימן-98), כשמין במינו נשפך ואי אפשר לשער את הכמויות, ״נודע שרובו היתר״ מפעיל את ענף ההיתר. הזנת `לא` מפעילה את הענף ״לא נודע״. השמטת העובדה או הזנת `?` משאירה את שני הענפים פתוחים. בסעיף ג׳ התערובת עדיין לפנינו. זהו מקרה נפרד גם כשאי אפשר לשער את הכמויות.

### מיפוי ובירור ההתראות

[המיפוי](rules/consistency/yd.tsv) משייך לכל 15,357 הקריאות המעשיות ב־3,700 סעיפים שאלה, שיטה ותוצאה. [דוח העקביות](results/consistency/yd/README.md) סוקר את כל 51,538 הזוגות בתוך הסעיפים. ב־27,309 זוגות שתי השורות מותנות וב־24,229 זוגות לפחות שורה אחת תלויה בהקשר.

בבירור הסריקה המלאה הראשונה נבדקו [2,348 זוגות מותנים](results/consistency/yd/expanded.md) ו[255 זוגות תלויי הקשר](results/consistency/yd/context-review.md). בכל סעיף אפשר לראות את הקלט המקורי, את השינויים ואת הנימוק. נותרו [26 זוגות מותנים](results/consistency/yd/conflict.md) ו[זוג אחד תלוי הקשר](results/consistency/yd/context_conflict.md) לבירור. לדוגמה, ברמ״ו י״ד שאלה אחת עשויה להיות מעשית והשנייה שייכת יותר לעניין הנידון. סדר הקדימה בצירוף הזה נשאר פתוח במודל.

מתוך 78 תחומי בדיקה נמצאו [שני מקרים ללא מענה](results/consistency/yd/gap.md). בל״ז ג׳ לא נקבעה תוצאה כשאבעבועה נראית כשתיים ואין בה מוגלה או מים וגם לא מדובר בצמחים קשים. בצ״ח ב׳ אין במודל מסקנה לתערובת שיש בה גם ממינו וגם משאינו מינו כשלא נודע שרוב ההיתר ממינו. הפערים מתייחסים לקידוד הנוכחי בלבד.

```lean
import ShulchanAruch
open ShulchanAruch.Yoreh.Detail

#eval Cases.mixture .same .spilled .no .yes     -- ["מותר"]
#eval Cases.mixture .same .spilled .no .missing -- []
#eval Cases.halfOlives 59                     -- ["אין שישים לבטלו"]
#eval Cases.halfOlives 60                     -- ["יש שישים לבטלו"]
#check Cases.sixty_rescale
#check every_seif_has_reading
#check every_seif_has_rule
#check reference_only
```

הכמויות נמדדות במספרים טבעיים וביחידות הרשומות בשם העובדה. החישוב ב־`Cases.parts` מניח ששתי הכמויות באותה יחידה. המשפט `sixty_rescale` מוכיח שכפל שתי הכמויות באותו מספר שלם חיובי שומר על ההשוואה לשישים.

### בירור לפי המפרשים

[ההשוואה לפי ממצא](results/consistency/yd/competition.md) כוללת 72 קריאות מ־67 מראי מקום, לכל אחד מ־27 הזוגות ולשני פערי הכיסוי. בשישה זוגות נמצאה לפחות קריאה אחת שמשאירה תשובה יחידה בכל חיתוך התנאים. ב[רנ״ב ו׳](results/consistency/yd/competition.md#yd-252-6-4-5) יש סייג מפורש בערוך השולחן. בחמשת הזוגות האחרים התוצאה נשענת על הסקה, ובכלל זה השוואה לשיטת הרמב״ם במקום יישוב שתי ההגהות בקנ״ג ג׳.

ב[ל״ז ג׳](results/consistency/yd/competition.md#yd-37-3) יש מחלוקת במלאות רוח. ב[צ״ח ב׳](results/consistency/yd/competition.md#yd-98-2) שתי הקריאות מתכנסות באיסור תורה כשמסופק אם היה שישים. שני המקרים המצומצמים אינם מכסים את מלוא הפערים. [סריקת היסוד](results/consistency/yd/README.md) נשמרת בנפרד.

```sh
python3 tools/yoreh_commentary.py 246 14 1 5
python3 tools/yoreh_commentary.py 37 3
lake build ShulchanAruch.Yoreh.ComparisonCases
```

### עיון נוסף בתשובות

[בירור 15 הזוגות ושני הפערים](results/consistency/yd/refinements.md) מוסיף 60 קריאות מ־70 מראי מקום. לכל זוג נבדקו כל תנאי החפיפה וגם תרחיש מצומצם. ב[שס״ז ד׳](results/consistency/yd/refinements.md#yd-367-4-3-8) וב[שפ״א ב׳](results/consistency/yd/refinements.md#yd-381-2-1-2) נמצאה הסקה שנותנת תשובה יחידה בכל החיתוך. בשס״ז ד׳ קריאה אחרת מובילה בכיוון ההפוך במקרה של טלית קטן. בתשעה זוגות אחרים ההסקה מספיקה רק בתרחיש המצומצם. בשניים מצאנו רק הגבלה של תחולת אחת השורות ובשני זוגות נוספים לא נמצאה הכרעה. אין כאן פסק על המקרים המשולבים.

למשל, [תשעת הצירופים ברמ״ו י״ד](results/consistency/yd/refinements.md#yd-246-14-1-2) מבחינים בין צורך מעשי דחוף לבין שאלה שאפשר לדחות. בתשובות נודע ביהודה נזכרים גם שואל העומד לצאת לדרך ודברי אגדה שיש להם נפקות לדין. בשני פערי הכיסוי נבדקו עובדות נוספות ונשמרה דוגמה שעדיין אין עליה תשובה.

```sh
python3 tools/yoreh_refinements.py 246 14 1 2
python3 tools/yoreh_refinements.py 98 2
lake build ShulchanAruch.Yoreh.RefinementCases
```

## אורח חיים ב־Lean

בכל 697 הסימנים ו־4,171 הסעיפים אפשר לפתוח את [טבלת הקריאות](results/details/README.md), לעיין במקור של כל שורה ולעבור ישירות להגדרה ב־Lean. המספור מציין את הסעיף ואת השורה בתוכו. הסיווג לגוף ולהגהה הוא הצעת זיהוי של העורכים.

| מה תועד | שורות |
|---|---:|
| קריאות עם תנאי מפורש אחד או יותר | 12,089 |
| הוראות וקריאות בהקשר המקומי של הסעיף, בלי תנאי קלט | 5,363 |
| טעמים, הגדרות, דוגמאות והפניות לעיון בלבד | 5,016 |
| **סך הכול** | **22,468** |

מתוך 17,452 הקריאות בשתי הקבוצות הראשונות, 1,376 מסומנות כדעות, 1,209 כחריגים ו־910 כמנהגים. ב־3,381 סעיפים יש יותר מקריאה אחת בשתי הקבוצות האלה. בחמישה סעיפים יש הפניות או הגדרות בלבד. [קובץ המלאי](results/details/inventory.csv) מפרט את החלוקה לכל סעיף, כולל מספר המילים, מספר קטעי המקור השונים ומיקום ההגדרה בקוד.

### איך בודקים מקרה

```sh
lake build ShulchanAruch.Research.Interpretations
lake env lean --run Details.lean 301 8
lake env lean --run Details.lean 301 8 --matches 'יצא במחט תחובה=כן' 'נקובה=כן'
lake env lean --run Details.lean 55 22 --matches 'ימים נוראים=כן' 'חסרים למניין=3' 'מנהג קבוע ומפורסם לכוף=לא'
lake env lean --run Details.lean 31 2 --gloss 'חול המועד=כן' 'בבית הכנסת=כן'
lake env lean --run Details.lean 489 1 --matches 'יום לעומר=36'
lake env lean --run Details.lean 671 2 --body --matches 'לילה=3'
```

הזינו תחילה סימן וסעיף בלבד כדי לראות את השמות המדויקים של העובדות. לכל שם אפשר לתת ערך אחד, `כן`, `לא`, מספר טבעי או `?`. אפשר גם להשתמש ב־`yes` וב־`no`. השמטת שם משאירה את ערכו לא ידוע. `+` מציין צירוף תנאים, `~` מציין חלופות ו־`!` שולל את **כל** החלופות בקבוצה. ההוראות `--body` ו־`--gloss` מסננות לפי שכבה.

ב־`Details.lean` מופיע הקידוד המתוקן. להצגת 220 השורות שהושארו מחוץ לסריקה הוסיפו `--include-quarantined`. השיוך מסומן בנפרד. נוסח המהדורה נשאר שלם. [הסינון הראשוני](results/consistency/oc/screen.md) וטבלאות הפירוק נשמרו להשוואה.

ברירת המחדל מציגה גם הסברים, תנאים שנכשלו, מידע חסר וקריאות שתלויות בהקשר. `--matches` מציג רק תוצאות שהתנאים המפורשים שלהן התקיימו. גם כשמתקבלות כמה תוצאות סותרות, כל תוצאה שומרת על מקורה ועל סוגה.

* [ש״א ח׳](results/details/From281.md#סימן-301) מסתיים במילים ״וי״א בהיפך״. ביציאה במחט נקובה מתקבלים ״חייב״ בגוף הדין ו״פטור״ בדעה הנוספת. במחט שאינה נקובה התוצאות מתחלפות. בלי מידע על הנקב לא נובעת מסקנה בשאלת החיוב.
* [נ״ה כ״ב](results/details/From041.md#סימן-55) מבחין בין אחד או שניים שחסרים למניין ובין שלושה או ארבעה. כשחסרים שלושה בימים הנוראים, בודקים גם את המנהג המקומי. במצב זה, חוסר מידע על המנהג משאיר את שני הענפים פתוחים.
* [שכ״ח י״ז](results/details/From321.md#סימן-328) מציג ארבע שיטות ובנפרד את ההכרעה שבטקסט. [מקרי הבדיקה](ShulchanAruch/Orach/DetailCases.lean) משנים את נתוני המקרה ובודקים אילו דעות ואיזו הכרעה חלות לפי המודל.
* [תפ״ט א׳](results/details/From481.md#סימן-489) נותן דוגמאות לספירת הימים והשבועות. [החישוב ב־Lean](ShulchanAruch/Orach/Omer.lean) מחזיר את מספר השבועות השלמים והימים הנוספים בטווח 1–49 ומוכיח שסכומם בימים הוא המספר שהוזן.

```lean
import ShulchanAruch.Research.Interpretations
open ShulchanAruch.Orach ShulchanAruch.Orach.Detail

def facts : Facts := [("יצא במחט תחובה", .yes), ("נקובה", .no)]
#eval (triggered (atSeif 301 8) none facts).map fun c => (c.layer, c.role, c.outcome)
#check Clause.match_iff
#check mem_select
#check no_trigger_without_facts
```

### מה נבדק ומה נותר לפרש

[המנוע](ShulchanAruch/Orach/Detail.lean) מוכיח ב־Lean את השקילות בין הצלחת הבדיקה לקיום התנאים שהוגדרו ב־`Prop`, את תנאי ההכללה בתוצאות ואת היעדר ההתאמות המותנות כשאין נתונים וקבוצות הבדיקה אינן ריקות. [הבדיקה מול ספריא](tools/check.py) משחזרת מתוך Lean את כל השורות ומשווה אותן ל[קובצי העריכה](rules/details) ולנוסח המקור. הכותרות נבדקות בנפרד. אפשר להצמיד כמה קריאות לאותן מילים.

**אפשר לבדוק שכל מילה קיבלה מקום בפירוק. שלמות הפרשנות ההלכתית עדיין פתוחה.** כמה מושגים ותנאים מורכבים מיוצגים כעובדה אחת בעברית. התוצאות הן נוסחים בעברית. אין הסקה אוטומטית מסעיף לסעיף, איחוד של ביטויים נרדפים או הכרעה כללית בין שיטות. שכבת הטקסט מבוססת על סימוני המהדורה וקריאת הקטע, ויש תוספות שאינן מזוהות בוודאות עם מחבר מסוים. הכללים נוסחו בסיוע בינה מלאכותית וטרם נבדקו בידי סמכות הלכתית. התיאורים הרפואיים וההיסטוריים מובאים למחקר הטקסט בלבד.

## תאימות לקריאות הראשונות

הממשק הוותיק `Orach.lean` ו[המפתח הראשון](results/orach/README.md) נשמרו כדי שאפשר יהיה לשחזר את הדוגמאות וההוכחות הקודמות. יש בהם 4,330 קריאות נבחרות, שמתוכן [הוכחת הכיסוי](ShulchanAruch/Orach/Coverage.lean) מוצאת לפחות אחת לכל כתובת. חלקן חופפות לפירוט החדש. הספירות של שני הממשקים נפרדות.

### הרצה

```sh
lake build ShulchanAruch.Research.Interpretations
lake env lean --run Orach.lean 126 4
lake env lean --run Orach.lean 126 4 2 yes yes
lake env lean --run Orach.lean 633 8 1 9
lake env lean --run Orach.lean 633 8 1 10
lake env lean --run Orach.lean 31 2 1 yes '?'
lake env lean --run Orach.lean 55 16 1 yes yes 9 1
lake env lean --run Orach.lean 55 16 2 yes yes 1 9
```

שני המספרים הראשונים מציינים סימן וסעיף. כדי לבדוק חלופה מוסיפים את מספרה ואת הערכים לפי סדר התנאים. עובדות מקבלות `yes` או `no`, כמויות מקבלות מספר שלם אי־שלילי ו־`'?'` מציין מידע חסר. הבדיקה חלה על החלופה שנבחרה בלבד. לדוגמה, גובה של תשעה טפחים מפעיל את כלל הפסילה בתרל״ג ח׳. בגובה עשרה הכלל הזה אינו חל, וכשרות הסוכה נשארת פתוחה.

### דוגמאות להסקה

[מקרי המבחן](ShulchanAruch/Orach/Cases.lean) משתמשים באותן רשומות כמו כלי ההרצה. בדוגמה מקכ״ו ד׳ שליח הציבור טעה בתפילתו בלחש. שינוי העובדה באילו ברכות טעה משנה את התוצאה. בל״א ב׳ מפרידים בין שיטת המחבר למנהג הרמ״א. בתפ״ט ח׳ מבחינים בין ספק מפורש אם דילג יום בספירה לבין חוסר מידע על המקרה.

ב[סימן נ״ה סעיף ט״ז](results/orach/From041.md#סימן-55) החצר הקטנה נפרצה במלואה אל הגדולה ובגדולה נותרו פסים משני הצדדים. אפשר לשנות את מספר האנשים בכל חצר ולבדוק יחד את שלוש החלוקות המפורשות בסעיף. רשימה ריקה מציינת שהקלט לא הפעיל אף אחת מהן.

```lean
import ShulchanAruch.Research.Interpretations
open ShulchanAruch.Orach

#eval Cases.leader (some .firstThree)  -- ["חוזר כדין יחיד"]
#eval Cases.leader (some .later)       -- ["סומך על החזרה"]
#eval Cases.leader none                -- []
#eval Cases.tefillin (some .rema)
#eval Cases.omer (some .doubtful)
#eval Cases.courtyards 9 1              -- ["מצטרפים"]
#eval Cases.courtyards 1 9              -- ["אין מצטרפים"]
#eval Cases.courtyards 5 5              -- ["אין מצטרפים"]
#eval Cases.courtyards 6 4              -- []
#eval Cases.chametzSearch (some true)   -- ["השוכר בודק"]
#eval Cases.chametzSearch (some false)  -- ["המשכיר בודק"]
#check every_seif_has_reading
#check every_seif_has_rule
#check reference_only
#check Cases.gap_threshold
#check Cases.small_dimensions_iff
#check conclusion_iff_holds
```

[המנוע](ShulchanAruch/Orach/Logic.lean) בודק צירוף תנאים בכל רשומה לחוד. כישלון של תנאי אינו מוכיח את ההפך. [המפרט הלוגי](ShulchanAruch/Orach/Semantics.lean) מגדיר ב־`Prop` מה פירוש התקיימות התנאים ומוכיח שקילות למימוש החישובי. ההוכחה עוסקת בתנאים שקודדו. היא אינה מאמתת את הפרשנות או מכריעה בין דעות. [הנחיות לעריכת הכללים](rules/README.md).

## בירור ההפניות

מתוך 15 הפניות שהכתובת שלהן חורגת מהטווח, **שתיים מוסברות במיפוי, לעשר יש נוסח חלופי עם יעד מתאים ושלוש עדיין פתוחות**. בכולן המספר שקראנו מופיע כך בייצוא למברג. [הדוח המפורט](results/README.md) מציג את העדים, ההשערות והסייגים לכל מקרה. המספרים המקוריים נשארו בטקסט ובמפתח הגולמי.

לדוגמה, בתקס״ה ב׳ מופיע רל״ד בייצוא ובנוסחים המשווים מופיע רצ״ד. אחרי בניית שכבת המחקר, `lake env lean --run ReadWithRefs.lean oc 565 2` מציג את הנוסח ואת הצעת התיקון בנפרד. `Cases.omissionDuringPrayer` בוחן במפורש את ההנחה שהכללים ברצ״ד ד׳–ה׳ חלים במקרה של שכחת עננו. ההדגמה מתארת את משמעות הבחירה ביעד הזה, בלי להוכיח מה היה הנוסח המקורי.

## מה בפנים

| חלק | קוד | טווח סימנים | סעיפים בטקסט | הפניות שפוענחו | מחוץ לטווח הגולמי |
|---|---|---|---:|---:|---:|
| [אורח חיים](ShulchanAruch/Books/OrachChayim) | `oc` | 1–697 | 4,171 | 428 | 2 |
| [יורה דעה](ShulchanAruch/Books/YorehDeah) | `yd` | 1–403 | 3,701 | 367 | 1 |
| [אבן העזר](ShulchanAruch/Books/EvenHaEzer) | `eh` | 1–178 | 1,830 | 223 | 5 |
| [חושן משפט](ShulchanAruch/Books/ChoshenMishpat) | `cm` | 1–427 | 3,692 | 620 | 7 |
| [סדר הגט](ShulchanAruch/Books/SederHaGet/From001.lean) | `get` | נספח | 101 | 1 | 0 |
| [סדר חליצה](ShulchanAruch/Books/SederHalitzah/From001.lean) | `halitzah` | נספח | 57 | 0 | 0 |
| **סך הכול** | | | **13,552** | **1,639** | **15** |

בגוף הספר יש 13,394 סעיפים. שני הנספחים לאבן העזר מוסיפים 158. ביורה דעה הכותרת של קס״ח כוללת גם את קס״ט. הכתובת 169 נשארה ריקה כדי לשמור על המספור המקורי.

## קריאה וחיפוש

נדרשת גרסת Lean המצוינת ב־`lean-toolchain`. כל נתוני המקור כלולים במאגר. אחרי התקנת Lean אין צורך ברשת או ב־Mathlib.

```sh
lake build
lake env lean --run Read.lean cm 306 1
lake env lean --run Read.lean oc 1 6
lake env lean --run Read.lean get 1
lake env lean --run Read.lean search 'טול את שלך והבא מעות'
```

פקודת הקריאה מקבלת חלק, סימן וסעיף. בנספחים מספיק מספר הסעיף. לצפייה גם בהפניות שפוענחו משתמשים ב־[ReadWithRefs.lean](ReadWithRefs.lean) אחרי בניית שכבת המחקר. שם ✓ מסמן כתובת קיימת ו־? מסמן כתובת מחוץ לטווח. אם הוצעה קריאה חלופית, היא מוצגת בשורה נפרדת.

אפשר גם לייבא את הספר ישירות לקובץ Lean.

```lean
import ShulchanAruch

open ShulchanAruch

#eval read? .cm 306 1
#eval Books.oc001.address
#eval Books.yd160.text.length

def exampleSource : Citation := ⟨.oc, 47, 13, by decide +kernel⟩
#eval readCitation exampleSource
#check resolves_iff_read
```

## מה נבדק

* [המפתח](ShulchanAruch/Index.lean) מייצג מספרי סעיפים בכל סימן. [ההוכחה הכללית](ShulchanAruch/Library.lean) קושרת בין המפתח לטקסט. לכל חלק ושני מספרים טבעיים, בדיקת הכתובת מצליחה אם ורק אם אפשר לקרוא את הסעיף מתוך כרך ה־Lean.
* [מחלץ ההפניות](tools/references.py) מזהה ניסוחים כגון ״לעיל״, ״לקמן״, ״וע״ל״ ושמות של חלקים. מתוך 1,639 מועמדות, 600 מציינות סעיף מסוים ו־189 מפנות לחלק אחר או מנספח לחלק. Lean בודק כל כתובת מקור ואת הרשימה המדויקת של ההפניות שאין להן יעד בטווח. [1,624 הכתובות שנמצאו ו־15 הנותרות](results/references.csv) מתועדות עם הקשר.
* איתור ההפניות חלקי. [2,237 מופעים נוספים של המילה ״סימן״ וקיצורה](results/unparsed.csv) נשארו מחוץ לבדיקה. חלקם מפנים לספרים אחרים ובחלקם המילה משמשת במשמעות אחרת, כמו סימן זיהוי של אבדה. בהפניה משורשרת ייתכן שרק היעד הראשון זוהה. כתובת קיימת אינה מבטיחה שהמחלץ זיהה את כוונת המחבר.
* `make check` מריץ את הבנייה, בדיקות הפענוח, [מקרי הקצה](Checks.lean) והשוואה בין כל הטקסטים ש־Lean מחזיר לבין חילוץ נפרד מקובצי המקור. הבדיקה כוללת את מיקום הביטוי בכל הפניה ואת הקריאות בכל החלקים הרשומים מול קובצי העריכה. `make generate` בונה מחדש את קובצי הטקסט, הכללים והדוחות.

## ההשוואה לדין הישראלי

השיטה מבוססת על הרעיון של [ספר החוקים ב־Lean](https://github.com/matanpaul/lean-israel-law).

[ניסוי האומנים](ShulchanAruch/Artisan.lean) משלב את חושן משפט ש״ו א׳, ש״ג ב׳ ורצ״א א׳. בדוגמת גניבה רגילה, שינוי סדר הדרישה לתשלום ולמסירת החפץ משנה את סוג השומר. המודל מבחין בין פשיעה, קיום השבועה הנדרשת ושאלה שנותרה פתוחה. הוא כולל גם השוואה מצומצמת לדין הישראלי, בהנחות המפורטות [במקורות](SOURCES.md). [דוגמה נוספת](ShulchanAruch/Foundations.lean) בוחנת את תנאי הפנייה לעקרונות המשפט העברי ומורשת ישראל.

זהו מאגר מחקר. אין להסיק מהבדיקות פסק הלכה או הכרעה משפטית.
