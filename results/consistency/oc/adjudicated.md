# Individual review of the Orach Chaim quarantine

Only the edition reader gives the normalized text. All rules here are editorial. M and G indicate a proposed body or gloss attribution in this edition. Typography alone cannot identify the author of a printed addition.

[Decisions and reasons](decisions.md) · [Machine-readable changes](decisions.jsonl) · [Lean results](adjudicated.jsonl) · [Input ledger](../../../rules/quarantine/oc.tsv)

| Original flags | Count | Treatment in the reviewed model |
|---|---:|---|
| Corrected | 163 | Replace the reading or its logical tests |
| Retained | 161 | Keep the existing reading |
| Context-dependent | 205 | Inspect separately, excluded from the scan |
| Uncertain | 15 | Withhold attribution and exclude from the scan |

Another 14 related rows outside the initial screen were corrected. The old rules remain available for reproduction. The reviewed scan uses the same declared coverage questions and exclusions, with no OC 640:1 priority assumption or commentary resolutions.

| Research model | Operational rows | Same-reading alerts | Declared gaps | Unanswered questions |
|---|---:|---:|---:|---:|
| [Before review](dimensions.md) | 17,452 | 41 | 3 | 17 |
| [All 544 withheld](screen.md) | 16,908 | 38 | 3 | 17 |
| After individual review | 17,232 | 44 | 3 | 17 |

40 alert pairs persist from the original model. A missing pair may simply have lost a testable row.

## Changes in alerts

* **New · OC 253:1 · 3/9** The witness marks the same food as both improving and deteriorating during further cooking.
* **New · OC 425:1 · 12/15** The witness combines the start of Av with one of the four special readings. The model has no calendar constraint.
* **New · OC 515:4 · 4/5** The witness applies both the Rosh Hashanah and diaspora festival branches to the same case.
* **New · OC 610:1 · 1/2** The witness assumes both a custom to light and a custom to refrain in the same place.
* **Withheld · OC 310:8 · 9/15** Row 9 combines the need for the location with other conditions from separate layers and is withheld. The pair is untestable.

These are witnesses in an encoding. An extra assumption excluding a combination of facts would be a separate interpretation. No such assumption was added here.

The [separate Lean test](../../../ReviewAssumptions.lean) excludes each new witness by assuming its two defining facts cannot coincide. For each pair the joint case becomes impossible while both individual rules remain feasible. The test does not establish the premise or turn it into a ruling.

## Coverage

**OC 345:10 has a wider gap.** Row 1 relies on the inserted word שלשה. With that row withheld, the uncovered inputs now include heights below three handbreadths as well as height nine without shoulder use. The [Lean check](../../../ReviewAssumptions.lean) tests both regions and verifies that they exhaust the gap in the declared domain. Counting questions alone conceals this change.

**Gaps in declared domains** (same identities as before)

* OC 55:22 · `main/compel_quorum`
* OC 345:10 · `main/raised_surface_domain`
* OC 345:11 · `main/pit_domain`

**Questions without a determinate answer** (same identities as before)

* OC 4:12 · `main/spirit`
* OC 4:13 · `main/wash`
* OC 4:14 · `main/wash`
* OC 4:15 · `main/wash`
* OC 9:4 · `main/mix`
* OC 15:5 · `main/fringe`
* OC 83:3 · `main/designation`
* OC 151:12 · `main/use`
* OC 159:15 · `main/immersion`
* OC 185:5 · `main/repeat`
* OC 263:8 · `main/separate_blessings`
* OC 303:18 · `main/women_ring`
* OC 308:51 · `main/move`
* OC 339:4 · `gloss/marriage`
* OC 404:1 · `main/limits`
* OC 562:8 · `main/single_acceptance`
* OC 632:4 · `main/combine`

## All current same-reading alerts

