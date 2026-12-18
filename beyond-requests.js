'use strict'
// These five focused questions retain a narrower point for source review.
const beyondRequests={
 "oc-339-2": [
  "Can a slope that keeps water inside the pool count as the required rim (gidudei) without a raised border?",
  "אם שיפוע עוצר את המים ואין שפה מוגבהת נפרדת, האם השיפוע עצמו נחשב גידודי?"
 ],
 "yd-190-28": [
  "In one continuous stain, what evidence allows a full gris for each of two visible crushed lice without double-counting the same blood?",
  "בכתם רצוף אחד, מה מאפשר לייחס גריס שלם לכל אחת משתי כינים מעוכות בלי לחשב אותו דם פעמיים?"
 ],
 "yd-201-71": [
  "Does the rule for contact in place apply to identified pools, or does the exception proposed for immovable places apply even when the deficient pool is known?",
  "האם מגע במקום הקביעות קובע גם במקוואות מזוהים, או שהסברה שהוצעה במקומות שאינם ניידים חלה גם כשידוע איזה מקווה חסר?"
 ],
 "yd-286-6": [
  "If the posts support the roof now and are intended to narrow the entrance only when a gate is installed, does that original design already count as partial closure?",
  "אם העמודים תומכים כעת בתקרה ונועדו לצמצם את הפתח רק כשיותקן שער, האם תכנון זה מתחילה כבר נחשב לסתימה הרצויה?"
 ],
 "yd-331-89": [
  "Does a person standing on a fixed rung share the status of a courtyard landing or that of the tree itself for tithes?",
  "לעניין מעשר, האם העומד על שלב בסולם קבוע דינו כעומד במרפסת החצר או כעומד על האילן עצמו?"
 ]
}

