# בדיקה חוזרת של החפיפות ושל פערי הכיסוי

זהו ניסוי מחקרי. ההוראות המיוחסות למפרשים וההסקות של העורכים נבדקות בנפרד מנוסח השולחן ערוך.

מתוך עשרת הזוגות שנותרו ב[השוואת הפירושים](competition.md), ב־5 יש כעת תשובה אחת למעשה לכל קלט בתחום הבסיס לפי ההנחות החדשות. שלושה מהם בתר״מ א, ושניים בצ׳ יב ובת״ק ג. מדובר בהסקות פרשניות. הבדיקה משאירה את הסריקה ואת הניסוי הקודם ללא שינוי.

נבדקו גם 6 קריאות שבהן נותר פער, בחמישה זוגות. בכל אחת מהן נותרו קלטים ללא הכרעה באותה שאלה. יש תשובות לחלק מהמקרים והפניות לשאלות אחרות. נותרו גם ספקות וחוסרים בעובדות.

[טבלת התנאים](../../../rules/commentary/refinements.tsv) · [בדיקות Lean](../../../ShulchanAruch/Consistency/RefinementCases.lean) · [קלטים לדוגמה](refinements.jsonl) · [כל צירופי תר״מ א בחפיפה](sukkah.jsonl)

## תר״מ א · ישיבה בסוכה

שורה 1 עוסקת בפטור, שורה 2 בחיוב מספק ושורה 3 בחיוב מצד החירות. הקידוד הקודם בדק כל זוג לבדו והשאיר את התשובה השלישית בתוקף. כעת מחילים על כל תשובה את כל ההשוואות הנוגעות לה באותו קלט. כל מסלול נבחן בנפרד לפי כף החיים ולפי שולחן ערוך הרב.

* פטור מחמת קטנות או נקבה ודאית נשמר. עבדות פוטרת אם אין צד חירות. לא הוספנו אילוץ המוציא את חצי העבד מתחום העבדות הכללי.
* כשאין פטור עצמאי, שתי לשונות החיוב דורשות ישיבה. צד החירות נשמר כטעם נוסף גם כשהחיוב מספק. חיוב סתמי אינו הוכחה לוודאות.
* דוגמה מבחינה היא גדול שמינו בספק וחציו עבד. בקריאה לפי כף החיים נשארות שורות 2 ו־3, ובקריאה לפי שולחן ערוך הרב רק שורה 2. בשתיהן נדרשת ישיבה והספק נשמר. אצל קטן באותם תנאים נשמר הפטור מן התורה.

| חיתוך השורות | פטור מן התורה | ישיבה מספק | ישיבה בחיוב סתמי | סך הכול |
|---|---:|---:|---:|---:|
| 1–2 | 5 | 1 | 0 | 6 |
| 1–3 | 8 | 1 | 1 | 10 |
| 2–3 | 2 | 2 | 0 | 4 |
| כל השלוש | 2 | 1 | 0 | 3 |
| איחוד ללא כפילות | 11 | 2 | 1 | 14 |

החיתוך המשולש נכלל בכל אחת משורות הזוגות. סופרים השמות של תוויות, לא אנשים. התוצאות זהות בתנאי הניסוי הקודם. [בדיקת Lean](../../../ShulchanAruch/Consistency/Refinement.lean) משווה את פעולת שני המודלים לכל 32 ההשמות לפני סינון. נקבה ודאית וספק מין יחד מוחרגים כבר במודל הקודם. אין החלטה למי שאינו נכלל באף שורה.

השילוב של מעמד חלקי עם ספק הוא הסקה שלנו. חיוב חינוך לפי סעיף ב מצריך בירור נפרד של גילו של הקטן ומידת תלותו באמו. גם הברכה אינה נלמדת ישירות מחיוב הישיבה. כף החיים מביא מחלוקת בברכה, והמשנה ברורה ושולחן ערוך הרב דנים ברשות לברך.

