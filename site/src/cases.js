// English glosses are scoped to the experiments. The Hebrew outcomes come from Lean.
const english={
 'אין מוכרין ספר תורה':'The scroll may not be sold','מוכרין ספר תורה':'The scroll may be sold',
 'אין יושבים לדון':'The court does not take up the claim','גומרים דינם':'The court finishes the case',
 'צריך להכיר את זהות הבעל ואשתו':'Both spouses must be identified','חריג לחובת ההיכרות':'The danger exception applies',
 'אין חולצין':'Do not perform halitzah','חולצין':'Halitzah may be performed',
 'לא יצא ידי חובתו':'Obligation unfulfilled','מתקיים תנאי הכוונה של שניהם':'Both meet the intent condition',
 'על טבילת כלי':'“On immersing a vessel”','על טבילת כלים':'“On immersing vessels”',
 'מצטרפים':'They count together', 'אין מצטרפים':'They do not count together',
 'פסולה':'The sukkah is invalid', 'חייב':'Liable', 'פטור':'Exempt',
 'סופר בשאר ימים בלא ברכה':'Continue counting without a blessing',
 'סופר בשאר ימים בברכה':'Continue counting with a blessing',
 'על השוכר לבדוק':'The tenant searches', 'על המשכיר לבדוק':'The landlord searches',
 'מותר':'The mixture is permitted', 'אסור':'The mixture is prohibited',
 'יש שישים לבטלו':'The sixtyfold threshold is met', 'אין שישים לבטלו':'Below the sixtyfold threshold',
 'יצא ידי מצה':'Matzah fulfilled', 'לא יצא ידי מרור':'Maror unfulfilled', 'לא יצא אף ידי מצה':'Matzah unfulfilled',
 'כופין':'Hiring can be required', 'אין כופין':'Hiring cannot be required',
 'מדליק נר אחד':'Light one candle','מדליק שניים':'Light two candles','מדליק שלושה':'Light three candles',
 'מדליק ארבעה':'Light four candles','מדליק חמישה':'Light five candles','מדליק שישה':'Light six candles',
 'מדליק שבעה':'Light seven candles','מדליק שמונה':'Light eight candles'
}
function descriptions(){
 const yes=t('Yes','כן'),no=t('No','לא'),unknown=t('Unknown','לא ידוע')
 const waiting=t('The missing fact leaves both branches open.','הנתון החסר משאיר את שני הענפים פתוחים.')
 return {
 scroll:{name:t('Selling a Torah scroll','מכירת ספר תורה'),initial:4,
 question:t('Can the scroll be sold for either of these purposes?', 'האם ניתן למכור ספר תורה לצורך אחת מהמטרות האלה?'),
 label:t('To study Torah?', 'ללימוד תורה?'),second:t('To marry?', 'לנישואין?'),options:[yes,no,unknown],
 note:(_,hit)=>hit?t('The model treats study and marriage as separate exceptions. Either one suffices.', 'במודל לימוד תורה ונישואין הם שני חריגים נפרדים. די באחד מהם.'):waiting},
 coin:{name:t('A claim below a perutah','פחות משווה פרוטה'),initial:0,
 question:t('The sum at stake is now less than one perutah. Can the court hear the case?', 'כעת הסכום שבמחלוקת קטן משווה פרוטה. האם בית הדין דן בו?'),
 label:t('Did the court start with at least a perutah?', 'האם בתחילת הדיון היה הסכום שווה פרוטה לפחות?'),options:[yes,no,unknown],
 note:(_,hit)=>hit?t('The threshold governs opening the case. The second clause concerns finishing a case already begun.', 'הסף נוגע לפתיחת הדיון. הסיפא עוסקת בגמר דין לאחר שנזקקו לו.'):waiting},
 scribe:{name:t('Identifying the couple','הכרת בני הזוג'),initial:1,
 question:t('When preparing a get, must those involved know the identities of the husband and wife?', 'בסידור גט, האם צריך להכיר את זהות הבעל ואשתו?'),
 label:t('Is this a time of danger?', 'האם זו שעת הסכנה?'),options:[yes,no,unknown],
 note:(_,hit)=>hit?t('The exception concerns identification alone. This experiment does not test the validity of a get.', 'החריג מתייחס לחובת ההיכרות בלבד. הניסוי אינו בוחן את כשרות הגט.'):waiting},
 dusk:{name:t('The time for halitzah','זמן החליצה'),initial:1,
 question:t('On an intermediate festival day, away from Shabbat and festival eves, does the time of day matter?', 'בחול המועד, שלא בשבת או בערב שבת ויום טוב, האם השעה משנה?'),
 label:t('Is it night?', 'האם לילה כעת?'),options:[yes,no,unknown],
 note:(_,hit)=>hit?t('The gloss includes the intermediate days of a festival. The night restriction still applies.', 'ההגהה מתירה בחול המועד. האיסור בלילה עדיין חל.'):waiting},
 shofar:{name:t('The shofar','כוונה בשופר'),initial:1,
 question:t('The listener hears the shofar. Whose intention matters for the mitzvah?', 'השומע שמע את קול השופר. כוונתו של מי נדרשת לקיום המצווה?'),
 label:t('Listener intends to fulfill the mitzvah?', 'השומע התכוון לצאת?'),second:t('Blower intends to include this listener?', 'התוקע התכוון להוציאו?'),options:[yes,no,unknown],
 note:([a,b],hit)=>!hit?(a===false&&b===false?t('The model tests a mismatch or shared intent. It has no separate rule here for two negative answers.','המודל בודק כוונה של אחד הצדדים בלבד או של שניהם יחד. אין כאן כלל נפרד לשתי תשובות שליליות.'):t('The match requires information about both people.','כדי למצוא התאמה דרוש מידע על הכוונה של שניהם.')):
 a&&b?t('The model establishes the condition of shared intent. Other requirements are outside this test.','המודל מאשר שהתקיים תנאי הכוונה של שניהם. שאר התנאים אינם נבדקים כאן.'):t('The passage considers each direction separately. Intent on just one side is insufficient.','הסעיף בוחן את שני המקרים בנפרד. כוונה של צד אחד בלבד אינה מספיקה.')},
 vessels:{name:t('Immersing vessels','טבילת כלים'),initial:2,
 question:t('How does the wording of the blessing change with the number of vessels?', 'כיצד משתנה נוסח הברכה לפי מספר הכלים?'),
 label:t('Vessels to immerse','מספר הכלים לטבילה'),
 note:([n])=>n===0?t('The passage starts with one vessel. Zero falls outside both clauses.','הסעיף מתחיל בכלי אחד. אף אחד משני התנאים אינו מתקיים באפס כלים.'):t('The wording is singular for one vessel and plural from two onward.','בכלי אחד הנוסח בלשון יחיד, ומשני כלים ואילך בלשון רבים.')},
 courts:{name:t('Two courtyards','שתי חצרות'),initial:8,
 question:t('Can ten people in two adjoining courtyards form a minyan?','האם עשרה אנשים בשתי חצרות סמוכות מצטרפים למניין?'),
 label:t('People in the large courtyard','מספר האנשים בחצר הגדולה'),
 note:([n],hit)=>hit?t('The passage explicitly gives this split of ten.','חלוקה זו מתוארת במפורש בסעיף.'):
 n>5?t('The reason mentions a majority. The model only covers the three explicit examples.','הטעם מזכיר רוב. המודל מכסה רק את שלוש החלוקות המפורשות.'):
 t('This split falls outside the three examples encoded here.','החלוקה הזו אינה אחת משלוש הדוגמאות שקודדו כאן.'),
 premise:t('The small courtyard opens across its full width. Two short walls remain on the larger side.','החצר הקטנה פתוחה במלוא רוחבה לגדולה. בחצר הגדולה נשארו פסים משני הצדדים.')},
 lights:{name:t('Hanukkah lights','נרות חנוכה'),initial:2,
 question:t('How many lights does the main text describe for each night?','כמה נרות מדליקים בכל לילה לפי גוף הסעיף?'),
 label:t('Night of Hanukkah','לילה בחנוכה'),
 note:()=>t('This count excludes the shamash. The gloss discusses a separate household custom.','הספירה אינה כוללת את השמש. ההגהה עוסקת בנפרד במנהג בני הבית.')},
 sukkah:{name:t('Sukkah height','גובה הסוכה'),initial:4,
 question:t('What changes when a sukkah reaches ten handbreadths?','מה משתנה כשהסוכה מגיעה לגובה עשרה טפחים?'),
 label:t('Height in handbreadths','גובה בטפחים'),
 note:(_,hit)=>hit?t('The height is below the minimum stated here.','הגובה נמוך מהשיעור המפורש כאן.'):
 t('The disqualifying condition no longer applies. This alone cannot establish validity.','תנאי הפסילה כבר אינו מתקיים. מכך בלבד אי אפשר להסיק שהסוכה כשרה.')},
 needle:{name:t('The needle','המחט'),initial:0,
 question:t('Someone went out on Shabbat with a needle pinned to a garment. Do the opinions agree?','אדם יצא בשבת במחט התחובה בבגדו. האם הדעות מסכימות?'),
 label:t('Does the needle have an eye?','האם המחט נקובה?'), options:[yes,no,unknown],
 note:(_,hit)=>hit?t('The second opinion reverses the first. Exemption from liability does not imply permission.','הדעה השנייה הופכת את הראשונה. פטור אינו בהכרח היתר.'):waiting},
 omer:{name:t('Counting the Omer','ספירת העומר'),initial:1,
 question:t('What if someone is unsure whether they missed a day of the Omer?','מה הדין כשאדם מסופק אם דילג על יום בספירת העומר?'),
 label:t('What is known about the omission?','מה ידוע על הדילוג?'),
 options:[t('Missed a day','דילג בוודאות'),t('In doubt','ספק דילוג'),t('No information','אין מידע')],
 note:([v])=>v===null?t('There is no information about what the person remembers.','אין מידע על מה שהאדם זוכר.'):v?
 t('The model treats “forgot to bless” as a missed count. That interpretation remains open to review.','המודל מפרש ״שכח לברך״ כדילוג על הספירה עצמה. פירוש זה טעון בדיקה.'):
 t('The person’s doubt is itself a fact expressed in the text.','הספק של האדם הוא נתון מפורש בסעיף.')},
 key:{name:t('The house key','מפתח הבית'),initial:0,
 question:t('A rental for the 14th of Nisan onward is binding. Who searches the house for chametz?','השכירות מי״ד בניסן ואילך כבר נקנתה. מי בודק את הבית מחמץ?'),
 label:t('Was the key handed over before the 14th?','האם נמסר המפתח לפני י״ד?'),options:[yes,no,unknown],
 note:(_,hit)=>hit?t('The time of the handover changes which party is named.','זמן מסירת המפתח קובע על מי חלה חובת הבדיקה.'):waiting},
 mixture:{name:t('Spilled mixture','תערובת שנשפכה'),initial:0,
 question:t('A mixture of like ingredients spilled and the amounts cannot be measured. What was known?','תערובת מין במינו נשפכה ואי אפשר לשער את הכמויות. מה היה ידוע?'),
 label:t('Was a permitted majority established?','האם נודע שרוב התערובת היתר?'),options:[yes,no,t('Unspecified','חסר מידע')],
 note:([v])=>v===null?t('A missing input differs from an explicit failure to establish a majority.','נתון חסר שונה מקביעה מפורשת שלא נודע שרובו היתר.'):
 t('This branch assumes a spill. The next seif discusses a mixture still present.','הענף מניח שהתערובת נשפכה. בסעיף הבא התערובת עדיין לפנינו.')},
 ratio:{name:t('One in sixty','ביטול בשישים'),initial:4,
 question:t('One prohibited half-olive measure is mixed with permitted material. When is the ratio sixty to one?','חצי זית איסור התערב בהיתר. מתי היחס מגיע לשישים כנגד אחד?'),
 label:t('Permitted half-olive measures','מספר חצאי זיתים של היתר'),
 note:()=>t('Each gold bead is one permitted measure. The copper bead represents the prohibited measure.','כל חרוז זהוב מייצג חצי זית היתר. חרוז הנחושת מייצג חצי זית איסור.')},
 matzah:{name:t('Matzah and maror','מצה ומרור'),initial:1,
 question:t('Someone swallowed matzah and maror together. Which obligations does this fulfill?','אדם בלע מצה ומרור יחד. אילו חובות קיים?'),
 label:t('Were they wrapped in fiber?','האם כרך אותם בסיב?'),options:[yes,no,unknown],
 note:([v])=>v===null?t('The answer for matzah still depends on the wrapping.','התשובה לגבי המצה עדיין תלויה בכריכה.'):
 t('The same action is assessed separately for each obligation.','המעשה נבחן בנפרד לכל אחת משתי החובות.')},
 minyan:{name:t('Short of a minyan','השלמת מניין'),initial:7,
 question:t('On the High Holidays, can a community require hiring people to complete a minyan?','האם בימים הנוראים אפשר לכוף את הציבור לשכור אנשים להשלמת מניין?'),
 label:t('People missing','חסרים למניין'),second:t('Established local custom to require hiring?','יש מנהג קבוע ומפורסם לכוף?'),options:[yes,no,unknown],
 note:([n,v])=>n<3?t('For one or two missing participants, the model does not require a custom.','כשחסר אחד או שניים המודל אינו דורש מנהג.'):
 n===5&&v!==false?t('The customary exception only names three or four.','החריג התלוי במנהג מזכיר רק שלושה או ארבעה.'):v===null?waiting:
 t('The custom determines which branch applies here.','המנהג קובע איזה ענף חל כאן.')}
 }
}


