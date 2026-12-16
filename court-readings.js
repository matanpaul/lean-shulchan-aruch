'use strict'
// These are separate Lean results. Nothing here changes a match or prediction.
function courtDiffers(st){
 return st.readings.majority!==st.readings.singleton
}
function courtCredit(){
 const name=t('Ohav Ben Yanai','אוהב בן ינאי')
 return `<div class="court-credit">${t('Comparison and initial Lean tests by','ההשוואה ובדיקות ה־Lean הראשונות מאת')}
  <a href="${projectRepo}/issues/1" target="_blank" rel="noopener noreferrer">${name} <bdi dir="ltr">(@ohavben)</bdi></a></div>`
}
function courtVerdict(joins){
 return joins?t('They count together','מצטרפים'):t('They do not count together','אין מצטרפים')
}
function courtPrinted(st){
 const i=st.matches[0]
 if(i==null)return t('No matching example','אין דוגמה מתאימה')
 const value=cases.courts.page.rows[i].outcome
 return t(english[value],value)
}
function courtPreview(st){
 return courtDiffers(st)?t('The two readings differ','הקריאות חלוקות'):
  st.readings.majority?t('Both readings count them together','לפי שתי הקריאות מצטרפים'):t('Neither reading counts them together','לפי שתי הקריאות אין מצטרפים')
}
function courtRows(st){
 const {majority,singleton}=st.readings
 return `<div class="court-rows${courtDiffers(st)?' divergent':''}">
  <div><span>${t('Majority in the larger court','רוב בחצר הגדולה')}<small>${t('Arukh HaShulchan 55:22','ערוך השולחן נ״ה כ״ב · מפורש')}</small></span>
   <strong>${courtVerdict(majority)}</strong></div>
  <div><span>${t('Only one in the smaller court','יחיד בלבד בחצר הקטנה')}<small>${t('Proposed interpretation','קריאה אפשרית במילה ״יחיד״')}</small></span>
   <strong>${courtVerdict(singleton)}</strong></div>
 </div>`
}
function courtPanel(st){
 return `<a class="locus" href="${href(readPath('oc',55,16))}">${cite(cases.courts)}</a>
 <h1>${courtDiffers(st)?t('The readings differ','הקריאות חלוקות'):t('The readings agree','הקריאות מסכימות')}</h1>
 <div class="court-base">${t('Printed examples','הדוגמאות בסעיף')} · <b>${courtPrinted(st)}</b></div>
 ${courtRows(st)}
 ${courtCredit()}`
}
function courtSources(){
 const link=(ref,label)=>external('https://www.sefaria.org/'+ref,label)
 const arukh=link('Arukh_HaShulchan%2C_Orach_Chaim.55.22',t('Arukh HaShulchan 55:22','ערוך השולחן נ״ה כ״ב'))
 const gra=link('Beur_HaGra_on_Shulchan_Arukh%2C_Orach_Chayim.55.13.3',t('the Gra on 55:13','ביאור הגר״א לנ״ה י״ג'))
 const mb=link('Mishnah_Berurah.55.55',t('Mishnah Berurah 55:55','משנה ברורה נ״ה ס״ק נ״ה'))
 const ls=link('Levushei_Serad_on_Shulchan_Arukh%2C_Orach_Chayim.55.17',t('Levushei Serad 55:17','לבושי שרד נ״ה י״ז'))
 return `<section class="court-notes">
  <div><h2>${t('What does “a majority” mean?','מה פירוש ״הרוב בגדולה״?')}</h2>
   <blockquote lang="he" dir="rtl">דאם ארבעה בקטנה וששה בגדולה – מצטרפין</blockquote>
   <p>${t(`${arukh} explicitly says that six people in the larger courtyard and four in the smaller form a minyan. He allows up to four in the smaller courtyard. The word “minority” in ${gra} also suggests this reading.`,`${arukh} כותב במפורש ששישה בגדולה וארבעה בקטנה מצטרפים. לדעתו הדוגמה של יחיד בקטנה חלה גם על שניים, שלושה וארבעה. גם הלשון ״מיעוט״ ב${gra} מתיישבת עם קריאה זו.`)}</p>
  </div>
  <div><h2>${t('Does “individual” mean exactly one?','האם ״יחיד״ הוא דווקא אדם אחד?')}</h2>
   <blockquote lang="he" dir="rtl">רק היחיד נמשך אחר הצבור</blockquote>
   <p>${t(`${mb} and ${ls} both use “the individual”. If that means exactly one, only nine and one count together. Neither passage addresses six and four directly. We are testing one possible interpretation.`,`${mb} ו${ls} משתמשים בלשון ״היחיד״. אם הכוונה לאדם אחד דווקא, רק תשעה בגדולה ואחד בקטנה מצטרפים. שני המקורות אינם דנים במפורש בשישה וארבעה. ההגבלה לאדם אחד היא השערה שלנו.`)}</p>
  </div>
  <div class="court-proof">${icon('code',18)}<span>${t('Lean checks all nine splits of ten in this layout. Both readings fit the three printed examples.','Lean בודק את כל תשע החלוקות של עשרה בשתי החצרות האלה. שתי הקריאות מתאימות לשלוש הדוגמאות שבסעיף.')}</span>
   ${external(projectRepo+'/blob/main/ShulchanAruch/External/Courtyards.lean',t('View the proof','לעיון בהוכחה'))}</div>
 </section>`
}
