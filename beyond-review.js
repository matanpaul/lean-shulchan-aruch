'use strict'
// Predictions stay on this page. Commentary never changes the Lean result.
function ahsAddress(s,language){
 const [part,chapter,paragraph]=s.ref.split('-')
 return language==='he'?'ערוך השולחן, '+books[part].he+' '+heb(+chapter)+' '+heb(+paragraph):
  'Arukh HaShulchan, '+part.toUpperCase()+' '+chapter+':'+paragraph
}
const beyondReview=(()=>{
 const predictions=new Map()
 const choices=()=>[t('Yes','כן'),t('No','לא'),t('Unsure','לא בטוח')]
 const request=d=>printQuestions[d.id]?t(...printQuestions[d.id]):beyondRequests[d.id]?t(...beyondRequests[d.id]):d.review.cat==='G'?
  t('Can you find a commentator who names this variation or limits the general rule?','האם יש מפרש שדן בשינוי הזה במפורש או מסייג את הכלל?'):
  t('Can you verify the reading or point to a different view on this case?','האם תוכלו לאמת את הקריאה או להצביע על דעה אחרת במקרה הזה?')
 const classification=cat=>({
  D:[t('Explicit discussion','דיון מפורש'),t('A source discusses this variation. It may still be disputed or tentative.','מקור דן בשינוי הזה במפורש. ייתכן שיש מחלוקת או שהדברים נאמרו בלשון ספק.')],
  G:[t('Our inference from a rule','הסקה שלנו מכלל רחב'),t('The source gives a rule. Applying it to the proposed case is our interpretation.','המקור מציג כלל. החלתו על המקרה המוצע היא פרשנות שלנו.')],
  R:[t('Related discussion','דיון קרוב'),t('The sources we checked leave a step open. A closer source may exist.','במקורות שבדקנו חסר שלב בהסבר. ייתכן שיש מקור קרוב יותר.')]
 })[cat]
 const issueKey=d=>'BTE-'+d.id.toUpperCase()
 const thread=d=>community.issue(d.id)?.url||
  projectRepo+'/issues?q='+encodeURIComponent('is:issue in:title "'+issueKey(d)+'"')
 const tracker=()=>projectRepo+'/issues?q='+encodeURIComponent('is:issue is:open sort:updated-desc')
 function draft(d){
  const subject='['+issueKey(d)+'] '+d.part.toUpperCase()+' '+d.s+':'+d.k+' · '+t('Source review','בדיקת מקור')
  const body=[t('Question','השאלה')+' · '+cite(d),t(d.en,d.he),
   'https://matanpaul.github.io/lean-shulchan-aruch/#'+lang+'/beyond/'+d.id+'/1',
   '',request(d),'',t('**Source or correction**','**מקור או תיקון**'),
   t('Author, work, exact location and link','מחבר, חיבור, מראה מקום מדויק וקישור'),'',
   t('**Short quotation**','**מובאה קצרה**'),'',
   t('**What changes?**','**מה משתנה?**'),
   t('Does it discuss this case explicitly, support an inference, or challenge a reading? Note any limits.','האם המקור דן במקרה במפורש, תומך בהסקה או חולק על קריאה? ציינו סייגים.')].join('\n')
  return projectRepo+'/issues/new?title='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)
 }
 function freshness(){
  const {state,asOf,busy}=community.snapshot()
  if(state==='live')return ''
  if(busy||state==='loading')return t('Checking GitHub…','הנתונים מ־GitHub בטעינה…')
  const when=asOf&&new Date(asOf).toLocaleString(t('en','he'),{dateStyle:'short',timeStyle:'short'})
  return when?t('GitHub unavailable. Showing saved data from ','אין חיבור ל־GitHub. מוצגים נתונים שנשמרו ב־')+when:
   t('GitHub unavailable. Statuses may be out of date.','אין חיבור ל־GitHub. ייתכן שהמידע על מצב הדיונים אינו עדכני.')
 }
 function communityNote(){
  return t('Only questions with a linked GitHub discussion appear here. The editors assess the sources separately.','כאן מוצגות רק שאלות שמקושרות לדיון ב־GitHub. העורכים בוחנים את המקורות בנפרד.')
 }
 function discussion(d){
  const issue=community.issue(d.id),key=community.status(d.id)
  return `<div class="bx-thread-label">${key?community.badge(key):''}<span>${t('Community review','הקהילה בודקת')}</span></div>
   <p>${key?community.description(key):t('Have a source or correction? Start a discussion on GitHub.','מצאתם מקור או תיקון? פתחו דיון ב־GitHub.')}</p>
   <div class="bx-actions">
    ${external(thread(d),issue?t('View issue #'+issue.number,'לדיון מס׳ '+issue.number):t('Find discussions','חיפוש דיונים'))}
    ${issue?'':external(draft(d),t('Draft a GitHub issue','הכנת פנייה ב־GitHub'))}
   </div>
   <small>${issue?`${issue.closed?t('Closed on GitHub','הדיון נסגר ב־GitHub'):t('Discussion open on GitHub','הדיון פתוח ב־GitHub')} · ${t('Comments','תגובות')} <bdi>${esc(issue.comments)}</bdi>`:t('Check existing threads first. You review the public post on GitHub before submitting.','בדקו תחילה אם יש דיון קיים. אפשר לערוך את הטיוטה לפני פרסום פומבי ב־GitHub.')}</small>
   <small class="bx-freshness">${freshness()}</small>`
 }
 const threadState=d=>{
  const issue=community.issue(d.id)
  return [community.status(d.id),issue?.number,issue?.comments,issue?.closed,freshness()].join('-')
 }
 function updateDiscussion(d){
  const panel=$('#bx-thread')
  if(!panel||panel.dataset.state===threadState(d))return
  const active=document.activeElement
  const focused=panel.contains(active)
  panel.innerHTML=discussion(d)
  panel.dataset.state=threadState(d)
  if(focused){
   const target=Array.from(panel.querySelectorAll('a')).find(a=>a.href===active.href)||panel.querySelector('a')
   target.focus({preventScroll:true})
  }
 }
 function help(d){
  return `<section class="bx-contribute">
   <div><h3>${t('Help check this reading','עזרו לבדוק את הקריאה')}</h3><p>${esc(request(d))}</p></div>
   <div id="bx-thread" data-state="${esc(threadState(d))}">${discussion(d)}</div>
   <details class="bx-guidelines"><summary>${t('How can a source change this reading?','איך מקור יכול לשנות את הקריאה?')}</summary>
    <p>${t('Give the exact reference, a short quotation and the fact that makes the passage relevant. A reviewer checks the context and who is speaking. A source that addresses this variation directly can move the case to explicit discussion. If applying a general rule still takes an extra step, we mark that step as an inference. Conflicting views stay side by side.','צרפו מראה מקום מדויק, מובאה קצרה והסבר איזה פרט קושר אותה לשאלה. בבדיקה נברר את ההקשר ואת זהות בעל הדעה. מקור שמתייחס במישרין לשינוי המוצע יכול להעביר את השאלה לדיון מפורש. אם החלת כלל רחב מצריכה צעד נוסף, נסמן אותו כהסקה שלנו. דעות חולקות יופיעו זו לצד זו.')}</p>
   </details>
  </section>`
 }
 function queue(){
  return `<section class="bx-queue"><div><h2>${t('Help find a closer source','עזרו למצוא מקור ישיר')}</h2>
   <p>${t('Choose a question, make a prediction, then see which sources we checked. If you find a closer source, share it in the case discussion on GitHub.','בחרו שאלה, שערו מה התשובה ואז עיינו במקורות שבדקנו. אם מצאתם מקור קרוב יותר, שתפו אותו בדיון על המקרה ב־GitHub.')}</p>
   <small>${t('This is a research list. Suggestions need review before they appear as evidence.','זוהי רשימת שאלות למחקר. הצעות הקהילה טעונות בדיקה לפני שילובן כמקורות.')}</small>
   </div><span>${icon('github',19)}${external(tracker(),t('Open issues on GitHub','פניות פתוחות ב־GitHub'))}</span></section>`
 }
 function prompt(d){
  const prediction=predictions.get(d.id)
  if(prediction!==undefined)return `<div class="bx-vote"><span>${t('Your prediction','ההשערה שלך')} · <strong>${choices()[prediction]}</strong></span>
   <button data-show>${t('Read commentary','לקריאת הפירושים')} ↓</button>
   <button data-reset>${t('Try again','ניסיון נוסף')}</button></div>`
  return `<div class="bx-reflect">
   <h2 id="bx-predict">${t('Would the same reasoning apply to the proposed change?','האם אותו טעם חל גם במקרה המוצע?')}</h2>
   <div class="bx-choices" role="group" aria-labelledby="bx-predict" aria-describedby="bx-hint">
    ${choices().map((choice,i)=>`<button data-opinion="${i}" aria-controls="bx-reading">${choice}</button>`).join('')}
   </div><small id="bx-hint">${t('Choose to reveal the commentators. Your prediction is private and unscored.','בחרו כדי לגלות מה כתבו המפרשים. ההשערה פרטית וללא ציון.')}</small>
  </div>`
 }
 function citation(s){
  const via=s.url.startsWith('https://www.sefaria.org/')?t(' · Sefaria',' · ספריא'):''
  const type=['Mishnah','Tosefta','Talmud'].includes(s.category)?t('Text','מקור'):s.category==='Halakhah'?t('Halakhah','הלכה'):s.category==='Responsa'?t('Responsum','תשובה'):t('Commentary','פירוש')
  const edition=s.edition?`<small>${type} · <bdi dir="auto">${esc(s.edition)}</bdi>${['unknown','-'].includes(s.license)?'':' · '+esc(s.license)}</small>`:s.sha256?`<small>${type} · ${t('Printed page','עמוד בדפוס')}</small>`:''
  return `${edition}<span class="bx-cite">${external(s.url,t(s.ref,s.he)+via)}${icon('open',15)}</span>`
 }
 function differences({views,sources}){
  if(!views.length)return ''
  return `<section class="bx-positions">
   <h3>${t('Where the readings differ','במה נחלקו הדעות')}</h3>
   <p>${t('The disagreement may concern the original example or its reasoning. Check how far each view goes.','המחלוקת עשויה לעסוק בדוגמה המקורית או בטעם שלה. בדקו עד היכן מגיעה כל דעה.')}</p>
   <div>${views.map(v=>`<article>
    <div class="micro">${v.kind==='direct'?t('Author’s view','דעת המחבר'):t('View cited by the author','דעה המובאת בשם אחרים')}</div>
    <p>${esc(t(v.en,v.he))}</p>
    <blockquote lang="he" dir="rtl">${esc(v.quote)}</blockquote>
    ${citation(sources[v.source])}</article>`).join('')}</div>
   </section>`
 }
 function excerpts(sources,label){
  return `<div class="bx-excerpts">
   <div class="micro">${label}</div>
   ${sources.map(s=>`<div>${citation(s)}<blockquote lang="he" dir="rtl">${esc(s.quote)}</blockquote>
    ${s.printUrl?external(s.printUrl,t('HebrewBooks 14244 · PDF page 82, right column','היברובוקס 14244 · עמ׳ 82 בקובץ, טור ימני')):''}</div>`).join('')}
  </div>`
 }
 function earlierReadings(r){
  const rounds=[]
  for(let prior=r.previous;prior;prior=prior.previous){
   const sources=r.sources.slice(prior.previous?.sourceCount,prior.sourceCount)
   rounds.push(`<div class="bx-compare"><div><div class="micro">${classification(prior.cat)[0]}</div>
    <p>${esc(t(prior.en,prior.he))}</p></div>
    ${excerpts(sources,prior.previous?t('Follow-up sources','מקורות העיון הנוסף'):t('Earlier sources','מקורות קודמים'))}
   </div>`)
  }
  return rounds.length?`<details class="bx-guidelines bx-prior">
   <summary>${t('Compare earlier readings and sources','השוואה לעיונים קודמים ולמקורותיהם')}</summary>
   ${rounds.join('')}
  </details>`:''
 }
 function recheck(r){
  const x=r.recheck
  if(!x)return ''
  const scans=items=>`<div class="bx-excerpts"><div class="micro">${t('Scanned pages','עמודים סרוקים')}</div>
    ${items.map(s=>`<div><span class="bx-cite">${external(s.url,t(s.en,s.he))}${icon('open',15)}</span>
     <blockquote lang="he" dir="rtl">${esc(s.quote)}</blockquote></div>`).join('')}
   </div>`
  if(x.sections)return `<section class="bx-recheck bx-study">
   <h3>${t('The teacher’s pay in the sources','שכר המלמד במקורות')}</h3>
   <p>${esc(t(x.en,x.he))}</p>
   <small>${t('Short excerpts use normalized punctuation. Some links open a full volume. Chatam Sofer’s Bava Metzia commentary was checked in digital text only.','המובאות קצרות ובפיסוק אחיד. חלק מהקישורים פותחים כרך שלם. חידושי החתם סופר לבבא מציעא נבדקו בנוסח דיגיטלי בלבד.')}</small>
   ${x.sections.map((part,i)=>`<details${i===0?' open':''}>
    <summary>${i+1} · ${esc(t(part.title.en,part.title.he))}</summary>
    <div class="bx-compare"><div><p>${esc(t(part.en,part.he))}</p>
     ${excerpts(part.texts.map(j=>r.sources[x.start+j]),t('Texts','מקורות'))}</div>
     ${scans(part.pages.map(j=>x.scans[j]))}</div>
   </details>`).join('')}
  </section>`
  return `<section class="bx-compare bx-print bx-recheck">
   <div><div class="micro">${t('Further study','עיון נוסף')}</div>
    <h3>${t('What the printed sources clarify','מה מתברר מן הדפוסים')}</h3>
    <p>${esc(t(x.en,x.he))}</p>
    <small>${t('Short transcriptions with normalized punctuation. Some links open a full volume.','מובאות קצרות בפיסוק אחיד. חלק מהקישורים פותחים כרך שלם.')}</small>
   </div>
   ${scans(x.scans)}
  </section>`
 }
 function printComparison(r){
  if(!r.scans)return ''
  return `<section class="bx-compare bx-print">
   <div><h3>${t('What the printed pages say','מה כתוב בדפוס')}</h3>
    <p>${esc(t(r.printNote.en,r.printNote.he))}</p>
    <small>${t('Quotations use normalized punctuation. Jerusalem scans open as large PDFs.','מובאות קצרות בפיסוק אחיד. סריקות דפוס ירושלים נפתחות כקובצי PDF גדולים.')}</small></div>
   <div class="bx-excerpts"><div class="micro">${t('View the scans','עיון בסריקות')}</div>
    ${r.scans.map(s=>`<div><span class="bx-cite">${external(s.url,t(s.en,s.he))}${icon('open',15)}</span>
     <blockquote lang="he" dir="rtl">${esc(s.quote)}</blockquote></div>`).join('')}
   </div>
  </section>`
 }
 function focused(r){
  if(!r.focus)return ''
  const f=r.focus
  return `<section class="bx-compare bx-focus">
   <div>
    <div class="micro">${t('Further study · conditional reading','עיון נוסף · הסקה מותנית')}</div>
    <h3>${esc(t(...f.request))}</h3>
    <p>${esc(t(f.en,f.he))}</p>
    ${r.ladder?heatid(r.ladder.heatid):''}
   </div>
   <details open class="bx-guidelines bx-focus-sources">
    <summary>${t('Read the additional sources','עיון במקורות הנוספים')} <bdi>(${r.sources.length-f.start})</bdi></summary>
    ${excerpts(r.sources.slice(f.start),t('Commentaries and responsa','מפרשים ותשובות'))}
   </details>
  </section>`
 }
 function heatid(h){
  const scan=(page,label)=>`<a href="heatid-zeraim-iii.pdf#page=${page}" target="_blank" rel="noopener noreferrer">${esc(label)} ${icon('open',15)}</a>`
  return `<section class="bx-heatid">
    <h3>${t('Arukh HaShulchan HeAtid · Zeraim III','ערוך השולחן העתיד · זרעים ג')}</h3>
    <p>${esc(t(h.en,h.he))}</p>
    ${scan(1,t('Open the four scanned pages','פתיחת ארבעת העמודים הסרוקים'))}
    <small>${t('Mossad Harav Kook, Jerusalem 5706 · HebrewBooks 38169 · Original printed pagination','מוסד הרב קוק, ירושלים תש״ו · היברובוקס 38169 · לפי מספור הדפוס')}</small>
    <div class="bx-excerpts">${h.leaves.map(s=>`<div>
     ${scan(s.page,t(s.en,s.he))}
     <blockquote lang="he" dir="rtl">${esc(s.quote)}</blockquote>
    </div>`).join('')}</div>
  </section>`
 }
 function ladder(extra){
  if(!extra)return ''
  const sheet=extra.secondary
  return `<section class="bx-compare bx-other">
   <div><div class="micro">${t('Later discussion · tentative','דיון מאוחר · מסקנה מסופקת')}</div>
    <h3>${t('Does a ladder count as a separate domain?','האם סולם נחשב רשות אחרת?')}</h3>
    <p>${esc(t(extra.en,extra.he))}</p>
    <small>${esc(t(sheet.en,sheet.he))} ${external(sheet.url,t('Study sheet, source 9','דף המקורות, מקור ט'))}</small></div>
   <div class="bx-excerpts"><div class="micro">${t('Printed question and replies','השאלה והתגובות בדפוס')}</div>
    ${extra.sources.map(s=>`<div><span class="bx-cite">${external(s.url,t(s.en,s.he)+t(' · p. ',' · עמ׳ ')+s.page)}${icon('open',15)}</span>
     <blockquote lang="he" dir="rtl">${esc(s.quote)}</blockquote></div>`).join('')}
   </div>
  </section>`
 }
 function arukh(d){
  const a=d.review.ahs
  const [title,limit]=classification(a.cat)
  const label=d.id==='yd-331-89'?t('Referral to a separate work','הפניה לחיבור אחר'):
   a.parallel?t('Parallel passage','מקור מקביל'):t('Same siman','באותו סימן')
  return `<section class="bx-compare bx-ahs">
   <div>
    <div class="micro">${label} · ${title}</div>
    <h3>${t('Arukh HaShulchan','ערוך השולחן')}</h3>
    <p>${esc(t(a.en,a.he))}</p>
    ${a.cat===d.review.cat?'':`<small>${limit}</small>`}
    ${a.parallel?`<small>${t('This passage comes from a different siman.','מובאה זו נלקחה מסימן אחר.')}</small>`:''}
   </div>
   <div class="bx-excerpts">
    <div class="micro">${t('Text and printed page','נוסח ועמוד סרוק')}</div>
    ${a.sources.map(s=>{
     const col=s.column==='r'?t('right column','טור ימני'):s.column==='l'?t('left column','טור שמאלי'):t('both columns','שני הטורים')
     const loc=t('PDF page '+s.page,'עמוד '+s.page+' בקובץ')+' · '+col
     return `<div>
      <span class="bx-cite">${external(s.url,ahsAddress(s,lang))}${icon('open',15)}</span>
      <blockquote lang="he" dir="rtl">${esc(s.excerpt||s.quote)}</blockquote>
      <span class="bx-cite">${external(s.scan,loc)}${icon('open',15)}</span>
      <small>${t('Scan','סריקה')} · <bdi>HebrewBooks ${esc(s.bookId)}</bdi><br>
       ${t('Text','נוסח')} · <bdi>${esc(s.edition)}</bdi> · ${esc(s.license)}</small>
     </div>`
    }).join('')}
   </div>
  </section>`
 }
 function reading(d,answer){
  if(answer===undefined)return ''
  const r=d.review,[title,note]=classification(r.cat)
  const prior=r.previous
  const courtyard=d.id==='oc-55-16'
  return `<section class="bx-review" data-kind="${r.cat}" aria-labelledby="bx-verdict">
    <header class="bx-assessment">
      <div class="micro">${t('Your prediction','ההשערה שלך')} · ${choices()[answer]} · ${t('All sources','כל המקורות')}</div>
      <h2 tabindex="-1" id="bx-verdict">${title}</h2>
      <small>${note}</small>
      ${library.meta.machloket.includes(d.id)?`<a class="bx-link" href="${href('machloket/'+d.id)}">${t('Test the positions in the Machloket Engine','בדיקת הדעות במנוע המחלוקות')}${icon('arrow',18)}</a>`:''}
    </header>
    ${recheck(r)}
    ${focused(r)}
    ${ladder(r.ladder)}
    ${arukh(d)}
    <div class="bx-compare bx-other">
     <div>
      <div class="micro">${t('Earlier review','העיון הקודם')} · ${classification(r.beforeAhs)[0]}</div>
      <p>${esc(t(r.en,r.he))}</p>
      ${courtyard?`<a class="bx-link" href="${href('play/courts/5/readings')}">${t('Compare the two courtyard readings','השוואת שתי הקריאות בחצרות')}${icon('arrow',18)}</a><small>${t('The one-person limit is a hypothesis about the wording.','ההגבלה ליחיד היא השערה על משמעות הנוסח.')}</small><small>${t('Question raised by ','השאלה הועלתה בידי ')}${external(projectRepo+'/issues/1',t('Ohav Ben Yanai','אוהב בן ינאי')+' (@ohavben)')}</small>`:''}
     </div>
     ${excerpts(r.sources.slice(prior?.sourceCount,r.recheck?.sections?r.recheck.start:r.focus?.start),prior?t('Additional sources','מקורות נוספים'):t('Commentary excerpts','מובאות מהמקורות'))}
    </div>
    ${printComparison(r)}
    ${earlierReadings(r)}
    ${differences(r)}
    <small class="bx-limit">${t('AI-assisted editorial notes for study. The quoted sources and proposed applications do not change the Lean model.','הערות לימודיות שנערכו בסיוע בינה מלאכותית. המקורות והיישומים המוצעים אינם משנים את מודל Lean.')}</small>
    ${help(d)}
  </section>`
 }
 function mount(d){
  const vote=$('#bx-vote'),panel=$('#bx-reading')
  function focusReading(){
   const heading=panel.querySelector('h2')
   heading.focus({preventScroll:true})
   panel.scrollIntoView({block:'start'})
  }
  function refresh(){
   vote.innerHTML=prompt(d)
   panel.hidden=!predictions.has(d.id)
   panel.innerHTML=reading(d,predictions.get(d.id))
   for(const b of vote.querySelectorAll('[data-opinion]'))b.onclick=()=>{
    predictions.set(d.id,Number(b.dataset.opinion))
    refresh()
    focusReading()
   }
   if(!panel.hidden){
    vote.querySelector('[data-show]').onclick=focusReading
    vote.querySelector('[data-reset]').onclick=()=>{
     predictions.delete(d.id)
     refresh()
     vote.querySelector('[data-opinion]').focus()
    }
   }
  }
  refresh()
 }
 return {recheck,arukh,citation,focused,excerpts,printComparison,mount,request,queue,reading,prompt,thread,draft,updateDiscussion,communityNote,freshness}
})()