// Study paraphrases keyed to first word of each source span, separate from edition text.
const glosses={
 scroll:{1:'The text lists Torah study and marriage as exceptions to the ban on selling a Torah scroll.'},
 coin:{7:'The court does not open proceedings for less than one perutah.',15:'Once it has taken up a perutah claim it may finish even for less.'},
 scribe:{1:'Recognize the husband and wife, with an exception in a time of danger.'},
 dusk:{1:'Halitzah is excluded at night and on the specified days.',13:'The gloss permits the intermediate festival days.'},
 shofar:{1:'Blowing for practice does not fulfill the obligation.',9:'Nor does hearing someone practice.',15:'The same applies to blowing for music without intending the mitzvah.',24:'If only the listener has intent,',33:'or only the blower has intent, the listener does not fulfill the obligation.',45:'Both must have intent.'},
 vessels:{1:'For one vessel the blessing uses the singular “vessel.”',5:'For two or more it uses the plural “vessels.”'},
 courts:{1:'When the whole dividing wall on the smaller side falls, the larger courtyard retains strips of wall',26:'[short straight sections]',31:'on either side.',33:'The larger courtyard is treated as separate from the smaller one.',37:'The smaller one, however, is treated as a corner of the larger one.',48:'Nine in the larger courtyard and one in the smaller count together.',55:'The smaller courtyard follows the larger one because the majority are in the larger one.',68:'Nine in the smaller and one in the larger, or five in each, do not count together.'},
 lights:{1:'One light is lit on the first night.',8:'Each night adds one more, reaching eight on the last night.',20:'The main text keeps this count even for a large household.',28:'The gloss cites the view that each household member lights separately',36:'and says this is the prevailing custom.',39:'Each person places their lights in a distinct spot',47:'so the number of lights is clear.'},
 sukkah:{1:'A sukkah that stands less than ten handbreadths high is invalid.'},
 needle:{1:'The passage prohibits going out with a needle pinned to a garment, with or without an eye.',12:'If someone went out with an eyed needle, the first opinion holds them liable.',16:'With an eyeless needle, it exempts them.',19:'A second opinion reverses these outcomes.'},
 omer:{1:'Someone who forgot to bless on any day, including the first, continues counting on the remaining days without a blessing.',17:'Someone who is unsure whether they skipped a day continues counting with a blessing.'},
 key:{12:'A tenant has acquired the rental for the fourteenth of Nisan onward. If the fourteenth begins before the key changes hands, the landlord must search.',37:'If the key was handed over first, the tenant must search.'},
 mixture:{1:'For like ingredients that spilled and can no longer be measured, the mixture is permitted if a permitted majority was established.',18:'If no such majority was established, the mixture is prohibited.',25:'The gloss classifies ingredients by whether they share a name',38:'regardless of whether they taste alike.',48:'It cites earlier authorities.',57:'For unlike ingredients that spilled and cannot be measured, even an established permitted majority does not suffice.',75:'For both kinds together, if a permitted majority of the same kind was established, the other kind is disregarded and the same kind cancels the prohibited portion.'},
 ratio:{1:'For a prohibited half-olive measure, the passage requires sixty permitted half-olive measures to neutralize it.'},
 matzah:{1:'Swallowing matzah fulfills its obligation.',4:'Swallowing maror does not fulfill its obligation',10:'because the bitter taste is required.',14:'Even swallowed together, the matzah counts',23:'and the maror does not.',27:'If both are wrapped in fiber and swallowed, even the matzah does not count',36:'because that is an unusual way to eat.'},
 minyan:{1:'Compulsory hiring to complete a minyan is limited here to the High Holidays, when one or two people are missing.',18:'An established and widely known local custom can extend the requirement to three or four.',30:'When the town’s residents already form a minyan, they can be required to hire a cantor.',38:'The gloss also discusses fines to ensure regular synagogue attendance',54:'so that daily communal prayer continues.',61:'It refers to the beginning of siman 150 on building a synagogue.'}
}
function studyText(id,ids){
 const c=cases[id]
 const matched=new Set(ids.map(i=>c.page.rows[i].first))
 return Object.entries(glosses[id]).map(([first,text])=>matched.has(+first)?`<mark>${esc(text)}</mark>`:esc(text)).join(' ')
}