| Section | Rows | Reading and issue | Witness |
|---|---|---|---|
| 17:2 | 1, 10 | main/tzitzit | `{"עבד": true, "טומטום": true, "אשה ודאית": false, "אנדרוגינוס": true}` |
| 53:19 | 6, 7 | gloss/object | `{"יחיד": true, "טעם הגון לפי טובי העיר": false, "הסכים מתחילה": false, "הוא שונאו": true}` |
| 90:12 | 1, 3 | main/run | `{"לדבר מצווה": true, "לבית הכנסת": true, "כשיוצא מבית הכנסת": true}` |
| 111:1 | 7, 8 | gloss_opinion/join | `{"יום טוב": true, "חול": true, "בשבת": true}` |
| 161:2 | 3, 6 | main/obstruction | `{"צביעה רגילה לנוי": false, "מקפיד על החומר": false, "דיו לח": false, "דיו יבש": true}` |
| 161:2 | 1, 6 | main/obstruction | `{"צביעה רגילה לנוי": false, "מקפיד על החומר": false, "דיו לח": false, "דיו יבש": true}` |
| 161:2 | 2, 7 | main/obstruction | `{"מקפיד על החומר": true, "דרך בני אדם משתנה": true, "דיו לח": true}` |
| 204:7 | 1, 3 | main/blessing | `{"חנקתיה אומצא": true, "ושותה מים להעביר האומצא": true, "השותה מים לצמאו": true}` |
| 204:7 | 2, 4 | main/after | `{"חנקתיה אומצא": true, "ושותה מים להעביר האומצא": true, "השותה מים לצמאו": true}` |
| 204:12 | 3, 4 | main/additive | `{"עירב כדי ליתן טעם בתערובות": true, "כדי לצבוע התבשיל": true, "כדי ליתן ריח": true, "וכל דבר שמערבין אותו לדבק": true}` |
| 240:5 | 1, 2 | main/position | `{"שמשו שניהם כאחד": true, "הוא למטה והיא למעלה": true}` |
| 248:1 | 1, 12 | main/sail | `{"ערב שבת": true, "מנהג שלא להפליג בערב שבת": true, "הולך לדבר מצוה": true}` |
| 253:1 | 3, 9 | main/leave | `{"תנור": false, "קש": false, "קטם": false, "עצים": true, "נתבשל כל צרכו": true, "מצטמק ורע לו": true, "מצטמק ויפה לו": true, "כירה": true, "חתיכה חיה": false, "גרף": false, "גפת": true, "גבבא": false}` |
| 257:1 | 4, 6 | main/eat | `{"צונן שהתחמם": false, "מצטמק ויפה לו": true, "הטמין בדבר המוסיף הבל": true, "בעומד בחמימותו כשעה ראשונה": true}` |
| 264:2 | 3, 4 | main/mixed_wick | `{"נתכוין להקשות כדי שתעמוד": true, "נתכוין להעבות כדי להוסיף אורה": true, "כרך דבר שמדליקין בו על דבר שאין מדליקין בו": true}` |
| 264:2 | 1, 4 | main/mixed_wick | `{"נתכוין להקשות כדי שתעמוד": true, "נתכוין להעבות כדי להוסיף אורה": true, "כרך דבר שמדליקין בו על דבר שאין מדליקין בו": true}` |
| 274:1 | 4, 5 | gloss/loaf | `{"ליל שבת": true, "בליל י\"ט": true, "ביום השבת": false}` |
| 276:1 | 1, 4 | main/benefit | `{"עכו\"ם שהדליק את הנר": true, "לקטנים": false, "לצורך חולה ישראל": false, "לחולה": false, "הדליקו לצרכו": true, "בשביל ישראל": true}` |
| 276:1 | 1, 7 | main/benefit | `{"עכו\"ם שהדליק את הנר": true, "לקטנים": false, "לצורך חולה ישראל": false, "לחולה": false, "הדליק לעצמו": true, "בשביל ישראל": true}` |
| 298:6 | 1, 3 | main/bless | `{"עכו\"ם שהדליק מעכו\"ם": false, "עכו\"ם מישראל": true, "מוצאי שבת": true, "מוצאי יוה\"כ": true, "ישראל מעכו\"ם": true}` |
| 298:8 | 1, 2 | main/bless | `{"מוצאי שבת": true, "במוצאי יוה\"כ": true, "אור היוצא מהעצים והאבנים": true}` |
| 298:11 | 2, 5 | main/synagogue_lamp_blessing | `{"שמש אוכל שם": true, "נר בית הכנסת": true, "לבנה זורחת": false, "יש אדם חשוב": false}` |
| 301:13 | 2, 4 | main/cloth | `{"קושרתו כדי שלא יכאב לה הדם ולא תצטער": true, "סינר כעין מלבוש": false, "וכן אשה נדה שקושרת בגד לפניה שלא תתלכלך בדם נדותה": true}` |
| 301:31 | 1, 2 | main/folded_tallit | `{"קבצם להתנאות בה": true, "מקפל על כתפו": true, "מקפל בידו": true, "מקבץ למניעת קרע": true, "מקבץ למניעת לכלוך": true, "כמנהג אנשי המקום במלבושן": true, "טלית יריעה מרובעת": true, "היוצא מעוטף בטליתו": true}` |
| 316:2 | 1, 2 | main/catching_deer | `{"צד צבי": true, "סומא": true, "ישן": true, "חיגר": true, "חולה": true, "זקן": true}` |
| 326:3 | 7, 8 | main/heat | `{"שבת": true, "יום טוב": true, "המשיכו": true, "הביא סילון של מים מערב שבת": true, "הביא סילון של מים מערב יום טוב": true}` |
| 334:25 | 1, 2 | main/protest | `{"קטן שבא לכבות": true, "נכרי שבא לכבות": true}` |
| 357:1 | 3, 16 | main/pit | `{"שהיא סמוכה לרשות הרבים": true, "יש בחצר ארבע על ארבע אפי' הוא אריך וקטין": false, "ימות החמה": true, "חצר שפחותה מד' אמות על ד' אמות": true, "היא סמוכה לכרמלית": true, "בימות הגשמים בחצר כל שהוא": false}` |
| 358:9 | 1, 2 | main/residence | `{"שהוקף לדירה": true, "קרפף יותר מסאתים": true, "נזרע רובו": true, "ונטע רובו אילנות": true}` |
| 425:1 | 12, 15 | gloss/haftarah | `{"ראש חדש אב שחל להיות בשבת": true, "אירע ראש חדש בד' פרשיות": true}` |
| 500:3 | 1, 3 | main/pierce | `{"נקב בבשר בסכין לתלייה": true, "לעשות בו סימן": true}` |
| 515:4 | 4, 5 | gloss_decision/saturday | `{"ראש השנה": true, "פירות שאין צריכים הכנה": true, "בשני ימים טובים של גליות": true}` |
| 537:8 | 1, 2 | main/open | `{"פתיחת השדה כדי להשקותה": true, "עושה כדי לצוד דגים": true, "כדי לאוכלן במועד": true, "כגון שפותח למעלה מקום שיכנסו ולמטה מקום שיצאו": true}` |
| 537:9 | 1, 2 | main/level | `{"ניכר שמכוין כדי לדוש לצורך המועד": true, "כגון שמשווה כולה": true, "השוואת השדה לצורך חרישה": true}` |
| 537:10 | 1, 2 | main/collect | `{"ניכר שמכוין לצרכו שצריך לעצים": true, "ליקוט עצים כדי לייפות את השדה לחרישה": true, "כגון שנוטל הגדולים ומניח הקטנים": true}` |
| 554:25 | 1, 2 | main/joy | `{"כל האוכל ושות' בתשעה באב": true, "וכל המתאבל על ירושלים": true}` |
| 570:1 | 6, 9 | opinion/fast | `{"שבת": true, "ראש חודש": true, "פגעו בו חנוכה ופורים": true, "ערב יום הכיפורים": true, "יום טוב": true, "ולהרמב\"ם משקיבל עליו בלשון נדר": true, "התירו": false}` |
| 574:5 | 1, 2 | main/comfort | `{"כל הפורש מן הצבור": true, "וכל המצטער עמהם": true}` |
| 610:1 | 1, 2 | main/light | `{"שבת": false, "מקום שנוהגים להדליק נר בליל יום הכפורים": true, "מקום שנהגו שלא להדליק": true}` |
| 624:5 | 1, 6 | main/bless | `{"כגון לחולה": true, "ישראל שהדליק מעכו\"ם": true, "ומיהו אפילו אם הודלק ביום הכפורים": true, "הודלק בהיתר": true}` |
| 640:1 | 1, 2 | main/sukkah | `{"קטנים": true, "עבדים": true, "נשים": true, "טומטום ואנדרוגינוס": true}` |
| 640:1 | 1, 3 | main/sukkah | `{"קטנים": true, "עבדים": true, "נשים": true, "וכן מי שחציו עבד וחציו בן חורין": true}` |
| 671:5 | 3, 4 | main/location | `{"שעת הסכנה": false, "חצר": true, "היה דר בעליה": true, "הבית פתוח לר\"ה": false}` |
| 689:3 | 1, 3 | main/same | `{"טומטום": true, "ומי שחציו עבד": true, "אנדרוגינוס": true}` |
