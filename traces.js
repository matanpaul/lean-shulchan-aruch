'use strict'
const sourceTraces=(()=>{
 const title=()=>t('From the Gemara to the Shulchan Aruch','מהגמרא לשולחן ערוך')
 const text=pair=>esc(t(...pair))
 const kinds={
  gemara:['Gemara','גמרא'],rishon:['Rishonim','ראשונים'],bridge:['Codification','בדרך לפסיקה'],
  code:['Shulchan Aruch & glosses','שולחן ערוך והגהות'],later:['Later sources','אחרונים']
 }
 const locationOf=id=>{
  const [part,s,k]=id.split('-')
  return {id,part,s:+s,k:+k}
 }
 const link=(id,i=0,j=0)=>'trace/'+id+(i||j?'/'+i:'')+(j?'/'+j:'')
 const proof=(code,name,style='tr-proof')=>`<details class="${style}"><summary>${icon('code',18)} ${t('Inspect the Lean proof','עיון בהוכחה ב־Lean')}</summary>
  <a download="${name}.lean" href="data:text/plain;charset=utf-8,${encodeURIComponent(code)}">${t('Download','הורדה')} · <bdi>${name}.lean</bdi></a>
  <pre dir="ltr" lang="en">${esc(code)}</pre></details>`
 const art=d=>beyondArt(locationOf(d.id),d.id==='oc-55-16'?6:d.id==='oc-197-2'?8:1)
 const label=d=>cite(locationOf(d.id),true)
 const note=()=>`<p class="tr-note">${t('These AI-assisted studies are open for review. Lean checks deductions from our assumptions. Follow the links to check those assumptions against the texts.','העיונים הוכנו בסיוע בינה מלאכותית ופתוחים לביקורת. Lean בודק מה נובע מן ההנחות שלנו. בקישורים תוכלו לבדוק את ההנחות מול המקורות.')}
  ${t('Wikisource excerpts, including the Bavli and Mishneh Torah via Sefaria','מובאות מוויקיטקסט, לרבות הבבלי ומשנה תורה דרך ספריא')} · ${external('https://creativecommons.org/licenses/by-sa/4.0/','CC BY-SA')}</p>`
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
   <div class="micro">${t('Discoveries · Ten studies','תגליות · עשרה עיונים')}</div>
   <h1>${title()}</h1>
   <p class="tt-guide">${t('Follow one question through the centuries or explore all ten paths. Gold follows the selected question. Lines cross freely. Select a named point to explore its connections.','עקבו אחרי שאלה אחת לאורך הדורות או עברו בין עשרת המסלולים. הזהב מסמן את השאלה שנבחרה. חצייה של קווים לבדה אינה מעידה על קשר. בחרו נקודה עם שם כדי לחקור את הקשרים.')}</p>
   <section class="tt tt-all" aria-label="${t('Timeline of ten questions','ציר הזמן של עשר השאלות')}"></section>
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
   <div class="plates">${studies.map((d,i)=>`<a class="plate" href="${href(link(d.id))}">
    <span class="plate-no">${String(i+1).padStart(2,'0')}</span>
    <span class="plate-art" dir="ltr" aria-hidden="true">${art(d)}</span>
    <div class="plate-caption"><div><h2>${text(d.title)}</h2><span>${text(d.sources[0].ref)} ${t('→','←')} ${label(d)}</span></div>${icon('arrow',20)}</div>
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
 function source(s){
  return `<li class="tr-source">
    <div class="micro">${text(kinds[s.kind])}</div>
    <h3>${external(s.url,t(...s.ref))} <span aria-hidden="true">↗</span></h3>
    <blockquote lang="he" dir="rtl">${esc(s.quote)}</blockquote>
    <p>${text(s.note)}</p></li>`
 }
 function verdict(d,i){
  const [a,b]=d.results[i]
  return `<div class="tr-outcomes">${d.models.map((model,j)=>`<div><span>${text(model)}</span><strong>${d.results[i][j]?t('Yes','כן'):t('No','לא')}</strong></div>`).join('')}</div>
  <p class="tr-status">${a===b?t('The tests agree here','כאן התוצאות זהות'):t('This case separates the tests','כאן התוצאות שונות')}</p>`
 }
 function detail(studies,d,i,j,panel){
  const ix=studies.indexOf(d),next=studies[(ix+1)%studies.length]
  const {part,s,k}=locationOf(d.id)
  const nextDiff=d.results.findIndex(([a,b])=>a!==b)
  document.title=t(...d.title)+' · '+t('Discoveries','תגליות')
  app.innerHTML=`<article class="tr-case">
   <div class="bx-bar"><a href="${href('trace')}">${icon('gallery',17)}${t('All studies','כל העיונים')}</a>
    <bdi>${ix+1} / ${studies.length}</bdi>
    <a href="${href(link(next.id))}">${t('Next','הבא')} · ${label(next)}${icon('arrow',16)}</a></div>
   <section class="tr-heading"><div>
    <a class="micro" href="${href(readPath(part,s,k))}">${icon('book',18)}${cite({part,s,k})}</a>
    <h1>${text(d.title)}</h1><p>${text(d.question)}</p>
    <div class="tr-actions">
    <button class="tr-graph tr-original" aria-controls="tt-pan">${icon('gallery',17)}${t('Explore the flow graph','לתרשים הזרימה')}</button>
    <button class="tr-jump tr-original">${icon('play',17)}${t('Jump to the Lean comparison','לבדיקה ב־Lean')}</button></div>
   </div><figure><div class="tr-art" dir="ltr" aria-hidden="true">${art(d)}</div>
    <figcaption><a class="tr-original" href="${href('beyond/'+d.id+'/1')}">${t('Try the illustrated question','לניסוי המאויר')} ${icon('arrow',16)}</a></figcaption></figure></section>
   <section class="tt tt-one" aria-label="${t('Source timeline','ציר הזמן של המקורות')}"></section>
   <div class="tr-study">
    <section><h2>${t('Follow the sources','בעקבות המקורות')}</h2>
     <ol>${d.sources.map(source).join('')}</ol>
     <a class="tr-original" href="${href(readPath(part,s,k))}">${icon('book',17)}${t('Read the complete se’if','לסעיף המלא')}</a>
    </section>
    <section class="tr-check"><h2>${t('Test the assumptions','בדיקת ההנחות')}</h2>
     <p>${text(d.predicate)}</p>
     <fieldset id="tr-choice"><legend>${t('Choose a case','בחירת מקרה')}</legend>
      ${d.scenarios.map((scenario,j)=>`<label><input type="radio" name="scenario" value="${j}" ${i===j?'checked':''}><span>${text(scenario)}</span></label>`).join('')}
     </fieldset>
     <div id="tr-verdict" aria-live="polite" aria-atomic="true">${verdict(d,i)}</div>
     <button class="tr-change">${icon('play',16)}<span></span></button>
     <div class="tr-finding"><h3>${t('What Lean shows','מה מצאנו בעזרת Lean')}</h3>
      <p>${text(d.discovery)}</p></div>
     <h3>${t('Limits of the comparison','גבולות ההשוואה')}</h3>
     <p>${text(d.limit)}</p>
     ${proof(d.lean,d.id)}
    </section>
   </div>${note()}</article>`
  function sync(){share(panel?'trace/'+d.id+'/'+i+'/'+j+panel:link(d.id,i,j))}
  const showGraph=traceTime.mount(studies,d,j,(_,n,p)=>{j=n;panel=p;sync()},true,panel)
  const select=$('#tr-choice'),button=$('.tr-change')
  function prompt(){
   const [a,b]=d.results[i]
   button.querySelector('span').textContent=a===b?t('Show a difference','למקרה שבו התוצאות שונות'):t('Try another case','למקרה אחר')
  }
  $('.tr-jump').onclick=()=>{
   select.elements[i].focus({preventScroll:true})
   $('.tr-check').scrollIntoView({block:'start'})
  }
  select.onchange=e=>{
   i=+e.target.value
   sync()
   $('#tr-verdict').innerHTML=verdict(d,i)
   prompt()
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
  const panel=['shared','citation','principle'].includes(parts.at(-1))?'/'+parts.at(-1):''
  if(!d){
   const q=parts[1]==='map'&&data.studies.find(x=>x.id===parts[2])
   const addSix=parts[1]==='six'||(q&&parts[4]==='six')
   if(q){
    route=traceTime.url(q.id,position(q))+(addSix?'/six':'')+panel
    chrome()
   }
   return gallery(data,addSix,q||data.studies.find(x=>x.id==='oc-671-2'),q?position(q):2,panel)
  }
  const j=position(d)
  const i=/^\d+$/.test(parts[2])&&+parts[2]<d.scenarios.length?+parts[2]:0
  route=panel?'trace/'+d.id+'/'+i+'/'+j+panel:link(d.id,i,j)
  const {part,s,k}=locationOf(d.id)
  lastRead=readPath(part,s,k)
  chrome()
  const showGraph=detail(data.studies,d,i,j,panel)
  if(parts[4]==='flow')showGraph()
  if(parts[4]==='lean')$('.tr-jump').click()
 }
 return {open,proof}
})()
