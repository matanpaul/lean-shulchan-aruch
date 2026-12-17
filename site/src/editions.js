'use strict'
// These links open Sefaria on demand. Browsing and search otherwise stay local.
const refNames={
 oc:'Orach_Chayim',yd:'Yoreh_De%27ah',eh:'Even_HaEzer',cm:'Choshen_Mishpat',
 get:'Even_HaEzer%2C_Seder_HaGet',halitzah:'Even_HaEzer%2C_Seder_Halitzah'
}
function sefaria(p,s,k,language='bi'){
 const ref=books[p].sizes.length===1?k:s+'.'+k
 return `https://www.sefaria.org/Shulchan_Arukh%2C_${refNames[p]}.${ref}?lang=${language}`
}
function external(url,label){
 if(!/^https?:\/\//i.test(url))return esc(label)
 return `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`
}
function editionLink(ed){
 return `<bdi>${external(ed.licenseUrl,ed.license)}</bdi>`
}
function creditLine(entry){
 const ed=library.meta.editions[entry.edition]
 if(ed.project)return `<div class="byline" lang="en" dir="ltr">Shulchan Aruch Lab · AI-assisted English translation, pending review<br>Hebrew source · ${external(entry.source,books[entry.edition.split('-')[0]].edition+' · Sefaria')}</div>`
 if(entry.api)return `<div class="byline" lang="en" dir="ltr">${external(entry.url,ed.title)} · ${esc(ed.credit)} · ${editionLink(ed)}<br>${external(entry.source,'Hebrew edition on Sefaria')}</div>`
 return `<div class="byline" dir="ltr" lang="en">${esc(ed.title)} · ${external(entry.url,'Sefaria')} · ${editionLink(ed)}</div>`
}
function sourcesContent(p){
 const all=Object.values(books)
 const total=field=>all.reduce((n,b)=>n+b[field],0).toLocaleString('en')
 const sourceBooks=['oc','yd','eh','cm']
 return `<div class="source-heading"><h2 id="credit-title">${t('Editions & credits','מהדורות וקרדיטים')}</h2>
 <form method="dialog"><button>${t('Close','סגירה')}</button></form></div>
 <div class="credit-body">
 <p>${t('Shulchan Aruch by Rabbi Yosef Karo, with glosses by Rabbi Moshe Isserles. The Hebrew editions and most translations come from','שולחן ערוך מאת רבי יוסף קארו, עם הגהות רבי משה איסרליש. המהדורות העבריות ורוב התרגומים התקבלו דרך')} ${external('https://www.sefaria.org/texts/Halakhah/Shulchan%20Arukh',t('Sefaria','ספריא'))}.</p>
 <p>${t('English translations are paired by passage. Editions can differ in numbering, wording and completeness. Highlights and Lean readings refer to the Hebrew edition.','התרגומים משויכים לפי סעיף. המספור, הנוסח והיקף התרגום עשויים להשתנות בין מהדורות. ההדגשות והקריאות ב־Lean מתייחסות למקור העברי.')}</p>
 <p>${t('The Lab prepared eleven AI-assisted English drafts directly from the Lemberg Hebrew. Each is marked for review. OC 204:12 uses the Sefaria Community Translation (CC0).','המעבדה הכינה אחת עשרה טיוטות תרגום לאנגלית בסיוע בינה מלאכותית ישירות מנוסח למברג. הן מסומנות כטעונות בדיקה. באורח חיים ר״ד י״ב מובא תרגום קהילת ספריא (CC0).')}</p>
 <table><thead><tr><th>${t('Volume','חלק')}</th><th>${t('With English','עם תרגום')}</th><th>${t('Total','סך הכול')}</th></tr></thead><tbody>
 ${Object.entries(books).map(([code,b])=>`<tr ${code===p?'class="current-volume"':''}><td>${book(code)}</td><td>${b.english.toLocaleString('en')}</td><td>${b.count.toLocaleString('en')}</td></tr>`).join('')}
 </tbody><tfoot><tr><th>${t('All volumes','כל החלקים')}</th><th>${total('english')}</th><th>${total('count')}</th></tr></tfoot></table>
 <h3>${t('Hebrew editions','המהדורות העבריות')}</h3>
 <p>${t('Public domain. The two appendices belong to Even HaEzer.','נחלת הכלל. שני הנספחים שייכים לאבן העזר.')}</p>
 <ul>${sourceBooks.map(code=>`<li dir="ltr">${external(books[code].source,books[code].edition)}</li>`).join('')}</ul>
 <h3>${t('English translations','תרגומים לאנגלית')}</h3>
 <p>${t('Each passage retains its edition’s license. We normalized spacing and removed formatting, images and marked footnotes for display. Some split segments were joined. The project’s study notes and Lean interpretations are separate from these translations.','כל קטע כפוף לרישיון המהדורה שלו. לצורך התצוגה אוחדו רווחים והוסרו עיצוב, תמונות והערות שוליים מסומנות. כמה קטעים מפוצלים אוחדו. הערות הלימוד והפירושים ב־Lean נכתבו בנפרד מהתרגומים.')}</p>
 ${sourceBooks.map(code=>`<h4>${book(code)}</h4>${Object.entries(library.meta.editions).filter(([id,ed])=>ed.count&&id.startsWith(code+'-')).map(([,ed])=>
 `<div class="credit-entry" lang="en" dir="ltr"><strong>${esc(ed.title)}</strong>
 <div>${esc(ed.credit)} · ${ed.count.toLocaleString('en')} passages</div>
 <div>${ed.project?external(ed.url,'Hebrew editions on Sefaria'):external(ed.url,'Sefaria')+' · '+editionLink(ed)+' · '+external(ed.source,'Version source')}${ed.notesUrl?' · '+external(ed.notesUrl,ed.notes||'Translator’s notes'):''}</div></div>`).join('')}`).join('')}
 </div>`
}
function alignedEnglish(p,s,k,en){
 const heading=en.heading?`<span class="translation-heading">${esc(en.heading)}</span> `:''
 return heading+en.segments.map((line,i)=>{
  const anchor=href(readPath(p,s,k,i))
  return `<a href="${anchor}" class="span" data-en="${i}">${esc(line)}</a>`
 }).join(' ')
}
function englishColumn(p,s,k,page,experiment){
 const en=page.translation
 const credit=en?.segments?(en.api?t('Sefaria Community Translation · CC0','תרגום קהילת ספריא · CC0'):
  t('Lab translation · AI-assisted draft','תרגום המעבדה · טיוטה בסיוע בינה מלאכותית')):''
 const label=`<h2 lang="en" dir="ltr">English${credit?`<small class="inline-credit" lang="${lang}" dir="auto">${esc(credit)}</small>`:''}</h2>`
 if(!en){
  let next=''
  const list=library[p]
  for(let i=s-1;i<list.length&&!next;i++){
   const j=list[i].findIndex((x,n)=>(i>s-1||n>=k)&&x.translation)
   if(j!==-1)next=`<a href="${href(readPath(p,i+1,j+1))}">${t('Next translated passage','הסעיף המתורגם הבא')} · ${cite({part:p,s:i+1,k:j+1},true)}</a>`
  }
  return `${label}<div class="missing-translation" lang="${lang}" dir="${t('ltr','rtl')}">
  <p>${t('No English text for this passage in the selected Sefaria editions.','לסעיף זה אין תרגום לאנגלית במהדורות ספריא שנבחרו.')}</p>
  ${external(sefaria(p,s,k),t('Check this passage on Sefaria','בדיקת הסעיף בספריא'))}
  ${next}</div>${experiment?`<h3>${t('Study paraphrase by this project','תמצית מטעם הפרויקט')}</h3><p class="study" id="gloss"></p>`:''}`
 }
 const notice=[
  en.partial?t('Partial translation','תרגום חלקי'):'',
  en.combined?t('Joined from multiple segments','אוחד מכמה קטעים'):'',
  en.warning?t('Check the wording against the Hebrew.','יש להשוות את הנוסח למקור העברי.'):''
 ].filter(Boolean)
 return `${label}${notice.length?`<div class="text-warning" dir="auto">${notice.join(' · ')}</div>`:''}
 <div class="english-text" lang="en" dir="ltr">${en.segments?alignedEnglish(p,s,k,en):esc(en.text)}</div>
 ${creditLine(en)}`
}


// These limited labels describe the project's inputs, not the Sefaria translation.
const factNames={
 'חצר קטנה שנפרצה במילואה לגדולה':'Full opening from small into large courtyard',
 'פסים בגדולה':'Wall remnants on the larger side','מניין בגדולה':'People in large courtyard',
 'מניין בקטנה':'People in small courtyard','לילה':'Night','רבים בני הבית':'Large household',
 'מדליקים רבים':'Several people lighting','גובה בטפחים':'Height in handbreadths',
 'מחט תחובה בבגד':'Needle pinned to garment','יצא במחט תחובה':'Went out with pinned needle',
 'נקובה':'Needle has an eye','דילוג ודאי':'Definitely missed a day','ספק דילוג':'Unsure whether a day was missed',
 'שכירות לי"ד ואילך':'Rental from the fourteenth onward','קניין שכירות':'Rental acquired',
 'מסר מפתח לפני י"ד':'Key transferred before the fourteenth','מין במינו':'Like ingredients',
 'נשפך':'Spilled','אפשר לשער':'Can estimate quantities','נודע שרובו היתר':'Permitted majority established',
 'שם שווה':'Same name','זיהוי המין':'Identifying the kind','מין בשאינו מינו':'Unlike ingredients',
 'במינו ובשאינו מינו':'Both like and unlike ingredients','נודע שרובו היתר ממינו':'Permitted majority of the same kind established',
 'חצי זית איסור':'Prohibited half-olive measure','חצאי זיתי היתר':'Permitted half-olive measures',
 'בלע מצה':'Swallowed matzah','כרך בסיב':'Wrapped in fiber','בלע מרור':'Swallowed maror',
 'בלע יחד':'Swallowed together','ימים נוראים':'High Holidays','חסרים למניין':'People missing',
 'מנהג קבוע ומפורסם לכוף':'Established local custom to require hiring',
 'יש מנין מיושבי העיר':'Residents form a minyan','וכן במקום שאין מנין תמיד בב"ה':'No regular synagogue minyan'
}
function englishFact(term){
 const [,name,op,n]=term.match(/^(.*?)(?:([<≤=≥])(\d+))?$/)
 const gloss=ruleEngine.gloss(name)
 return gloss?gloss+(op?' '+op+' '+n:''):term
}
