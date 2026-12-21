'use strict'
// Editorial descriptions. Membership, example results and proofs come from the
// build that combines the actual study definitions in separate Lean namespaces.
const tracePrinciples=(()=>{
 const copy={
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
 const group=id=>Object.keys(library.traces.principles).find(name=>library.traces.principles[name].ids.includes(id))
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
   <span class="micro">${t('Across all ten · Lean','כל עשרת העיונים · Lean')}</span>
   <span>${t('Only '+both+' questions can reverse the direction of disagreement','רק ב־'+both+' שאלות המחלוקת יכולה להתהפך')}</span>
   </summary>
   <p>${t('In Free lodging and Doorposts, each test can say yes while the other says no. In the other eight studies, one test always implies the other. Lean checks every input to these models. Each link opens a case that witnesses the difference.',
   'במגורים בחינם ובמזוזה כל אחת מהבדיקות יכולה לענות כן כשהאחרת עונה לא. בשמונת העיונים האחרים תשובה חיובית בבדיקה אחת גוררת תמיד תשובה חיובית בשנייה. Lean בודק את כל הקלטים במודלים. כל קישור פותח מקרה שמדגים את הפער.')}</p>
   <div class="ti-grid"><table class="ti-table">
    <thead><tr><th scope="col">${t('Study','עיון')}</th><th scope="col">${t('Only the first says yes','רק הראשונה עונה כן')}</th><th scope="col">${t('Only the second says yes','רק השנייה עונה כן')}</th></tr></thead>
    <tbody>${studies.map((d,i)=>`<tr class="${rows[i].every(Boolean)?'ti-both':''}"><th scope="row">${topic(d)}<small>${d.models.map(tr).join(' / ')}</small></th>${rows[i].map((yes,j)=>`<td>${yes?witness(d,j):t('Impossible','בלתי אפשרי')}</td>`).join('')}</tr>`).join('')}</tbody>
   </table></div>
   <p>${t('First and second follow each original study’s column order. The direction describes logical implication within the models. It does not rank opinions by authority or stringency.',
    'הסדר נקבע לפי הטורים בעיון המקורי. הכיוון מתאר גרירה לוגית במודלים בלבד. אין בו דירוג של סמכות או חומרה.')}</p>
   ${sourceTraces.proof(lean,'directions','ti-proof')}</details>`
 }
 return {copy,group,render,directions}
})()
