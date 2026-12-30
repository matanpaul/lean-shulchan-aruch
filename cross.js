'use strict'
const crossBook=(()=>{
 const volumes=['oc','yd','eh','cm']
 const pairOf=(a,b)=>volumes.filter(p=>[a,b].some(r=>volume(r)===p)).join('-')
 const volume=ref=>{const p=ref.split('-')[0];return volumes.includes(p)?p:'eh'}
 const tr=pair=>esc(t(...pair))
 const title=()=>t('Across books','בין החלקים')
 const short=p=>t(p.toUpperCase(),{oc:'או״ח',yd:'יו״ד',eh:'אה״ע',cm:'חו״מ'}[p])
 const group=g=>tr({
  four:['All four books','כל ארבעת החלקים'],experience:['Personal standards','מידת האדם'],evidence:['Evidence and presumptions','ראיות וחזקות'],
  intent:['Intent and conditions','כוונה ותנאים'],loss:['Preventing loss','דבר האבד']
 }[g])
 const verdict=s=>tr({same:['Matches throughout','התאמה בכל המצבים'],split:['Counterexample','דוגמה נגדית'],open:['Inconclusive','אין הכרעה']}[s])
 const result=r=>r.includes('y')&&r.includes('n')?'split':r.includes('?')?'open':'same'
 const outcome=r=>tr({same:['Answers agree','התשובות תואמות'],split:['Answers differ','התשובות שונות'],open:['Open question','שאלה פתוחה']}[result(r)])
 const badge=v=>`<b class="mk-badge" data-answer="${v}">${v==='y'?t('Yes','כן'):v==='n'?t('No','לא'):t('Open','לא הוכרע')}</b>`
 function addressOf(ref){
  const [part,s,k]=ref.split('-')
  return {part,s:+s,k:+k}
 }
 function label(ref,compact=true){return esc(cite(addressOf(ref),compact))}
 function source(ref,row){
  const {part,s,k}=addressOf(ref)
  return `<a class="cb-source" href="${href(readPath(part,s,k||1,row))}">${label(ref,false)}${icon('arrow',15)}</a>`
 }
 const path=(d,i)=>'cross/'+d.id+'/'+i
 const levels=['tests','matches','refs']
 const base=mode=>mode==='tests'?'cross':'cross/'+mode
 const pairs=volumes.flatMap((v,i)=>volumes.slice(i+1).map(w=>v+'-'+w))
 const heading=m=>tr({tests:['Experiments','ניסויים'],matches:['Shared conditions','תנאים משותפים'],refs:['Cross-references','הפניות']}[m])
 function gallery(data,mode,chosen){
  const tests=Object.values(data.tests)
  const collections={tests,matches:data.matches,refs:data.refs}
  const counts=Object.fromEntries(levels.map(k=>[k,collections[k].length]))
  const flagged=data.matches.filter(m=>m.review).length
  const matchCount=tests.filter(d=>d.status==='same').length
  const explanations={
   tests:t('Try the same facts in different books. See when a principle carries over and find the smallest change that breaks the analogy.','בדקו אותן עובדות בחלקים שונים. מתי הכלל עובר מחלק לחלק, ואיזה שינוי מזערי מפר את ההתאמה?'),
   matches:t('These pairs share a complete Hebrew condition in the indexed readings. The first '+flagged+' use opposing terms. Read the individual reviews before drawing a conclusion.','בכל זוג מופיע אותו תנאי עברי שלם בקריאות המקודדות. ב־'+flagged+' הזוגות הראשונים לשונות מנוגדות. עיינו בבדיקה הפרטנית לפני הסקת מסקנה.'),
   refs:t('Follow a reference in the edition from one book to another. A reference to a whole siman opens its first seif. The index records detected wording, without asserting who wrote it.','עקבו אחרי הפניות שנמצאו בנוסח בין חלקים שונים. הפניה לסימן שלם נפתחת בסעיף הראשון. המפתח מתעד את הלשון בלי לקבוע מי כתב אותה.')
  }
  const caption=mode==='tests'?t('Test a principle','בדיקת עיקרון'):mode==='matches'?t('Find a shared condition','חיפוש תנאי משותף'):t('Follow a citation','מעקב אחר הפניה')
  let selected=pairs.includes(chosen)?chosen:''
  const here=()=>base(mode)+(selected?'/'+selected:'')
  route=here()
  chrome()
  const rows=collections[mode].map(d=>{
   const a=mode==='matches'?data.rows[d.left]:null,b=a?data.rows[d.right]:null
   const refs=mode==='tests'?d.sides.map(s=>s.ref):a?[a.ref,b.ref]:[d.ref,d.target]
   const terms=refs.flatMap(r=>[r, label(r),label(r,false),names[addressOf(r).part],books[addressOf(r).part].he])
   const content=mode==='tests'?[...d.title,...d.question,...d.principle,...d.limit,...d.facts.flat(),...d.sides.flatMap(s=>[s.quote,...s.reason,...s.setting,...s.voice,...(s.also||[]).flatMap(q=>[q.quote,q.ref,label(q.ref)])])]:
    a?[a.guard,englishFact(a.guard),a.outcome,b.outcome,...(d.review||[])]:[d.before,d.phrase,d.after]
   return {d,a,b,pair:refs.length===2?pairOf(...refs):'',terms:normal([...terms,...content].join(' '))}
  })
  const filters=mode==='tests'?[['',t('All results','כל התוצאות')],['split',verdict('split')],['same',verdict('same')]]:
   mode==='matches'?[['',t('All pairs','כל הזוגות')],['review',t('Opposing terms','לשונות מנוגדות')]]:
   [['',t('All targets','כל היעדים')],['exact',t('Specified seif','סעיף מפורש')],['chapter',t('Whole siman','סימן שלם')]]
  app.innerHTML=`<div class="mk cb">
   <div class="cb-lead"><div>
    <div class="micro">${t('Four books · Six pairings','ארבעה חלקים · שישה צירופים')}</div>
    <h1>${title()}</h1><p>${explanations[mode]}</p></div>
    <div class="cb-matrix"><span class="micro">${t('Select a book pair','בחרו זוג חלקים')}</span>
     <div>${pairs.map(p=>`<button data-pair="${p}" title="${p.split('-').map(book).join(' · ')}"><bdi>${p.split('-').map(short).join(' · ')}</bdi><strong>${rows.filter(r=>r.pair===p).length}</strong></button>`).join('')}</div></div>
   </div>
   <div class="cb-tabs">${levels.map(k=>`<a data-mode="${k}" href="${href(base(k))}" ${k===mode?'aria-current="page"':''}>${heading(k)} <bdi>${counts[k]}</bdi></a>`).join('')}</div>
   <a class="dp-link" href="${href(mode==='refs'?'dependencies/references':mode==='matches'?'dependencies/inputs':'dependencies')}">${t('Explore the dependency graph','עיון במפת התלויות')} ${icon('arrow',16)}</a>
   <div class="cb-controls">
    <input type="search" dir="auto" id="cb-query" aria-label="${caption}" placeholder="${t('Search by text or seif, e.g. OC 640:4','חיפוש לפי לשון או סעיף, למשל או״ח תר״מ ד׳')}">
    <select id="cb-filter" aria-label="${t('Filter results','סינון תוצאות')}">${filters.map(([v,name])=>`<option value="${v}">${name}</option>`).join('')}</select>
    <button id="cb-reset">${t('Clear filters','ניקוי סינון')}</button><output id="cb-count"></output>
   </div>
   <p class="mk-note">${mode==='tests'?t(matchCount+' comparisons match throughout. A counterexample limits the proposed analogy. It need not be a contradiction.',matchCount+' השוואות תואמות בכל המצבים. דוגמה נגדית מגבילה את ההשוואה ואינה בהכרח סתירה.'):t('The two Even HaEzer appendices are grouped with their book.','שני הנספחים לאבן העזר נמנים עם החלק הזה.')}</p>
   <div id="cb-list" class="${mode==='tests'?'mk-grid':'cb-list'}"></div>
   <button id="cb-more">${t('Show more','הצגת תוצאות נוספות')}</button>
  </div>`
  const query=$('#cb-query'),filter=$('#cb-filter'),list=$('#cb-list')
  function card({d,a,b}){
   if(mode==='tests'){
    const initial=d.rows.findIndex(r=>result(r)==='split')
    if(d.group==='four')return `<a class="cb-test cb-four" href="${href(path(d,0))}">
      <div><div class="micro">${group(d.group)}</div><h2>${tr(d.title)}</h2>
       <p>${tr(d.principle)}</p><small>${t('Try all four','השוו את כל החלקים')} ${icon('arrow',17)}</small></div>
      <div class="cb-mini"><small>${t('Does unspoken intent take effect?','האם הכוונה בלב מועילה?')}</small>${d.sides.map((s,i)=>`<div><bdi>${label(s.ref)}</bdi>${badge(d.rows[0][i])}</div>`).join('')}</div></a>`
    return `<a class="cb-test" href="${href(path(d,Math.max(0,initial)))}">
     <div class="micro">${group(d.group)}</div><h2>${tr(d.title)}</h2>
     <p>${d.sides.map(s=>label(s.ref)).join(' · ')}</p>
     <small data-status="${d.status}">${verdict(d.status)} ${icon('arrow',17)}</small></a>`
   }
   if(a){
    const reading=r=>`<div>${source(r.ref,r.index)}<small>${layer(r.layer)} · ${role(r.role)}</small><blockquote lang="he" dir="rtl">${esc(r.outcome)}</blockquote></div>`
    return `<article><div class="cb-summary"><bdi lang="he">${esc(a.guard)}</bdi>${lang==='en'&&(/[!+~]/.test(a.guard)||englishFact(a.guard)!==a.guard)?`<span>${condition(a.guard)}</span>`:''}${d.review?`<small>${t('Opposing terms','לשונות מנוגדות')}</small>`:''}</div>
     <div class="cb-pair">${reading(a)}${reading(b)}</div>
     ${d.review?`<p>${tr(d.review)}</p>`:''}
     ${a.ref==='oc-537-1'&&b.ref==='yd-380-4'?`<a class="cb-source" href="${href('cross/preventing-loss/1')}">${t('Test who may work','בדקו מי רשאי לעבוד')} ${icon('arrow',15)}</a>`:''}</article>`
   }
   return `<article><div class="cb-pair">
    <div><small>${t('From','מקור')}</small>${source(d.ref)}</div>
    <div><small>${addressOf(d.target).k?t('To seif','יעד בסעיף'):t('To siman','יעד בסימן')}</small>${d.valid?source(d.target):label(d.target)+' · '+t('Unresolved','טעון בירור')}</div>
   </div><blockquote lang="he" dir="rtl">${esc(d.before)}<mark>${esc(d.phrase)}</mark>${esc(d.after)}</blockquote></article>`
  }
  let visible=24
  function renderRows(more=false){
   const q=normal(query.value),f=filter.value
   if(!more)visible=24
   const hit=rows.filter(({pair,terms,d})=>(!selected||pair===selected)&&terms.includes(q)&&
    (!f||(mode==='tests'?d.status===f:mode==='matches'?!!d.review:!!addressOf(d.target).k===(f==='exact'))))
   $('#cb-count').textContent=hit.length+' / '+rows.length
   list.innerHTML=hit.slice(0,visible).map(card).join('')||`<p>${t('No matches. Try a different pair or clear the filters.','אין תוצאות. בחרו זוג אחר או נקו את הסינון.')}</p>`
   $('#cb-more').hidden=hit.length<=visible
   for(const el of app.querySelectorAll('[data-pair]'))el.setAttribute('aria-pressed',el.dataset.pair===selected)
   for(const a of app.querySelectorAll('.cb-tabs a'))a.href=href(base(a.dataset.mode)+(selected?'/'+selected:''))
   if(route!==here()){route=here();history.replaceState(null,'',href(route));chrome()}
  }
  query.oninput=filter.onchange=()=>renderRows()
  $('#cb-more').onclick=()=>{visible+=24;renderRows(true)}
  $('#cb-reset').onclick=()=>{selected=query.value=filter.value='';renderRows()}
  for(const btn of app.querySelectorAll('[data-pair]'))btn.onclick=()=>{selected=selected===btn.dataset.pair?'':btn.dataset.pair;renderRows()}
  renderRows()
 }
 function detail(data,d,start){
  const all=Object.values(data.tests),pos=all.indexOf(d)
  const next=all[(pos+1)%all.length]
  let mask=Number.isInteger(start)&&start>=0&&start<d.rows.length?start:0
  route=path(d,mask)
  chrome()
  const headers=d.sides.map(s=>label(s.ref))
  const witness=q=>`<blockquote lang="he" dir="rtl">${esc(q.quote)}</blockquote>${source(q.ref)}`
  const table=d.rows.map((row,i)=>`<tr>
    <td><button type="button" data-mask="${i}">${d.facts.filter((_,j)=>i&(1<<j)).map(tr).join(' · ')||t('No facts selected','ללא סימון')}</button></td>
    ${[...row].map(v=>`<td>${badge(v)}</td>`).join('')}</tr>`).join('')
  app.innerHTML=`<div class="mk cb">
   <div class="mk-nav"><a href="${href('cross')}">${title()}</a><a href="${href(path(next,0))}">${t('Next','הבא')} · ${tr(next.title)}</a></div>
   <div class="micro">${group(d.group)} · ${headers.join(' · ')}</div>
   <h1>${tr(d.title)}</h1><p class="mk-limit">${tr(d.principle)}</p>
   <div class="mk-desk">
    <fieldset><legend>${tr(d.question)}</legend>
     ${d.facts.map((f,j)=>`<label><input type="checkbox" data-bit="${j}"><span>${tr(f)}</span></label>`).join('')}
     <button id="cb-clear">${t('Reset facts','איפוס העובדות')}</button>
    </fieldset>
    <div class="mk-path"><div aria-live="polite" id="cb-result"></div><button id="cb-change"></button></div>
   </div>
   <a class="dp-link" id="dp-cross"></a>
   <section class="mk-positions">${d.sides.map((s,i)=>`<article>
     <div class="micro">${tr(s.voice)}</div><h2>${label(s.ref,false)}</h2>
     <p>${tr(s.setting)}</p><div class="mk-effect">${tr(s.reason)}</div>
     ${witness(s)}${(s.also||[]).map(witness).join('')}</article>`).join('')}
   </section>
   <div class="cb-bound"><h2>${t('Where the comparison stops','גבולות ההשוואה')}</h2><p>${tr(d.limit)}</p></div>
   <details class="cb-table ${d.group==='four'?'cb-wide':''}"><summary>${t('Try every setting','בדיקת כל הצירופים')} · ${d.rows.length}</summary>
    <table><thead><tr><th>${t('Selected facts','עובדות שנבחרו')}</th>${headers.map(h=>`<th>${h}</th>`).join('')}</tr></thead>
     <tbody>${table}</tbody></table></details>
   <div class="mk-proof"><a download href="cross/${d.id}.lean">${t('Download Lean proof','הורדת הוכחת Lean')} ↓</a>
   <a href="${href('cross/matches'+(d.sides.length===2?'/'+pairOf(...d.sides.map(s=>s.ref)):''))}">${t('Find shared conditions','איתור תנאים משותפים')} ${icon('arrow',15)}</a>
   <p>${t('These are proposed readings for study. Lean checks the results within the assumptions above.','אלו קריאות מוצעות ללימוד. Lean בודק את התוצאות במסגרת ההנחות שהוצגו.')}</p></div>
  </div>`
  const boxes=app.querySelectorAll('[data-bit]'),change=$('#cb-change')
  function update(i){
   mask=i
   const graph=$('#dp-cross')
   graph.href=href('dependencies/'+(d.group==='four'?'private-intent':d.id)+'/'+d.id+'/'+i+'/1')
   graph.textContent=t('Change a principle with these facts','שינוי עיקרון עם העובדות האלה')
   const row=d.rows[i],target=d.nearest[i]
   boxes.forEach((b,j)=>b.checked=!!(i&(1<<j)))
   app.querySelectorAll('[data-mask]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.mask===i))
   const action=target==null?'':d.facts.map((f,j)=>
    (i^target)&(1<<j)?`<li>${target&(1<<j)?t('Select','סמנו'):t('Clear','בטלו')} “${tr(f)}”</li>`:'').join('')
   $('#cb-result').innerHTML=`<div class="micro">${outcome(row)}</div>
    <p>${headers.map((name,j)=>`<span>${name} ${badge(row[j])}</span>`).join('')}</p>
    ${action?`<small>${t('A smallest change','שינוי מזערי')}</small><ul>${action}</ul>`:
       `<p>${d.status==='same'?t('The readings agree in all '+d.rows.length+' settings.','שתי הקריאות נותנות אותה תשובה בכל '+d.rows.length+' המצבים.'):t('No opposite result within these assumptions.','אין תוצאה הפוכה במסגרת ההנחות.')}</p>`}`
   change.hidden=target==null
   if(target!=null)change.textContent=result(d.rows[target])==='split'?t('Try the counterexample','בדקו דוגמה נגדית'):t('Find agreement','מצאו התאמה')
   route=path(d,mask)
   history.replaceState(null,'',href(route))
   chrome()
  }
  boxes.forEach((b,j)=>b.onchange=()=>update(mask^(1<<j)))
  app.querySelectorAll('[data-mask]').forEach(b=>b.onclick=()=>update(+b.dataset.mask))
  change.onclick=()=>update(d.nearest[mask])
  $('#cb-clear').onclick=()=>update(0)
  update(mask)
 }
 async function open(parts,turn){
  const data=await loadBook('cross')
  if(turn!==token)return
  const d=Object.hasOwn(data.tests,parts[1])?data.tests[parts[1]]:null
  document.title=(d?t(...d.title):title())+' · '+t('Shulchan Aruch Lab','מעבדת שולחן ערוך')
  if(d)return detail(data,d,Number(parts[2]))
  const mode=levels.includes(parts[1])?parts[1]:'tests'
  gallery(data,mode,mode==='tests'?parts[1]:parts[2])
 }
 return {open}
})()
