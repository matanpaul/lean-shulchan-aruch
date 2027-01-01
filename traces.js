'use strict'
const sourceTraces=(()=>{
 const title=()=>t('From the Tanakh to the Shulchan Aruch','מהתנ״ך לשולחן ערוך')
 const text=pair=>esc(t(...pair))
 const kinds={
  gemara:['Gemara','גמרא'],rishon:['Rishonim','ראשונים'],bridge:['Codification','בדרך לפסיקה'],
  code:['Shulchan Aruch & glosses','שולחן ערוך והגהות'],later:['Later sources','אחרונים']
 }
 const locationOf=id=>{
  const [part,s,k]=id.split('-')
  return {id,part,s:+s,k:+k}
 }
 const link=(id,i,j)=>'trace/'+id+(i===undefined?'':'/'+i+'/'+j)
 const proof=(code,name,style='tr-proof')=>`<details class="${style}"><summary>${icon('code',18)} ${t('Inspect the Lean proof','עיון בהוכחה ב־Lean')}</summary>
  <a download="${name}.lean" href="data:text/plain;charset=utf-8,${encodeURIComponent(code)}">${t('Download','הורדה')} · <bdi>${name}.lean</bdi></a>
  <pre dir="ltr" lang="en">${esc(code)}</pre></details>`
 const art=d=>originArt(d.id)||beyondArt(locationOf(d.id),d.id==='oc-55-16'?6:d.id==='oc-197-2'?8:1)
 const label=d=>cite(locationOf(d.id),true)
 // A study with a ledger credits each excerpt where it stands. The shared line covers the rest.
 const note=d=>`<p class="tr-note">${t('These AI-assisted studies are open for review. Lean checks deductions from our assumptions. Follow the links to check those assumptions against the texts.','העיונים הוכנו בסיוע בינה מלאכותית ופתוחים לביקורת. Lean בודק מה נובע מן ההנחות שלנו. בקישורים תוכלו לבדוק את ההנחות מול המקורות.')}
  ${d?.credits?t('Under each excerpt is the edition it was read in, with that edition’s license. Vowels and cantillation marks are omitted, and in places punctuation. A heading that opens Wikisource is an alternate reading link.','מתחת לכל מובאה מצוינות המהדורה שממנה נקראה והרישיון שלה. הניקוד והטעמים הושמטו, ולעיתים גם הפיסוק. כותרת שמפנה לוויקיטקסט היא קישור חלופי לקריאה.'):
   t('Wikisource excerpts, including the Bavli and Mishneh Torah via Sefaria','מובאות מוויקיטקסט, לרבות הבבלי ומשנה תורה דרך ספריא')+' · '+external('https://creativecommons.org/licenses/by-sa/4.0/','CC BY-SA')+'. '+t('Where an edition is named under an excerpt, that edition’s license applies.','כשמתחת למובאה מצוינת מהדורה, חל הרישיון של אותה מהדורה.')}</p>`
 function share(path){
  route=path
  history.replaceState(null,'',href(route))
  $('.lang').href='#'+t('he','en')+'/'+route
 }
 function spotlight(comparison,addSix){
  const court=comparison.choices[+addSix],table=comparison.choices[2]
  const common=court.filter(n=>table.includes(n))
  const row=(id,name,values)=>`<div><a href="${href(link(id))}">${name} ${icon('arrow',15)}</a><bdi>${values.join(' · ')}</bdi></div>`
  return `<div class="tr-counts">
    ${row('oc-55-16',t('People in the larger courtyard','אנשים בחצר הגדולה'),court)}
    ${row('oc-197-2',t('Grain eaters at the table','אוכלי דגן בסעודה'),table)}
   </div><p>${common.length?t('Seven fits both sets of examples. The courtyard examples alone also allow 6, 8 or 9.','שבעה מתאימים לשתי קבוצות הדוגמאות. דוגמאות החצרות לבדן מתיישבות גם עם 6, 8 או 9.'):
    t('No single cutoff fits both. Arukh HaShulchan explicitly counts six in the larger courtyard with four in the smaller. Six grain eaters fall short for zimmun with God’s name.','אין סף משותף. ערוך השולחן מצרף במפורש שישה בגדולה וארבעה בקטנה. בסעודה שישה אוכלי דגן אינם מספיקים לזימון בהזכרת השם.')}</p>`
 }
 function gallery({studies,comparison},addSix,d,j,panel){
  document.title=title()+' · '+t('Discoveries','תגליות')
  app.innerHTML=`<section class="tr-index gallery">
   <div class="micro">${t('Discoveries · '+studies.length+' studies','תגליות · '+studies.length+' עיונים')}</div>
   <h1>${title()}</h1>
   <p class="tt-guide">${t('Start with a story, a book or a question. Follow the gold path. Open each passage to see what it contributes and what later readers added.','התחילו בסיפור, בספר או בשאלה. עקבו אחרי הקו הזהוב ופתחו את המקורות כדי לראות מה נלמד מכל אחד ומה הוסיפו הדורות הבאים.')}</p>
   ${traceCommunity.invites()}
   ${traceOrigins.features()}
   <section class="tt tt-all" aria-label="${t('Timeline of '+studies.length+' questions','ציר הזמן של '+studies.length+' השאלות')}"></section>
   <p class="tt-key">${t('The lines follow our reading order. A connection need not imply direct influence. Periods are approximate and spacing is schematic.','הקווים מציינים את סדר הקריאה שהצענו. חיבור בין מקורות אינו מעיד בהכרח על השפעה ישירה. התקופות משוערות והמרווחים אינם לפי קנה מידה.')}</p>
   ${traceTime.census(studies)}
   <section class="tr-feature">
    <div><h2>${t('Is six out of ten enough?','האם די בשישה מתוך עשרה?')}</h2>
     <p>${t('How many of ten people must stand in the larger courtyard for a minyan? How many of ten diners must eat grain for zimmun? Test whether the same minimum fits the numerical examples in both passages.','כמה מעשרה אנשים צריכים לעמוד בחצר הגדולה כדי להצטרף למניין? כמה מעשרה סועדים צריכים לאכול דגן כדי לזמן בשם? בדקו אם אותו מספר מזערי מתאים לדוגמאות בשני הסעיפים.')}</p>
     <label><input type="checkbox" id="tr-six" aria-controls="tr-joint" ${addSix?'checked':''}>${t('Add Arukh HaShulchan’s six and four (OC 55:22)','הוספת שישה וארבעה לפי ערוך השולחן (או״ח נה, כב)')}</label>
    </div>
    <div id="tr-joint" aria-live="polite" aria-atomic="true">${spotlight(comparison,addSix)}</div>
    ${proof(comparison.lean,'thresholds')}
   </section>
   <div class="tr-intro"><h2>${t('Follow a question','בעקבות שאלה')}</h2>
   <p>${t('Read the sources in order, then change the facts to see where the two tests diverge.','קראו את המקורות לפי הסדר ושנו את פרטי המקרה כדי לגלות מתי שתי הבדיקות מובילות לתוצאות שונות.')}</p></div>
   <div class="plates">${studies.map((d,i)=>`<a class="plate" href="${href('trace/'+d.id)}">
    <span class="plate-no">${String(i+1).padStart(2,'0')}</span>
    <span class="plate-art" dir="ltr" aria-hidden="true">${art(d)}</span>
    <div class="plate-caption"><div><h2>${text(d.title)}</h2><span>${text(d.origin.sources[0].ref).split(' ·')[0]} ${t('→','←')} ${label(d)}</span></div>${icon('arrow',20)}</div>
   </a>`).join('')}</div>${note()}</section>`
  function sync(){
   share(traceTime.url(d.id,j)+($('#tr-six').checked?'/six':'')+panel)
  }
  traceTime.mount(studies,d,j,(q,n,p)=>{d=q;j=n;panel=p;sync()},false,panel)
  $('#tr-six').onchange=e=>{
   sync()
   $('#tr-joint').innerHTML=spotlight(comparison,e.target.checked)
  }
 }
 function source(d,s,i){
  return `<li class="tr-source">
    <div class="micro">${text(kinds[s.kind])}</div>
    <h3>${external(s.url,t(...s.ref))} <span aria-hidden="true">↗</span></h3>
    <blockquote lang="he" dir="rtl">${esc(s.quote)}</blockquote>${traceOrigins.credit(d,'sources',i)}
    <p>${text(s.note)}</p></li>`
 }
 function verdict(d,i){
  const [a,b]=d.results[i]
  const answer=v=>d.id==='cm-7-11'?(v?t('Barred','מנוע מלחזור'):t('May withdraw','רשאי לחזור')):(v?t('Yes','כן'):t('No','לא'))
  return `<div class="tr-outcomes">${d.models.map((model,j)=>`<div><span>${text(model)}</span><strong>${answer(d.results[i][j])}</strong></div>`).join('')}</div>
  <p class="tr-status">${a===b?t('The tests agree here','כאן התוצאות זהות'):t('This case separates the tests','כאן התוצאות שונות')}</p>`
 }
 function detail(studies,d,i,j,panel,custom){
  const jethro=d.id==='cm-7-11'
  const ix=studies.indexOf(d),next=studies[(ix+1)%studies.length]
  const {part,s,k}=locationOf(d.id)
  const nextDiff=d.results.findIndex(([a,b])=>a!==b)
  document.title=t(...d.title)+' · '+t('Discoveries','תגליות')
  app.innerHTML=`<article class="tr-case">
   <div class="bx-bar"><a href="${href('trace')}">${icon('gallery',17)}${t('All studies','כל העיונים')}</a>
    <bdi>${ix+1} / ${studies.length}</bdi>
    <a href="${href('trace/'+next.id)}">${t('Next','הבא')} · ${label(next)}${icon('arrow',16)}</a></div>
   <section class="tr-heading"><div>
    <a class="micro" href="${href(readPath(part,s,k))}">${icon('book',18)}${cite({part,s,k})}</a>
    <h1>${text(d.title)}</h1><p>${text(d.question)}</p>
    ${traceCommunity.study(d.id)}
    <div class="tr-actions">
    ${jethro?`<a class="tr-original js-enter" href="${href('jethro/well')}">${icon('book',17)}${t('Jethro · Start the interactive story','יתרו · לסיפור האינטראקטיבי')}</a>`:''}
    <button class="tr-graph tr-original" aria-controls="tt-pan">${icon('gallery',17)}${t('Explore the flow graph','לתרשים הזרימה')}</button>
    ${jethro?`<button class="jt-town-link tr-original">${icon('book',17)}${t('Explore public appointments','למינוי דיינים בקהילה')}</button>`:''}
    <button class="tr-jump tr-original" >${icon('play',17)}${t('Jump to the Lean comparison','לבדיקה ב־Lean')}</button></div>
   </div><figure><div class="tr-art" dir="ltr" aria-hidden="true">${art(d)}</div>
    <figcaption>${library.meta.beyond.includes(d.id)?`<a class="tr-original" href="${href('beyond/'+d.id+'/1')}">${t('Try the illustrated question','לניסוי המאויר')} ${icon('arrow',16)}</a>`:`<a class="tr-original" href="${href(readPath(part,s,k))}">${t('Read the complete text','לקריאת הסעיף')} ${icon('book',16)}</a>`}</figcaption></figure></section>
   <section class="tt tt-one" aria-label="${t('Source timeline','ציר הזמן של המקורות')}"></section>
   ${jethro?traceJethro.experiment(d):''}
   <div class="tr-study${jethro?' jt-study':''}">
    ${jethro?traceJethro.town():''}
    <section class="tr-chain"><h2>${t('Follow the sources','בעקבות המקורות')}</h2>
     <ol>${d.sources.map((s,i)=>source(d,s,i)).join('')}</ol>
     <a class="tr-original" href="${href(readPath(part,s,k))}">${icon('book',17)}${t('Read the complete se’if','לסעיף המלא')}</a>
    </section>
    <section class="tr-check tr-private">
     ${jethro?`<div class="micro">${t('Private consent · CM 22:1','קבלת בעל דין · חו״מ כב, א')}</div>
      <h2>${t('A litigant accepts a disqualified judge','בעל דין מקבל עליו דיין פסול')}</h2>
      <p>${t('Keep the person fixed. Change the number of seats, the timing or the kinyan. A kinyan is a formal act of commitment.','כאן הדיין נשאר פסול. שנו את מספר המושבים שהוא ממלא, את מועד החזרה או את קיומו של קניין, מעשה רשמי של התחייבות.')}</p>`:`<h2>${t('Test the assumptions','בדיקת ההנחות')}</h2>`}

     <p>${text(d.predicate)}</p>
     <fieldset id="tr-choice"><legend>${t('Choose a case','בחירת מקרה')}</legend>
      ${d.scenarios.map((scenario,j)=>`<label><input type="radio" name="scenario" value="${j}" ${i===j?'checked':''}><span>${text(scenario)}</span></label>`).join('')}
     </fieldset>
     <div id="tr-verdict" aria-live="polite" aria-atomic="true">${verdict(d,i)}</div>
     <button class="tr-change">${icon('play',16)}<span></span></button>
     ${jethro?`<div class="tr-finding"><h3>${t('What changes the answer?','מה משנה את התשובה?')}</h3>
      <p>${t('Of eight possible combinations, only one separates the two readings. A disqualified judge stands in for three, judgment is complete and there was no kinyan. Change any one fact and the two readings agree.','מתוך שמונה צירופים רק אחד מבחין בין שתי הקריאות. דיין פסול בא במקום שלושה, הדין נגמר ולא נעשה קניין. משנים פרט אחד והקריאות מסכימות.')}</p></div>
      <button class="tr-original jt-back">${t('Compare both judges above','להשוואת שני הדיינים למעלה')} ${icon('arrow',14)}</button>`:`<div class="tr-finding"><h3>${t('What Lean shows','מה מצאנו בעזרת Lean')}</h3>
      <p>${text(d.discovery)}</p></div>
     <h3>${t('Limits of the comparison','גבולות ההשוואה')}</h3>
     <p>${text(d.limit)}</p>${d.addendum?`
     <h3>${text(d.addendum.title)}</h3>
     <p>${text(d.addendum.text)}</p>`:''}`}
     ${proof(d.lean,d.id)}
    </section>
   </div>${note(d)}</article>`
  function sync(){
   const board=custom?'/p'+custom:''
   share(panel||board?'trace/'+d.id+'/'+i+'/'+j+board+panel:link(d.id,i,j))
  }
  const showGraph=traceTime.mount(studies,d,j,(_,n,p)=>{j=n;panel=p;sync()},true,panel)
  const select=$('#tr-choice'),button=$('.tr-change')
  function prompt(){
   const [a,b]=d.results[i]
   button.querySelector('span').textContent=a===b?t('Show a difference','למקרה שבו התוצאות שונות'):t('Try another case','למקרה אחר')
  }
  if(jethro){
   $('.jt-town-link').onclick=()=>{
    panel='/town'
    sync()
    $('.jt-town').scrollIntoView({block:'start'})
   }
   $('.jt-back').onclick=()=>$('.tr-jump').click()
   $('.tr-jump').onclick=()=>{
    panel='/test'
    sync()
    $('.jt-controls input').focus({preventScroll:true})
    $('.jt-lab').scrollIntoView({block:'start'})
   }
  }else $('.tr-jump').onclick=()=>{
   select.elements[i].focus({preventScroll:true})
   $('.tr-check').scrollIntoView({block:'start'})
  }
  function choose(index,bits,target,answers){
   if(target)panel=target
   if(index>=0)i=index
   custom=bits
   for(const radio of select.elements)radio.checked=+radio.value===index
   sync()
   $('#tr-verdict').innerHTML=index<0?`<p>${t('Using the switches above.','לפי המתגים למעלה.')}</p>`+verdict({...d,results:[answers]},0):verdict(d,i)
   prompt()
  }
  const setCase=jethro?traceJethro.wire(d,i,custom,choose):null
  select.onchange=e=>{
   const index=+e.target.value
   choose(index,setCase?setCase(index):'',setCase?'/private':'')
  }
  button.onclick=()=>{
   const [a,b]=d.results[i]
   select.elements[a===b?nextDiff:(i+1)%d.scenarios.length].click()
  }
  prompt()
  return showGraph
 }
 async function open(parts,turn){
  route=parts[1]==='six'?'trace/six':'trace'
  chrome()
  app.innerHTML=`<p class="bx-status">${t('Opening studies…','העיונים נטענים…')}</p>`
  const data=await loadBook('traces')
  if(turn!==token)return
  const d=data.studies.find(x=>x.id===parts[1])
  const position=q=>/^\d+$/.test(parts[3])&&+parts[3]<q.sources.length?+parts[3]:0
  const panel=/^(?:shared|citation|principle(?:-[a-z]+(?:-[01x]{8}|-[1-9]{2})?)?|root[0-9]{1,2})$/.test(parts.at(-1))?'/'+parts.at(-1):''
  if(!d){
   const q=parts[1]==='map'&&data.studies.find(x=>x.id===parts[2])
   const addSix=parts[1]==='six'||(q&&parts[4]==='six')
   if(q){
    route=traceTime.url(q.id,position(q))+(addSix?'/six':'')+panel
    chrome()
   }
   return gallery(data,addSix,q||data.studies.find(x=>x.id==='cm-7-11'),q?position(q):0,q?panel:'/root1')
  }
  const j=position(d)
  const intro=parts.length===2
  const i=intro&&d.id==='cm-7-11'?1:/^\d+$/.test(parts[2])&&+parts[2]<d.scenarios.length?+parts[2]:0
  const custom=d.id==='cm-7-11'&&/^p[01]{8}$/.test(parts[4])?parts[4].slice(1):''
  const entry=intro?'/root'+(d.id==='cm-7-11'?1:d.id==='oc-55-1'?2:0):panel
  route=intro?'trace/'+d.id:panel?'trace/'+d.id+'/'+i+'/'+j+panel:link(d.id,i,j)
  const {part,s,k}=locationOf(d.id)
  lastRead=readPath(part,s,k)
  chrome()
  const showGraph=detail(data.studies,d,i,j,entry,custom)
  if(parts[4]==='flow')showGraph()
  else if(panel.startsWith('/principle')&&$('.ci-experiment'))
   $('.ti-finding').scrollIntoView({block:'start'})
  if(panel.startsWith('/root')&&traceOrigins.sourceKey(d,panel.slice(1))>=0)
   $('.or-roots').scrollIntoView({block:'start'})
  if(parts[4]==='lean'||(d.id==='cm-7-11'&&['limit','test'].includes(parts.at(-1))))$('.tr-jump').click()
  if(d.id==='cm-7-11'&&['town','private'].includes(parts.at(-1))){
   const target=parts.at(-1)
   share('trace/'+d.id+'/'+i+'/'+j+(custom?'/p'+custom:'')+'/'+target)
   $(target==='town'?'.jt-town':'.tr-private').scrollIntoView({block:'start'})
  }
 }
 return {open,proof}
})()