// A conditional inference can still benefit from a closer source.
const printQuestions={
 'oc-8-4':['Who discusses wearing one fringe in front and three behind on a tallit?','מי דן בטלית שציצית אחת שלה מלפנים ושלוש הציציות האחרות מאחור?'],
 'oc-32-23':['Find a source on erasing a narrow extra letter when ordinary spacing remains without further repair.','חפשו מקור למחיקת אות יתרה צרה כשנותר רווח רגיל בין האותיות בלי תיקון נוסף.'],
 'oc-54-3':['Who discusses announcing a lost item between Yishtabach and Yotzer as a mitzvah need?','מי דן בהכרזה על אבדה בין ישתבח ליוצר כצורך מצווה?'],
 'oc-114-9':['Who discusses sixty practice repetitions after ten days of saying the phrase in three daily prayers?','מי דן בשישים חזרות לתרגול אחרי עשרה ימים שבהם נאמר הנוסח בשלוש תפילות בכל יום?'],
 'oc-168-3':['Which source discusses separating both outer rolls when only the middle of three joined rolls was cut?','איזה מקור דן בהפרדת שתי הלחמניות החיצוניות כשרק האמצעית מבין שלוש לחמניות מחוברות נחתכה?'],
 'oc-170-15':['Who addresses returning a piece of bitten fruit to a shared serving dish?','מי מתייחס להחזרת פרי שנגסו בו אל קערה המשותפת לכל הסועדים?'],
 'oc-193-6':['Look for three groups of five each sending one diner to form a separate zimmun.','חפשו דיון בשלוש חבורות של חמישה סועדים שמכל אחת מהן פורש אחד לזימון נפרד.'],
 'oc-212-2':['Find another example of an edible base used solely to hold a confection.','חפשו דוגמה נוספת לבסיס אכיל שכל תפקידו לאפשר אחיזה במרקחת.'],
 'oc-259-2':['Who discusses permanent designation for disposable clay supports placed around a cooking pot?','מי דן בצורך לייחד לשימוש קבוע תומכי חרס חד־פעמיים המונחים סביב קדרה?'],
 'oc-303-12':['Find a discussion of ridicule and removal involving a conspicuous replacement tooth made from another material.','חפשו דיון בחשש ללעג ולהסרת שן תותבת העשויה מחומר בולט אחר.'],
 'oc-305-19':['Which source addresses rescuing an animal trapped in a dry pit where feeding it is impossible?','איזה מקור עוסק בחילוץ בהמה שנפלה לבור יבש ואי אפשר להאכיל אותה שם?'],
 'oc-314-8':['Look for a nutshell comparison involving a disposable wrapper around a different dried fruit.','חפשו השוואה לקליפת אגוז בעניין עטיפה חד־פעמית של פרי מיובש אחר.'],
 'oc-319-3':['Who discusses picking large pieces from all three foods in a mixture without separating the kinds?','מי דן בבחירת חתיכות גדולות מכל שלושת המינים שבתערובת בלי להפריד בין המינים?'],
 'oc-320-17':['Find a discussion of squeezing when an absorbent cleaning pad has a fixed handle.','חפשו דיון בחשש סחיטה בשימוש בכרית ניקוי סופגת בעלת ידית קבועה.'],
 'oc-323-6':['Which source addresses washing a jug used only for pouring drinks late on Shabbat?','איזה מקור דן בהדחת קנקן המשמש למזיגה בלבד לקראת סוף השבת?'],
 'oc-363-12':['Look for a source on distinguishing an alley post from an equally thick projection by color alone.','חפשו מקור להיכר באמצעות צבע בלבד בין לחי במבוי לבליטה באותו עובי.'],
 'oc-372-13':['Who counts the width of two narrow ladders joined by wooden rungs that support a foot?','מי דן במדידת הרוחב של שני סולמות צרים שחיברו ביניהם שלבי עץ שאפשר לדרוך עליהם?'],
 'oc-399-2':['Find a measurement example with the river eighty cubits away, specifying its width and the surveyor’s retreat.','חפשו דוגמה לנהר במרחק שמונים אמה המפרטת את רוחבו וכמה אמות המודד חוזר לאחור.'],
 'oc-409-3':['Which source extends the concern about snapping a reed to another soft, rooted stalk?','איזה מקור דן בחשש קטימה גם בגבעול רך אחר המחובר לקרקע?'],
 'oc-438-1':['Who discusses finding the full quantity in crumbs after an animal known to scatter them entered?','מי דן במציאת כל הכמות בפירורים לאחר כניסת בעל חיים שדרכו לפזר פירורי לחם?'],
 'oc-439-3':['Find a source applying the first view to eight loaves becoming seven under the same tying conditions.','חפשו מקור לדעה הראשונה כשמניחים שמונה כיכרות ומוצאים שבע באותם תנאי קשירה.'],
 'oc-442-8':['Who discusses sweeping together three pieces of chametz, each one third of an olive, in one house?','מי דן בצירוף שלוש חתיכות חמץ של שליש כזית כל אחת בזמן טאטוא בית אחד?'],
 'oc-451-14':['Find a source specifically addressing steam repeatedly condensing on a copper pot lid.','חפשו מקור הדן במפורש באדים המתעבים שוב ושוב על מכסה נחושת של קדרה.'],
 'oc-498-16':['Which source treats several baskets of earth stored together as a possible single reserve?','איזה מקור בוחן אם כמה קופות עפר שנשמרו יחד נחשבות למלאי אחד?'],
 'oc-510-8':['Who discusses how carrying exactly three wine jars by hand looks on a festival?','מי דן במראית העין של נשיאת שלושה כדי יין דווקא בידיים ביום טוב?'],
 'oc-539-3':['Find a festival trade discussion involving a local buyer about to leave for a long trip.','חפשו דיון במסחר בחול המועד עם קונה מקומי העומד לצאת לנסיעה ממושכת.'],
 'oc-587-2':['Who discusses entering a pit during a shofar blast while hearing the direct sound throughout?','מי דן בשומע הנכנס לבור באמצע תקיעת שופר ושומע קול שופר ישיר לכל אורכה?'],
 'oc-607-2':['Look for a confession other than Al Chet that everyone recites aloud in identical words.','חפשו דיון בווידוי אחר מלבד ״על חטא״ שכל הציבור אומר בקול בנוסח אחיד.'],
 'oc-634-4':['Which source compares a serving trolley outside the sukkah to the diner’s table?','איזה מקור משווה עגלת הגשה מחוץ לסוכה לשולחן שעליו סועדים?'],
 'oc-671-2':['Who discusses dividers separating each person’s Hanukkah lights on a single shared stand?','מי דן במחיצות המפרידות בין נרות החנוכה של בני הבית על גבי מעמד משותף?'],
 'oc-671-8':['Find a Hanukkah lighting discussion covering three entrances on two sides and visibility from each.','חפשו דיון בהדלקת נרות חנוכה בשלושה פתחים בשתי חזיתות ובאפשרות לראות את הנרות מכל פתח.'],
 'oc-690-18':['Who addresses two people reading separately after both missed the town’s public Megillah reading?','מי דן בשניים שהחמיצו את קריאת המגילה בציבור בעירם וכל אחד מהם קורא לבדו?'],
 'yd-58-8':['Find a source on a falling bird whose free wing was already too injured to fly.','חפשו מקור לנפילת עוף שכנפו האחת דבוקה וכנפו החופשית כבר הייתה פצועה מכדי לעוף.'],
 'yd-83-4':['Who assesses three matching fish pieces with one scale when a fourth piece does not fit?','מי דן בשלוש חתיכות דג מתאימות שרק על אחת מהן קשקש כשהרביעית אינה מתאימה?'],
 'yd-87-3':['Does any source discuss whether visible oats identify oat milk served with meat?','האם יש מקור שדן בשיבולת שועל גלויה כהיכר למשקה שיבולת שועל המוגש עם בשר?'],
 'yd-88-2':['Find a discussion of meat and dairy diners dipping bread into the same bowl of oil.','חפשו דיון בסועד האוכל בשר ובסועד האוכל חלב הטובלים לחם באותה קערת שמן.'],
 'yd-94-1':['Who applies the stricter metal spoon analysis to a ladle or tongs used in hot food?','מי בוחן את דעת המחמירים בכף מתכת גם במצקת או במלקחיים המשמשים במאכל חם?'],
 'yd-98-4':['Look for a discussion of measuring a metal fork when only its tips enter hot food.','חפשו דיון בשיעור הבליעה של מזלג מתכת שרק קצות שיניו נכנסו למאכל חם.'],
 'yd-115-1':['Who discusses supervising milking through a shutter the observer can open without warning?','מי דן בהשגחה על חליבה דרך תריס שהמשגיח יכול לפתוח ללא התראה?'],
 'yd-118-3':['Find a source on two separate marks made simultaneously in one action without a stamp.','חפשו מקור לשני סימנים נפרדים שנוצרו בבת אחת בפעולה אחת ללא חותמת.'],
 'yd-118-5':['Which source considers cheese substitution when a lower grade commands a higher local price?','איזה מקור בוחן חשש להחלפת גבינות כשהגבינה הפחות משובחת נמכרת במקום במחיר גבוה יותר?'],
 'yd-129-6':['Who considers an unexpected return to a distant wine warehouse given the known route on Shabbat?','מי דן באפשרות של חזרה פתאומית למחסן יין מרוחק בשבת כשדרך החזרה ידועה?'],
 'yd-134-13':['Find a source addressing mouth contact when ink is used exclusively with a large printing roller.','חפשו מקור לחשש מגע בפה כשהדיו משמש אך ורק לגליל דפוס גדול.'],
 'yd-136-1':['Who addresses temporary use during repairs of an oversized wine vessel other than a barrel?','מי דן בחשש לשימוש זמני בשעת תיקון של כלי יין גדול ומסורבל שאינו חבית?'],
 'yd-174-1':['Look for a local buyback custom affecting the original sale of property other than land.','חפשו דיון בהשפעת מנהג מקומי של רכישה חוזרת על המכר המקורי של נכס שאינו קרקע.'],
 'yd-198-34':['Which source discusses rushing immersion because of closing time despite complete privacy?','איזה מקור דן בטבילה בחיפזון מחמת שעת הסגירה גם כשיש פרטיות מלאה?'],
 'yd-201-55':['Who discusses joining eighteen and twenty-two se’ah with a third pool of drawn water alongside?','מי דן בחיבור שמונה עשרה ועשרים ושתיים סאה כשבצד מקווה שלישי של מים שאובים?'],
 'yd-201-68':['Find a source on attributing drawn water to the only full pool among three.','חפשו מקור לתליית נפילת מים שאובים במקווה המלא היחיד מבין שלושה מקוואות.'],
 'yd-216-7':['Which source distinguishes requiring two people’s consent in a vow from appointing two agents to sell?','איזה מקור מבחין בין שבועה למכור רק בהסכמת שני אנשים לבין מינוי שני שליחים למכור?'],
 'yd-221-5':['Who discusses a fixed divider separating portions in a shared bowl under a vow barring benefit?','מי דן במחיצה קבועה בין מנות בקערה משותפת כשאחד הסועדים מודר הנאה מחברו?'],
 'yd-228-21':['Find an example of five people each swearing with the other four in mind.','חפשו דוגמה לחמישה שנשבעו יחד וכל אחד נשבע על דעת ארבעת חבריו.'],
 'yd-239-14':['Who discusses repeating the same seven-day oath twice in a single day?','מי דן באדם שנשבע באותו יום פעמיים באותה לשון על תקופה של שבעה ימים?'],
 'yd-240-9':['Which source compares writing with a recorded tribute to a parent preserved beyond the first year?','איזה מקור משווה בין כתיבה להקלטת דברים לזכר הורה הנשמרת מעבר לשנה הראשונה?'],
 'yd-245-17':['Find another regular commitment discussed because it impairs a teacher’s ability to teach.','חפשו דוגמה למחויבות קבועה נוספת שנדונה בגלל פגיעתה ביכולתו של מלמד ללמד היטב.'],
 'yd-249-6':['Who discusses the level of charity involved in funding vocational training before a job is available?','מי דן במדרגת הצדקה של מימון הכשרה מקצועית עוד לפני שנמצאה משרה?'],
 'yd-251-12':['Look for three people paying equal charity fines in a circle without a promised return.','חפשו דיון בשלושה המשלמים קנסות שווים לצדקה זה לזה במעגל ללא הבטחת החזר.'],
 'yd-256-3':['Which source considers another communal fund whose collectors assess each contribution individually according to need?','איזה מקור דן בקרן ציבורית נוספת שגבאיה קובעים את הסכום לכל תורם בנפרד לפי הצורך?'],
 'yd-259-2':['Find a discussion of local custom governing synagogue furniture donated without express conditions.','חפשו דיון בכוחו של מנהג המקום לגבי ריהוט שנתרם לבית הכנסת בלי תנאי מפורש.'],
 'yd-280-2':['Who addresses replacing one worn Torah sheet with a matching spare from the original batch?','מי דן בהחלפת יריעה בלויה אחת בספר תורה ביריעה תואמת שנשמרה מאותה הכנה?'],
 'yd-295-4':['Which source tests another barrier material by whether roots can grow through it?','איזה מקור בוחן חומר חוצץ נוסף לפי יכולתם של השורשים לחדור דרכו?'],
 'yd-297-23':['Who discusses a single flax furrow where farmers routinely grow one furrow for harvest?','מי דן בתלם פשתן יחיד במקום שבו חקלאים נוהגים לזרוע תלם אחד לקציר?'],
 'yd-300-4':['Find a source about layered stockings when the inner stocking opens sideways and comes off independently.','חפשו מקור לגרביים זה על זה כשהגרב הפנימי נפתח לאורכו בצד וניתן להסרה בנפרד.'],
 'yd-331-117':['Which source considers a recipient’s written acknowledgment that produce is untithed and undertaking to tithe it?','איזה מקור דן במקבל שמאשר בכתב שהפירות לא עושרו ומתחייב לעשרם בעצמו?'],
 'yd-335-4':['Who considers a morning visitor who already knows how much worse the patient feels each evening?','מי דן בביקור חולים בבוקר כשהמבקר כבר יודע עד כמה מצבו של החולה מחמיר בערב?'],
 'yd-378-1':['Find a source on a colleague providing a mourner’s first meal in place of the neighbors.','חפשו מקור לסעודת הבראה שחבר לעבודה מביא לאבל במקום שכניו.'],
 'yd-380-21':['Who discusses two partners keeping a shared shop open while their third partner is in mourning?','מי דן בשני שותפים שממשיכים לפתוח את החנות המשותפת בזמן שהשותף השלישי באבל?'],
 'yd-400-1':['Look for a mourner whose absence from opening the ark every Shabbat would attract attention.','חפשו דיון באבל הרגיל לפתוח את ארון הקודש בכל שבת והיעדרו יורגש בציבור.'],
 "cm-97-2": [
  "If the only road makes a demand implausible but the borrower still feels ashamed, must the lender change the time of the walk home?",
  "אם ברור שהמלוה עובר בדרך היחידה לביתו ואינו בא לתבוע, אך הלוה עודנו נכלם, האם על המלוה לשנות את שעת חזרתו?"
 ],
 "cm-321-1": [
  "When a second canal irrigates only part of one leased field, does a source apply the gloss’s complete-loss test separately to the dry tract?",
  "כשתעלה שנייה משקה רק חלק משדה חכור אחד, האם יש מקור שבוחן את ההפסד הגמור שברמ״א בנפרד בחלקה היבשה?"
 ]
}