[Kaf HaChayim on Shulchan Arukh, Orach Chayim 640:1:1](https://www.sefaria.org/Kaf_HaChayim_on_Shulchan_Arukh,_Orach_Chayim.640.1.1) · [Kaf HaChayim on Shulchan Arukh, Orach Chayim 640:2:1](https://www.sefaria.org/Kaf_HaChayim_on_Shulchan_Arukh,_Orach_Chayim.640.2.1) · [Kaf HaChayim on Shulchan Arukh, Orach Chayim 640:3:1](https://www.sefaria.org/Kaf_HaChayim_on_Shulchan_Arukh,_Orach_Chayim.640.3.1) · [Kaf HaChayim on Shulchan Arukh, Orach Chayim 640:7:1](https://www.sefaria.org/Kaf_HaChayim_on_Shulchan_Arukh,_Orach_Chayim.640.7.1) · [Kaf HaChayim on Shulchan Arukh, Orach Chayim 640:8:1](https://www.sefaria.org/Kaf_HaChayim_on_Shulchan_Arukh,_Orach_Chayim.640.8.1) · [Shulchan Arukh HaRav, Orach Chayim 640:1](https://www.sefaria.org/Shulchan_Arukh_HaRav,_Orach_Chayim.640.1) · [Shulchan Arukh HaRav, Orach Chayim 640:2](https://www.sefaria.org/Shulchan_Arukh_HaRav,_Orach_Chayim.640.2) · [Shulchan Arukh HaRav, Orach Chayim 640:3](https://www.sefaria.org/Shulchan_Arukh_HaRav,_Orach_Chayim.640.3) · [Mishnah Berurah 640:3](https://www.sefaria.org/Mishnah_Berurah.640.3)

## יתר הזוגות

כל שורה בטבלה משווה את חיתוך התנאים בקידוד הבסיס לאותו חיתוך בצירוף תנאי הניסוי הקודם. תשובה מלאה יכולה להיות תלויה בהסקה. שאלה אחרת, מחלוקת או פרט חסר משאירים את השאלה המקורית פתוחה.

| סעיף · שורות · מסלול | תחום הבסיס | בתנאי הניסוי | מענה מלא בבסיס |
|---|---|---|---|
| 53.19 · 6–7 · pair | הסקה שלנו · פתוח | הסקה שלנו · פתוח | לא |
| 90.12 · 1–3 · pair | הסקה שלנו | הסקה שלנו | כן |
| 248.1 · 1–12 · pair | הסקה שלנו · פתוח | הסקה שלנו · פתוח | לא |
| 301.31 · 1–2 · pair | הוראה בפירוש המצוטט · הסקה שלנו · פתוח | הסקה שלנו · פתוח | לא |
| 326.3 · 7–8 · pair | הסקה שלנו · פתוח · שאלה אחרת | הסקה שלנו · פתוח | לא |
| 500.3 · 1–3 · pair | הוראה בפירוש המצוטט · הסקה שלנו | הוראה בפירוש המצוטט | כן |
| 574.5 · 1–2 · pair | הסקה שלנו · פתוח | הסקה שלנו · פתוח | לא |

מסלול pair בודק את הזוג כולו. mb מציין משנה ברורה וביאור הלכה, ma מגן אברהם ו־kaf כף החיים.

### 53.19 · 6–7 · pair

* **הסקה שלנו** · `!איבה הדדית ידועה מראש;!מנהג הקהל מאפשר מחאת יחיד;!יש חזן חלופי בלי תוספת לקופה` · כשהטעם נדחה וחסר אחד התנאים של איבה מבוררת, זכות יחיד תקפה או חלופה בלי תוספת לקופה, אין די בטענה כדי לעכב. אין דנים כאן בפסול ממש בחזן או בתשלום ההפרש בידי המוחה. [Mishnah Berurah 53:52](https://www.sefaria.org/Mishnah_Berurah.53.52) · [Mishnah Berurah 53:53](https://www.sefaria.org/Mishnah_Berurah.53.53) · [Mishnah Berurah 53:55](https://www.sefaria.org/Mishnah_Berurah.53.55) · [Mishnah Berurah 53:56](https://www.sefaria.org/Mishnah_Berurah.53.56) · [Arukh HaShulchan, Orach Chaim 53:21](https://www.sefaria.org/Arukh_HaShulchan,_Orach_Chaim.53.21)
* **פתוח** · `איבה הדדית ידועה מראש+מנהג הקהל מאפשר מחאת יחיד+יש חזן חלופי בלי תוספת לקופה` · אם איבה ידועה היא חריג עצמאי יש זכות מחאה. אם נדרש גם אישור טובי העיר אין זכות. המחלוקת על כוח היחיד בזמן הזה אינה מכריעה בדחייה מפורשת של הטעם. [Arukh HaShulchan, Orach Chaim 53:20](https://www.sefaria.org/Arukh_HaShulchan,_Orach_Chaim.53.20) · [Kaf HaChayim on Shulchan Arukh, Orach Chayim 53:86:1](https://www.sefaria.org/Kaf_HaChayim_on_Shulchan_Arukh,_Orach_Chayim.53.86.1) · [Magen Avraham 53:20](https://www.sefaria.org/Magen_Avraham.53.20)

### 90.12 · 1–3 · pair

* **הסקה שלנו** · כל החיתוך · הבדיקה על הריצה בחוץ בדרך למצווה, לרבות הליכה לבית כנסת לשם מצווה. הליקוט מתיר בפירוש ריצה למצווה אחרת. מעלת הריצה נלמדת מתחילת הסעיף. המשנה ברורה מדגים חזרה מהירה ולימוד. ריצה בתוך בית הכנסת שייכת לדין נפרד. [Mishnah Berurah 90:41](https://www.sefaria.org/Mishnah_Berurah.90.41) · [Mishnah Berurah 90:43](https://www.sefaria.org/Mishnah_Berurah.90.43) · [Magen Avraham 90:26](https://www.sefaria.org/Magen_Avraham.90.26) · [Arukh HaShulchan, Orach Chaim 90:16](https://www.sefaria.org/Arukh_HaShulchan,_Orach_Chaim.90.16) · [Kavod Beit HaKnesset 502 p.3](https://daf-yomi.com/Data/UploadedFiles/DY_Item/9348-sFile.pdf#page=3)

### 248.1 · 1–12 · pair

* **הסקה שלנו** · `תחולת המנהג נתבררה+המנהג חל גם על נסיעה זו` · קבלה מחייבת של הקהילה הקיפה גם את המטרה הנבדקת. דוגמת השוק בצידון ממחישה מנהג מסוים, גם אם סחורה נחשבת מצווה בדעה שבסעיף ד. [Arukh HaShulchan, Orach Chaim 248:9](https://www.sefaria.org/Arukh_HaShulchan,_Orach_Chaim.248.9) · [Rashi on Pesachim 50b:11:1](https://www.sefaria.org/Rashi_on_Pesachim.50b.11.1) · [Pesachim 50b:11](https://www.sefaria.org/Pesachim.50b.11)
* **הסקה שלנו** · `תחולת המנהג נתבררה+!המנהג חל גם על נסיעה זו` · אם המנהג חל על נסיעות רשות בלבד והנסיעה אכן למצווה, נשאר ההיתר מצד המטרה. התנאי עם הספן נבדק בנפרד. [Arukh HaShulchan, Orach Chaim 248:9](https://www.sefaria.org/Arukh_HaShulchan,_Orach_Chaim.248.9) · [Mishnah Berurah 248:2](https://www.sefaria.org/Mishnah_Berurah.248.2) · [Mishnah Berurah 248:4](https://www.sefaria.org/Mishnah_Berurah.248.4)
* **פתוח** · `!תחולת המנהג נתבררה` · עצם קיומו של מנהג מקומי אינו מלמד אם קיבלו אותו גם לגבי מצווה. דרוש מידע מקומי. [Arukh HaShulchan, Orach Chaim 248:9](https://www.sefaria.org/Arukh_HaShulchan,_Orach_Chaim.248.9)

### 301.31 · 1–2 · pair

* **הסקה שלנו** · `הקיפול בקצוות בלבד+הטלית מכסה את רוב הגוף כמלבוש` · בניסוי מייחסים משקל לכוונת הנוי הממשית שבשורה השנייה כשנותרה דרך לבישה. זה שילוב של קריאת הגר״א עם מבחן הכיסוי. אין הכרעה מפורשת בכוונה כפולה. [Biur Halacha 301:31:1](https://www.sefaria.org/Biur_Halacha.301.31.1) · [Shulchan Arukh HaRav, Orach Chayim 301:36](https://www.sefaria.org/Shulchan_Arukh_HaRav,_Orach_Chayim.301.36)
* **פתוח** · `הקיפול בקצוות בלבד+!הטלית מכסה את רוב הגוף כמלבוש` · היתר הנוי דורש בירור צורת הלבישה. אין להסיק מהעדר תנאי ההיתר לבדו חיוב חטאת. [Shulchan Arukh HaRav, Orach Chayim 301:36](https://www.sefaria.org/Shulchan_Arukh_HaRav,_Orach_Chayim.301.36)
* **הוראה בפירוש המצוטט** · `!הקיפול בקצוות בלבד+מקפל על כתפו+כל השוליים האחוריים על הכתף` · כל השוליים מאחור מונחים על הכתף. סעיף כט מחייב חטאת במקרה המתואר שם וממילא אין היתר. מצב זה אינו נכלל בניסוי המצומצם. [Mishnah Berurah 301:116](https://www.sefaria.org/Mishnah_Berurah.301.116)
* **פתוח** · `!הקיפול בקצוות בלבד+!מקפל על כתפו;!הקיפול בקצוות בלבד+!כל השוליים האחוריים על הכתף` · שלילת קיפול הקצוות בלבד אינה מספיקה. נדרשת צורת הקיפול, למשל כשאוחז בידו. מצב זה אינו נכלל בניסוי המצומצם. [Mishnah Berurah 301:116](https://www.sefaria.org/Mishnah_Berurah.301.116)

### 326.3 · 7–8 · pair

* **שאלה אחרת** · `!סילון סגור בלי ערבוב+עירוב ישיר מערב שבת` · עירוב ישיר שהתחיל מבעוד יום מותר לפי הקריאה הנבדקת ומוציא את המקרה משאלת סיווג החימום בסילון מוקף. רש״י מובא כחולק. מצב זה אינו נכלל בניסוי המצומצם. [Magen Avraham 326:4](https://www.sefaria.org/Magen_Avraham.326.4) · [Mishnah Berurah 326:13](https://www.sefaria.org/Mishnah_Berurah.326.13) · [Arukh HaShulchan, Orach Chaim 326:5](https://www.sefaria.org/Arukh_HaShulchan,_Orach_Chaim.326.5)
* **פתוח** · `!סילון סגור בלי ערבוב+!עירוב ישיר מערב שבת` · חסר מידע על אופן המגע בין המים. מצב זה אינו נכלל בניסוי המצומצם. [Magen Avraham 326:4](https://www.sefaria.org/Magen_Avraham.326.4)
* **הסקה שלנו** · `סילון סגור בלי ערבוב+המים נשארו בסילון הסתום מבעוד יום` · מבחינים בין דפנות הסילון לסגירת המוצא. כשחלים שני הדינים יחד, בניסוי דורשים עמידה בשניהם. דין שבת מונע גם שתייה ורחיצת ידיים. השוואת ההשלכות אינה הכרעה שמעמד יום טוב פקע. [Mishnah Berurah 326:14](https://www.sefaria.org/Mishnah_Berurah.326.14) · [Arukh HaShulchan, Orach Chaim 326:5](https://www.sefaria.org/Arukh_HaShulchan,_Orach_Chaim.326.5)
* **פתוח** · `סילון סגור בלי ערבוב+!המים נשארו בסילון הסתום מבעוד יום+זרימה מתחדשת מאליה` · ביאור הלכה מסתפק אם מים הנכנסים מאליהם בשבת נחשבים מוטמנים. [Biur Halacha 326:3:1](https://www.sefaria.org/Biur_Halacha.326.3.1)
* **פתוח** · `סילון סגור בלי ערבוב+!המים נשארו בסילון הסתום מבעוד יום+!זרימה מתחדשת מאליה` · אין די נתונים על מועד הכניסה ועל פעולת האדם. [Mishnah Berurah 326:14](https://www.sefaria.org/Mishnah_Berurah.326.14)

### 500.3 · 1–3 · pair

* **הוראה בפירוש המצוטט** · `קצב המוכר בשר` · ערוך השולחן מתנה את היתר חיתוך ההיכר בכך שאין כוונת תלייה. כאשר טבח עושה נקב לתלייה במכירה, כוונת זיהוי נוספת אינה עומדת בתנאי. [Arukh HaShulchan, Orach Chaim 500:9](https://www.sefaria.org/Arukh_HaShulchan,_Orach_Chaim.500.9)
* **הסקה שלנו** · `!קצב המוכר בשר` · קריאה מחמירה משלבת את האיסור הרחב שמביא המשנה ברורה עם הוצאת נקב לתלייה מהיתר הזיהוי. החלת השילוב מחוץ למכירה היא השערה. להלן נבדקת בנפרד שיטת רש״י. מצב זה אינו נכלל בניסוי המצומצם. [Mishnah Berurah 500:15](https://www.sefaria.org/Mishnah_Berurah.500.15) · [Arukh HaShulchan, Orach Chaim 500:9](https://www.sefaria.org/Arukh_HaShulchan,_Orach_Chaim.500.9)

### 574.5 · 1–2 · pair

* **פתוח** · `השתתפות חלקית או מעורבת` · כשמסייע בדרך אחת ונמנע מאחרת אין מדד משותף המכריע את שאלת הנחמה. [Arukh HaShulchan, Orach Chaim 574:4](https://www.sefaria.org/Arukh_HaShulchan,_Orach_Chaim.574.4) · [Kaf HaChayim on Shulchan Arukh, Orach Chayim 574:17:1](https://www.sefaria.org/Kaf_HaChayim_on_Shulchan_Arukh,_Orach_Chayim.574.17.1)
* **הסקה שלנו** · `!השתתפות חלקית או מעורבת+משתתף בפועל בצרת הציבור` · פרישה במקום בלבד אינה בהכרח פרישה מן הציבור. בניסוי, השתתפות ממשית באותה צרה שייכת להבטחה. [Bartenura on Pirkei Avot 2:4:3](https://www.sefaria.org/Bartenura_on_Pirkei_Avot.2.4.3) · [Kaf HaChayim on Shulchan Arukh, Orach Chayim 574:17:1](https://www.sefaria.org/Kaf_HaChayim_on_Shulchan_Arukh,_Orach_Chayim.574.17.1)
* **הסקה שלנו** · `!השתתפות חלקית או מעורבת+!משתתף בפועל בצרת הציבור+יכול להועיל לציבור` · מי שנמנע מהשתתפות אף שיכול לסייע נכלל באזהרה לפי המודל, גם כשהוא מצטער בלב. ההבחנה בין רגש למעשה היא הסקה. [Mishnah Berurah 574:13](https://www.sefaria.org/Mishnah_Berurah.574.13) · [Arukh HaShulchan, Orach Chaim 574:4](https://www.sefaria.org/Arukh_HaShulchan,_Orach_Chaim.574.4)
* **פתוח** · `!השתתפות חלקית או מעורבת+!משתתף בפועל בצרת הציבור+!יכול להועיל לציבור` · העדר יכולת מסיר את בסיס האזהרה. אין בו לבדו ראיה להבטחת הנחמה. מצב זה אינו נכלל בניסוי המצומצם. [Magen Avraham 574:6](https://www.sefaria.org/Magen_Avraham.574.6) · [Mishnah Berurah 574:13](https://www.sefaria.org/Mishnah_Berurah.574.13)

## פערים לפי פירוש

כאן נבדקים רק קלטים שבהם שתי התשובות וכל חלופה אחרת נשללו בקריאה הקודמת. השורות אינן משנות שום קלט שכבר קיבל תשובה. מחוץ לתחום משמעו שהניסוי הקודם לא כלל את קלטי הפער. היעדרם אינו תיקון של הפער. תקל״ז י נבדק כאן גם אם קריאה אחרת כבר פתרה את הזוג.

| סעיף · שורות · מסלול | תחום הבסיס | בתנאי הניסוי | מענה מלא בבסיס |
|---|---|---|---|
| 301.31 · 1–2 · mb | הוראה בפירוש המצוטט · פתוח | מחוץ לתחום | לא |
| 326.3 · 7–8 · ma | פתוח · שאלה אחרת | מחוץ לתחום | לא |
| 326.3 · 7–8 · mb | פתוח · שאלה אחרת | פתוח | לא |
| 500.3 · 1–3 · kaf | הוראה בפירוש המצוטט · מחלוקת · הסקה שלנו · פתוח | מחוץ לתחום | לא |
| 537.10 · 1–2 · mb | פתוח · שאלה אחרת | מחוץ לתחום | לא |
| 570.1 · 6–9 · mb | מחלוקת · פתוח · שאלה אחרת | מחלוקת · פתוח · שאלה אחרת | לא |

מסלול pair בודק את הזוג כולו. mb מציין משנה ברורה וביאור הלכה, ma מגן אברהם ו־kaf כף החיים.

### 301.31 · 1–2 · mb

* **הוראה בפירוש המצוטט** · `!הקיפול בקצוות בלבד+מקפל על כתפו+כל השוליים האחוריים על הכתף` · כל השוליים מאחור מונחים על הכתף. סעיף כט מחייב חטאת במקרה המתואר שם וממילא אין היתר. מצב זה אינו נכלל בניסוי המצומצם. [Mishnah Berurah 301:116](https://www.sefaria.org/Mishnah_Berurah.301.116)
* **פתוח** · `!הקיפול בקצוות בלבד+!מקפל על כתפו;!הקיפול בקצוות בלבד+!כל השוליים האחוריים על הכתף` · שלילת קיפול הקצוות בלבד אינה מספיקה. נדרשת צורת הקיפול, למשל כשאוחז בידו. מצב זה אינו נכלל בניסוי המצומצם. [Mishnah Berurah 301:116](https://www.sefaria.org/Mishnah_Berurah.301.116)

### 326.3 · 7–8 · ma

* **שאלה אחרת** · `!סילון סגור בלי ערבוב+עירוב ישיר מערב שבת` · עירוב ישיר שהתחיל מבעוד יום מותר לפי הקריאה הנבדקת ומוציא את המקרה משאלת סיווג החימום בסילון מוקף. רש״י מובא כחולק. מצב זה אינו נכלל בניסוי המצומצם. [Magen Avraham 326:4](https://www.sefaria.org/Magen_Avraham.326.4) · [Mishnah Berurah 326:13](https://www.sefaria.org/Mishnah_Berurah.326.13) · [Arukh HaShulchan, Orach Chaim 326:5](https://www.sefaria.org/Arukh_HaShulchan,_Orach_Chaim.326.5)
* **פתוח** · `!סילון סגור בלי ערבוב+!עירוב ישיר מערב שבת` · חסר מידע על אופן המגע בין המים. מצב זה אינו נכלל בניסוי המצומצם. [Magen Avraham 326:4](https://www.sefaria.org/Magen_Avraham.326.4)

### 326.3 · 7–8 · mb

* **שאלה אחרת** · `!סילון סגור בלי ערבוב+עירוב ישיר מערב שבת` · עירוב ישיר שהתחיל מבעוד יום מותר לפי הקריאה הנבדקת ומוציא את המקרה משאלת סיווג החימום בסילון מוקף. רש״י מובא כחולק. מצב זה אינו נכלל בניסוי המצומצם. [Magen Avraham 326:4](https://www.sefaria.org/Magen_Avraham.326.4) · [Mishnah Berurah 326:13](https://www.sefaria.org/Mishnah_Berurah.326.13) · [Arukh HaShulchan, Orach Chaim 326:5](https://www.sefaria.org/Arukh_HaShulchan,_Orach_Chaim.326.5)
* **פתוח** · `!סילון סגור בלי ערבוב+!עירוב ישיר מערב שבת` · חסר מידע על אופן המגע בין המים. מצב זה אינו נכלל בניסוי המצומצם. [Magen Avraham 326:4](https://www.sefaria.org/Magen_Avraham.326.4)
* **פתוח** · `סילון סגור בלי ערבוב+!המים נשארו בסילון הסתום מבעוד יום+זרימה מתחדשת מאליה` · ביאור הלכה מסתפק אם מים הנכנסים מאליהם בשבת נחשבים מוטמנים. [Biur Halacha 326:3:1](https://www.sefaria.org/Biur_Halacha.326.3.1)
* **פתוח** · `סילון סגור בלי ערבוב+!המים נשארו בסילון הסתום מבעוד יום+!זרימה מתחדשת מאליה` · אין די נתונים על מועד הכניסה ועל פעולת האדם. [Mishnah Berurah 326:14](https://www.sefaria.org/Mishnah_Berurah.326.14)

### 500.3 · 1–3 · kaf

* **הוראה בפירוש המצוטט** · `סימון בציורים` · ציור מכוון אסור מצד הציור גם אם יש היתר תלייה בבית. הדיון באותיות אינו מתיר את הציור הנוסף. מצב זה אינו נכלל בניסוי המצומצם. [Kaf HaChayim on Shulchan Arukh, Orach Chayim 500:33:1](https://www.sefaria.org/Kaf_HaChayim_on_Shulchan_Arukh,_Orach_Chayim.500.33.1) · [Mishnah Berurah 500:17](https://www.sefaria.org/Mishnah_Berurah.500.17)
* **מחלוקת** · `!סימון בציורים+סימון באותיות` · נמסרו איסור כתיבה והיתר מסוים לציון פרטי השחיטה בתנאים מיוחדים. יש לברר את נסיבות הסימון. מצב זה אינו נכלל בניסוי המצומצם. [Kaf HaChayim on Shulchan Arukh, Orach Chayim 500:37:1](https://www.sefaria.org/Kaf_HaChayim_on_Shulchan_Arukh,_Orach_Chayim.500.37.1) · [Mishnah Berurah 500:17](https://www.sefaria.org/Mishnah_Berurah.500.17)
* **הסקה שלנו** · `!סימון באותיות~סימון בציורים+בעל הבית בביתו בנקב פשוט` · לפי קריאת רש״י המובאת בכף החיים יש היתר תלייה ביתית. החלתו בנקב רגיל שיש לו גם תכלית סימון היא הסקה. מצב זה אינו נכלל בניסוי המצומצם. [Kaf HaChayim on Shulchan Arukh, Orach Chayim 500:34:1](https://www.sefaria.org/Kaf_HaChayim_on_Shulchan_Arukh,_Orach_Chayim.500.34.1) · [Kaf HaChayim on Shulchan Arukh, Orach Chayim 500:35:1](https://www.sefaria.org/Kaf_HaChayim_on_Shulchan_Arukh,_Orach_Chayim.500.35.1)
* **פתוח** · `!סימון באותיות~סימון בציורים+!בעל הבית בביתו בנקב פשוט` · העדר קצב מוכר אינו מוכיח שמדובר בבעל הבית בביתו. מצב זה אינו נכלל בניסוי המצומצם. [Kaf HaChayim on Shulchan Arukh, Orach Chayim 500:34:1](https://www.sefaria.org/Kaf_HaChayim_on_Shulchan_Arukh,_Orach_Chayim.500.34.1)

### 537.10 · 1–2 · mb

* **שאלה אחרת** · `טוען אחר המעשה שנתכוון להיתר` · לפי הריטב״א המובא כאן אין קונסים בדיעבד כשטוען לכוונת היתר. השאלה כעת היא קנס. אין מכאן היתר ללקט מלכתחילה. כאשר ידועות שתי הכוונות, גם שאלת הקנס אינה מוכרעת במפורש. מצב זה אינו נכלל בניסוי המצומצם. [Mishnah Berurah 537:31](https://www.sefaria.org/Mishnah_Berurah.537.31)
* **פתוח** · `!טוען אחר המעשה שנתכוון להיתר` · אין הוראה על קנס בלי הטענה. אין להסיק קנס משלילת התנאי. מצב זה אינו נכלל בניסוי המצומצם. [Mishnah Berurah 537:31](https://www.sefaria.org/Mishnah_Berurah.537.31)

### 570.1 · 6–9 · mb

* **שאלה אחרת** · `קבלה רגילה מפורשת+!לשון הרי עלי להתענות` · קבלה רגילה בלשון הריני בתענית אינה מחילה את החיוב על היום הזה ואין צורך בהתרה. הסיווג המוקדם כנדר בשורה 6 היה מוטעה במקרה זה. חוזרים לשורה 1 ולא מכריעים לגבי נדר תקף. [Mishnah Berurah 570:2](https://www.sefaria.org/Mishnah_Berurah.570.2) · [Mishnah Berurah 570:3](https://www.sefaria.org/Mishnah_Berurah.570.3) · [Mishnah Berurah 570:4](https://www.sefaria.org/Mishnah_Berurah.570.4) · [Magen Avraham 570:2](https://www.sefaria.org/Magen_Avraham.570.2)
* **מחלוקת** · `!קבלה רגילה מפורשת+לשון הרי עלי להתענות` · ערוך השולחן מסווג הרי עלי להתענות כקבלה. כף החיים מביא גם את הקריאה המחמירה וחושש לה. זו מחלוקת על לשון הקבלה לפני שבוחנים שבת חנוכה. [Arukh HaShulchan, Orach Chaim 570:2](https://www.sefaria.org/Arukh_HaShulchan,_Orach_Chaim.570.2) · [Kaf HaChayim on Shulchan Arukh, Orach Chayim 570:2:1](https://www.sefaria.org/Kaf_HaChayim_on_Shulchan_Arukh,_Orach_Chayim.570.2.1) · [Kaf HaChayim on Shulchan Arukh, Orach Chayim 570:8:1](https://www.sefaria.org/Kaf_HaChayim_on_Shulchan_Arukh,_Orach_Chayim.570.8.1)
* **פתוח** · `!קבלה רגילה מפורשת~לשון הרי עלי להתענות` · שלילת איסור האכילה לבדה אינה מזהה את הנוסח. יש לברר מה אמר. [Mishnah Berurah 570:3](https://www.sefaria.org/Mishnah_Berurah.570.3) · [Mishnah Berurah 570:4](https://www.sefaria.org/Mishnah_Berurah.570.4)
* **פתוח** · `קבלה רגילה מפורשת+לשון הרי עלי להתענות` · שני הסיווגים נמסרו יחד. צריך לחזור לנוסח הקבלה ולא להכריע לפי סדר הכללים. [Mishnah Berurah 570:3](https://www.sefaria.org/Mishnah_Berurah.570.3) · [Mishnah Berurah 570:4](https://www.sefaria.org/Mishnah_Berurah.570.4)
