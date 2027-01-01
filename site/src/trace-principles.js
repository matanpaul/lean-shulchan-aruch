'use strict'
// Editorial descriptions. Membership, example results and proofs come from the
// build that combines the actual study definitions in separate Lean namespaces.
const tracePrinciples=(()=>{
 const copy={
  silence:{
   title:['Is one the limit?','האם אחד הוא הגבול?'],
   result:['Compare two people asleep with two still praying. The broad test accepts both cases. The strict test accepts neither. The third accepts only those praying. Lean proves which pairs separate all three tests. The reason must change, and each count must be two, three or four.',
    'השוו שניים ישנים לשניים שעדיין מתפללים. מבחן המיעוט מקבל את שני המקרים. מבחן היחיד דוחה את שניהם. המבחן השלישי מצרף רק את המתפללים. Lean מוכיח אילו זוגות מבחינים בין שלוש הקריאות. הסיבה חייבת להשתנות ובכל מקרה המספר חייב להיות שניים, שלושה או ארבעה.'],
   scope:['For every split with people on both sides, the courtyard majority test agrees with counting any silent minority. The last two columns follow Arukh HaShulchan 55:13. The Taz challenges even one sleeper. We keep mixed groups and the cantor’s repetition outside this experiment.',
    'בכל חלוקה שבה שתי החצרות מאוכלסות, מבחן הרוב בחצרות שקול לצירוף כל מיעוט שאינו עונה. שני הטורים האחרונים לפי ערוך השולחן נה, יג. הט״ז מערער אף על ישן אחד. קבוצות מעורבות וחזרת הש״ץ מחוץ לניסוי.'],
   question:['Of ten, how many are in the small court or unable to answer?','מתוך עשרה, כמה בקטנה או כמה אינם עונים?'],
   columns:[['Count','מספר'],['Any minority','כל מיעוט'],['Only one','רק אחד'],['Praying','בתפילה'],['Asleep','בשינה']],
   cases:['1','2','3','4','5'].map(n=>[n,n])
  },
  distress:{
   title:['Whose discomfort counts?','לפי מי מודדים צער?'],
   result:['Lean finds six possible patterns out of eight. If the ordinary test passes, the broader sukkah test always passes. For each possible pair, the separate mourning test can still go either way.',
    'Lean מצא שש תוצאות אפשריות מתוך שמונה. כשמבחן הצער הרגיל מתקיים, גם המבחן המורחב בסוכה מתקיים. בכל אחד מהצירופים האפשריים, התוצאה באבלות יכולה להיות כן או לא.'],
   scope:['In the sukkah we assume actual, unexpected distress after construction, outside the first-night question. The Rema speaks of usual discomfort. The Taz and Mishnah Berurah also consider sensitive peers. In mourning, the text examines personal evidence before permitting washing. These are separate situations.',
    'בסוכה הנחנו צער ממשי שבא במפתיע אחרי בנייתה, מחוץ לדיון בלילה הראשון. הרמ״א מדבר על צער רגיל. הט״ז והמשנה ברורה דנים גם באניני הדעת. באבלות נבדקות ראיות אישיות להיתר רחיצה. אלו מצבים נפרדים.'],
   question:['Six examples. In each, leaving helps and the mourner meets the first three conditions. Only the risk of illness varies within a pair.','שש דוגמאות. בכולן היציאה מקילה והאבל עומד בשלושת התנאים הראשונים. בכל זוג משתנה רק החשש למיחוש.'],
   columns:[['Who suffers · illness','מי מצטער · מיחוש'],['Usual','רגיל'],['Including peers','כולל אניני דעת'],['Washing','רחיצה']],
   cases:[['Generally · yes','הכלל · כן'],['Generally · no','הכלל · לא'],['Sensitive group · yes','אניני דעת · כן'],['Sensitive group · no','אניני דעת · לא'],['Individual only · yes','היחיד · כן'],['Individual only · no','היחיד · לא']]
  },
  overlap:{
   title:['Do the conditions meet in one place?','האם התנאים מתקיימים יחד?'],
   result:['One candidate may be upright and the other learned. Neither passes both of Sema’s checks in CM 8:1. With eleven people, two counts of ten can overlap in only nine. Lean proves that eleven is the smallest group in which the separate counts can mislead us.',
    'מועמד אחד יכול להיות הגון והשני תלמיד חכם, בלי שאחד מהם יעמוד בשני התנאים של הסמ״ע בחו״מ ח, א. בקרב אחד עשר נוכחים, שתי קבוצות של עשרה יכולות לחלוק רק תשעה אנשים. Lean מוכיח שאחד עשר הוא המספר הקטן ביותר שבו הספירות הנפרדות עלולות להטעות.'],
   scope:['Now consider two markets. One may offer a perutah while only the other is reachable in time. Start with nine qualified people and give two more the same yes/no answers as the markets. Lean proves the two tests match for every such assignment. We compare the shortcut with transport, leaving the visitor interpretation aside.',
    'חשבו על שני שווקים. ייתכן שרק באחד יש שווי פרוטה ורק לשני אפשר להגיע בזמן. מתחילים בתשעה שעומדים בשני התנאים ונותנים לעוד שני אנשים את אותן תשובות כן ולא כמו בשווקים. Lean מוכיח התאמה מלאה לכל צירוף כזה. כאן משווים את קיצור הדרך להובלת הפרי. הקריאה בעניין האורח נשארת מחוץ להשוואה.'],
   question:['What do separate counts miss? The shortcuts are our experiments.','מה מפספסות ספירות נפרדות? קיצורי הדרך הם ניסויים שלנו.'],
   columns:[['Case','מקרה'],['Separate counts','ספירות נפרדות'],['Joint test','בדיקה משותפת']],
   cases:[['One candidate passes both checks','מועמד אחד עומד בשני התנאים'],['Upright and learned are different people','האדם ההגון ותלמיד החכם הם שני אנשים שונים'],['The same ten meet both conditions','אותם עשרה עומדים בשני התנאים'],['Ten in each group, nine in both','עשרה בכל קבוצה, תשעה בשתיהן'],['Reachable market offers a perutah','שווי פרוטה בשוק הנגיש'],['Only the distant market offers it','שווי פרוטה רק בשוק שאינו נגיש']]
  },
  priority:{
   title:['Can a larger number settle the question?','האם מספר גדול יותר מכריע את השאלה?'],
   result:['Choose any generation limit and any price. Lean constructs two cases beyond those limits. A surviving descendant in the son’s line still precedes the daughter. A higher payment still leaves the customary deed missing.',
    'בחרו גבול כלשהו למספר הדורות ולמחיר. Lean בונה שני מקרים מעבר לגבולות שבחרתם. צאצא חי בענף הבן עדיין קודם לבת. גם אחרי תשלום גבוה יותר עדיין חסר השטר במקום שנוהגים לכתוב אותו.'],
   scope:['We assume the son has died, and in the sale the full positive price was paid where a deed is customary, without a special agreement. This is a comparison of two models. Each rule has its own sources.',
    'הנחנו שהבן נפטר. במכירה הנחנו שמלוא המחיר החיובי שולם במקום שנהוג לכתוב שטר, בלי תנאי מיוחד. זו השוואה בין שני מודלים. לכל דין מקורות משלו.'],
   question:['Does the daughter inherit? Has the buyer acquired the field?','האם הבת יורשת? האם הקונה קנה את השדה?'],
   columns:[['Case','מקרה'],['Shortcut','קיצור דרך'],['Full test','בדיקה מלאה']],
   cases:[['Granddaughter through son','בת הבן'],['8th generation through son','דור שמיני דרך הבן'],['Paid 1 · deed pending','שולם 1 · השטר חסר'],['Paid 400 · deed pending','שולמו 400 · השטר חסר'],['Son’s line empty','לא נותר זרע לבן'],['Paid 400 · deed complete','שולמו 400 · השטר הושלם']]
  },
  majority:{
   title:['When does six count?','מתי שישה מספיקים?'],
   result:['With both groups present, the courtyard and found-meat tests agree at every split of ten. Zimmun with God’s name differs from them at exactly six. When the meat was bought at an unknown fixed shop, no count alone can settle both versions of the case.',
    'כששתי הקבוצות מיוצגות, מבחן החצר ומבחן הבשר שנמצא מסכימים בכל חלוקה של עשרה. זימון בשם שונה מהם רק בשישה. אם הבשר נקנה בחנות קבועה שאיננו יודעים איזו היא, אין די במספר החנויות כדי להכריע בשני המצבים.'],
   scope:['We assume a minimum threshold and include Arukh HaShulchan’s six and four. For the shops we test only the Torah-level majority argument after unseen separation or purchase. The later restriction on found meat is outside this model.',
    'הנחנו סף מזערי וכללנו את המקרה של שישה וארבעה בערוך השולחן. בחנויות נבדק רק נימוק הרוב בדין תורה, במציאה לאחר פרישה שלא בפנינו או בקנייה. איסור חכמים על בשר שנמצא נשאר מחוץ למודל.'],
   question:['Does the count suffice? Count people in the larger court, kosher shops or grain eaters out of ten.','האם המניין מספיק? סופרים אנשים בחצר הגדולה, חנויות כשרות או אוכלי דגן מתוך עשרה.'],
   columns:[['Count','מספר'],['Courtyard','חצר'],['Found','מציאה'],['Zimmun','זימון'],['Bought','לקיחה']],
   cases:['5','6','7','8'].map(n=>[n,n])
  },
  context:{
   title:['When does the usual pattern mislead?','מתי ההרגל או התכנון מטעים?'],
   result:['A regular renter could have stayed for free. Roof supports have become a doorway. In both models, relying on habit or design can reverse the answer. That difference disappears without loss to the owner or when a fourth partition is added.',
    'מי שרגיל לשכור היה לן הפעם בחינם. עמודים שתוכננו לתמיכה בלבד משמשים עכשיו כפתח. בשני המודלים הסתמכות על הרגל או על תכנון יכולה להפוך את התשובה. הפער נעלם כשאין חיסרון לבעלים או כשנוספת מחיצה רביעית.'],
   scope:['Lean matches every pair of answers in both directions. Owner loss corresponds to an open fourth side. Habit and rent saved correspond to the absence of a planned and an actual doorway. This says nothing about one author borrowing from another.',
    'ב־Lean הוכחנו התאמה של כל זוגות התשובות בשני הכיוונים. לחיסרון הבעלים מקביל צד רביעי פתוח. להרגל לשכור ולחיסכון בשכירות מקבילים היעדר תכנון לפתח והיעדר פתח בפועל. ההתאמה אינה מעידה על השפעה בין המחברים.'],
   question:['Lodging asks whether to count the full benefit. Doorposts asks whether the roof-support exemption still fits.','במגורים שואלים אם להביא בחשבון את מלוא ההנאה. בעמודים שואלים אם טעם הפטור משום תמיכה בתקרה עדיין מתאים.'],
   columns:[['Case','מקרה'],['Habit or design','הרגל או תכנון'],['Actual use','מה שקורה בפועל']],
   cases:[['Would use free room · slight loss','היה לן בחינם · חיסרון קל'],['Unplanned doorway · open side','פתח שלא תוכנן · צד פתוח'],['Same stay · no loss','אותה לינה · אין חיסרון'],['Same posts · fourth partition','אותם עמודים · מחיצה רביעית']]
  },
  remedy:{
   title:['Which facts change the remedy?','מה משנה את דרך התיקון?'],
   result:['One missing nut or twenty? A later price of seven or eight? Within these models, neither difference changes the pair of answers. Specifying a particular sack and requesting cancellation play the same logical role. Each separates two tests for whether correction alone suffices.',
    'חסר אגוז אחד או עשרים? השווי עלה לשבע או לשמונה? במודלים האלה שני השינויים אינם משנים את זוג התשובות. ייחוד שק מסוים ובקשת ביטול ממלאים אותו תפקיד לוגי. כל אחד מהם מפריד בין שתי בדיקות לשאלה אם די בתיקון.'],
   scope:['The match holds for every short delivery and every later value of at least five in the original sale of five for six. It fails at full delivery. We align the automatic correction first, reversing the price study’s column order.',
    'ההתאמה נכונה לכל מסירה בחסר ולכל שווי מאוחר של חמש ומעלה במכר של חמש בשש. היא נשברת במסירה מלאה. כדי להשוות, בטור הראשון מוצג התיקון האוטומטי, בסדר הפוך מהעיון באונאה.'],
   question:['Is there a shortfall to complete or a coin to refund, without cancelling the sale?','האם יש חֶסֶר להשלים או מטבע להחזיר בלי ביטול המקח?'],
   columns:[['Case','מקרה'],['Automatic correction','תיקון אוטומטי'],['Terms or choice matter','לפי התנאי או הבחירה']],
   cases:[['98 of 100 · sold by count','98 מתוך 100 · לפי מניין'],['Now 7 · keep the goods','כעת 7 · הקונה משאיר את המקח'],['98 of 100 · this sack','98 מתוך 100 · שק זה'],['Now 7 · cancel requested','כעת 7 · התבקש ביטול'],['100 of 100 · full delivery','100 מתוך 100 · מסירה מלאה']]
  },
  information:{
   title:['What does a total hide?','מה מסתתר מאחורי הסכום?'],
   result:['Lean rules out every decision rule that sees only the summary in each example. Six lights can mark two different nights. Four handbreadths of empty space can leave one gap too large. A reachable market and a market offering a perutah may be different places.',
    'בכל דוגמה Lean שולל כל כלל הכרעה שמקבל רק את הנתון המסכם. שישה נרות יכולים לציין לילות שונים. ארבעה טפחים פנויים יכולים להשאיר רווח אחד גדול מדי. השוק שאפשר להגיע אליו והשוק שבו יש שווי פרוטה עשויים להיות מקומות שונים.'],
   scope:['Each pair has the same summary but opposite answers. For the lamps, knowing the true number of groups restores a unique night. For the markets, travel takes two and five hours and the food spoils in four.',
    'בכל זוג הנתון המסכם זהה והתשובות הפוכות. בנרות, ידיעת מספר הקבוצות האמיתי קובעת את הלילה באופן יחיד. לשווקים מגיעים בשעתיים ובחמש שעות והמאכל מתקלקל בתוך ארבע שעות.'],
   question:['Read each row across. Both columns keep the summary fixed.','קראו כל שורה לרוחב. בשני הטורים הנתון המסכם נשאר קבוע.'],
   columns:[['Test','בדיקה'],['Case A','מקרה א׳'],['Case B','מקרה ב׳']],
   cases:[['Six lights · night two?','שישה נרות · לילה שני?'],['Four empty handbreadths · both gaps below three?','ארבעה טפחים פנויים · שני הרווחים פחות משלושה?'],['Value somewhere · can it arrive in time there?','יש שווי במקום כלשהו · האם יגיע לשם בזמן?']],
   notes:[[['3 groups of 2','3 קבוצות של 2'],['2 groups of 3','2 קבוצות של 3']],[['2 + 2','2 + 2'],['1 + 3','1 + 3']],[['Value nearby only','שווי רק בקרוב'],['Value far away only','שווי רק ברחוק']]]
  }
 }
 const tr=pair=>esc(t(...pair))
 // A question can participate in more than one comparison. Keep its
 // original comparison as the default when opening a pre-existing link.
 const groups=id=>Object.keys(library.traces.principles).filter(name=>library.traces.principles[name].ids.includes(id))
 const group=(id,preferred)=>groups(id).includes(preferred)?preferred:groups(id)[0]
 function render(name,links){
  const data=library.traces.principles[name], c=copy[name]
  return `<div class="ti-finding">
   <div><div class="micro">${t('Our comparison · Verified in Lean','השוואה שלנו · נבדקה ב־Lean')}</div>
    <h3>${tr(c.title)}</h3><div class="tt-links">${links}</div>
    <p>${tr(c.result)}</p><p class="ti-limit">${tr(c.scope)}</p>
   </div>
   <div><table class="ti-table"><caption>${tr(c.question)}</caption>
    <thead><tr>${c.columns.map(h=>`<th scope="col">${tr(h)}</th>`).join('')}</tr></thead>
    <tbody>${data.rows.map((row,i)=>`<tr><th scope="row">${tr(c.cases[i])}</th>${row.map((value,j)=>`<td>${c.notes?`<small>${tr(c.notes[i][j])}</small>`:''}<b class="${value?'ti-yes':''}">${value?t('Yes','כן'):t('No','לא')}</b></td>`).join('')}</tr>`).join('')}</tbody>
   </table></div>
   ${traceCommunity.experiment(name)}
   ${sourceTraces.proof(data.lean,'shared-'+name,'ti-proof')}
   </div>`
 }
 function directions(studies,topic){
  const {rows,lean}=library.traces.directions
  const both=rows.filter(([a,b])=>a&&b).length
  function witness(d,side){
   const i=d.results.findIndex(pair=>pair[side]&&!pair[1-side])
   const url=href('trace/'+d.id+'/'+i+'/0/lean')
   return `<a href="${url}">${tr(d.scenarios[i])} ${icon('arrow',13)}</a>`
  }
  return `<details class="ti-census"><summary>
   <span class="micro">${t('Across all '+studies.length+' · Lean','כל '+studies.length+' העיונים · Lean')}</span>
   <span>${t('Only '+both+' questions can reverse the direction of disagreement','רק ב־'+both+' שאלות המחלוקת יכולה להתהפך')}</span>
   </summary>
   <p>${t('In Free lodging and Doorposts, each test can say yes while the other says no. In the other '+(studies.length-both)+' studies, one test always implies the other. Lean checks every input to these models. Each link opens a case that witnesses the difference.',
   'במגורים בחינם ובמזוזה כל אחת מהבדיקות יכולה לענות כן כשהאחרת עונה לא. ב־'+(studies.length-both)+' העיונים האחרים תשובה חיובית בבדיקה אחת גוררת תמיד תשובה חיובית בשנייה. Lean בודק את כל הקלטים במודלים. כל קישור פותח מקרה שמדגים את הפער.')}</p>
   <div class="ti-grid"><table class="ti-table">
    <thead><tr><th scope="col">${t('Study','עיון')}</th><th scope="col">${t('Only the first says yes','רק הראשונה עונה כן')}</th><th scope="col">${t('Only the second says yes','רק השנייה עונה כן')}</th></tr></thead>
    <tbody>${studies.map((d,i)=>`<tr class="${rows[i].every(Boolean)?'ti-both':''}"><th scope="row">${topic(d)}<small>${d.models.map(tr).join(' / ')}</small></th>${rows[i].map((yes,j)=>`<td>${yes?witness(d,j):t('Impossible','בלתי אפשרי')}</td>`).join('')}</tr>`).join('')}</tbody>
   </table></div>
   <p>${t('First and second follow each original study’s column order. The direction describes logical implication within the models. It does not rank opinions by authority or stringency.',
    'הסדר נקבע לפי הטורים בעיון המקורי. הכיוון מתאר גרירה לוגית במודלים בלבד. אין בו דירוג של סמכות או חומרה.')}</p>
   ${sourceTraces.proof(lean,'directions','ti-proof')}</details>`
 }
 return {copy,group,groups,render,directions}
})()
