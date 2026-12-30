'use strict'
const machloket=(()=>{
 const title=()=>t('Machloket Engine','מנוע המחלוקות')
 const tr=pair=>esc(t(...pair))
 const answer=value=>value==='y'?t('Yes','כן'):value==='n'?t('No','לא'):t('Open','לא הוכרע')
 const verdict=(m,i)=>m.rules.map(r=>r[2][i])
 function kind(m,i){
  const row=verdict(m,i)
  if(row.includes('y')&&row.includes('n'))return t('Opposite answers','תשובות מנוגדות')
  if(row.every(v=>v==='?'))return t('All open','אין הכרעה')
  if(row.includes('?'))return t('Partial evidence','ראיות חלקיות')
  return t('Same answer','תשובה זהה')
 }
 const tag=m=>m.split?t('Opposite answers','תשובות מנוגדות'):t('Evidence gap','פער בראיות')
 const badge=v=>`<b class="mk-badge" data-answer="${v}">${answer(v)}</b>`
 const path=(id,i=0)=>'machloket/'+id+'/'+i
 const link=(id,i)=>href(path(id,i))
 const filters={q:'',p:'',mode:''}
 function gallery(all,models){
  route='machloket'
  chrome()
  const plates=beyond.plates(),first=all[0],opposed=all.filter(d=>models[d.id].split).length
  const search=all.map(d=>normal([d.id,cite(d),cite(d,true),plates[d.id][0],...models[d.id].ask,...(d.review.recheck?.scans||[]).flatMap(s=>[s.en,s.he]),models[d.id].extra?.he,
   ...models[d.id].rules.flatMap(r=>r.slice(0,2)),...d.review.sources.map(s=>s.ref+' '+s.he),models[d.id].extra?.ref].join(' ')))
  const prior=library.beyond.filter(d=>d.review?.views.length&&!models[d.id])
  app.innerHTML=`<div class="mk">
   <div class="mk-hero"><div><div class="micro">Lean 4 · ${all.length} ${t('cases','מקרים')}</div>
    <h1>${title()}</h1>
    <p>${t('How little has to change for two readings to give different answers? Try the facts yourself, then compare the Hebrew sources.','מהו השינוי הקטן ביותר שמוביל לתשובות שונות? שנו את עובדות המקרה והשוו בין המקורות.')}</p>
    <p class="mk-note">${t('These are conditional models for study. Some compare explanations of a ruling. An open answer means the evidence here runs out.','אלו מודלים מותנים ללימוד. חלקם משווים בין טעמי הדין. כשאין די ראיות במקורות שנבדקו התשובה נשארת פתוחה.')}</p></div>
    <a href="${link(first.id)}">${beyondArt(first,0)}<span>${t('Try a case','נסו מקרה')} · ${esc(plates[first.id][0])} ${icon('arrow',18)}</span></a>
   </div>
   <div class="mk-filter">
    <input type="search" id="mk-query" aria-label="${t('Search cases','חיפוש מקרים')}" placeholder="${t('Topic, source or seif','נושא, מקור או סעיף')}">
    <select id="mk-book" aria-label="${t('Book','חלק')}"><option value="">${t('All four books','כל החלקים')}</option>
     ${['oc','yd','eh','cm'].map(p=>`<option value="${p}">${book(p)} · ${all.filter(d=>d.part===p).length}</option>`).join('')}</select>
    <select id="mk-mode" aria-label="${t('Difference','סוג ההבדל')}"><option value="">${t('All cases','כל המקרים')}</option>
     <option value="split">${tag({split:true})} · ${opposed}</option><option value="gap">${tag({split:false})} · ${all.length-opposed}</option></select>
    <output id="mk-count" dir="ltr"></output>
   </div><div class="mk-grid"></div>
    <details class="mk-prior"><summary>${t('Other questions with existing Lean experiments','שאלות נוספות עם ניסויי Lean קודמים')} · ${prior.length}</summary>
     <p>${t('These experiments test an earlier example or a source comparison. Each has its own scope.','ניסויים אלה בודקים דוגמה קודמת או משווים בין מקורות. לכל ניסוי גבולות משלו.')}</p>
     ${prior.map(d=>`<a href="${href((library.meta.traces.includes(d.id)?'trace/':'beyond/')+d.id)}">${cite(d,true)} · ${esc(plates[d.id][0])}</a>`).join('')}
    </details></div>`
  function draw(){
   const q=normal(filters.q)
   const items=all.filter((d,i)=>(!filters.p||filters.p===d.part)&&search[i].includes(q)&&
    (!filters.mode||models[d.id].split===(filters.mode==='split')))
   $('#mk-count').textContent=items.length+' / '+all.length
   $('.mk-grid').innerHTML=items.map(d=>{
    const m=models[d.id]
    return `<a href="${link(d.id)}"><div class="micro">${cite(d,true)} · ${tag(m)}</div><h2>${esc(plates[d.id][0])}</h2>
     <p>${tr(m.ask)}</p><small>${m.rules.map(tr).join(' · ')}</small></a>`
   }).join('')||`<p>${t('No cases match. Try another search.','אין תוצאות. נסו חיפוש אחר.')}</p>`
  }
  for(const [k,id] of Object.entries({q:'query',p:'book',mode:'mode'})){
   const input=$('#mk-'+id)
   input.value=filters[k]
   input.oninput=()=>{filters[k]=input.value;draw()}
  }
  draw()
 }
 function evidence(d,m){
  const r=d.review
  const books=r.sources.filter(s=>s.category==='Responsa')
  const other=r.sources.filter(s=>s.category!=='Responsa')
  const extra=m.extra
  return `<details class="mk-evidence"><summary>${t('Commentaries, responsa and scans','מפרשים, תשובות וסריקות')}</summary>
   <div class="bx-review">
    ${beyondReview.recheck(r)}
    <section class="bx-compare"><div><h3>${t('Responsa','תשובות')}</h3>
     <p>${t('A responsum may address a premise or an analogous case. Check the scope before applying it to a new combination.','תשובה עשויה לדון בהנחה אחת או במקרה דומה. יש לבדוק את גבולות הדיון לפני החלתו על צירוף חדש.')}</p>
     ${extra?`<p>${tr(extra.note)}</p>`:''}</div>
     ${beyondReview.excerpts(extra?[{...extra,category:'Responsa'}]:books,t('Hebrew excerpts','מובאות'))}</section>
    <section class="bx-compare"><div><h3>${t('The original question','השאלה המקורית')}</h3>
     <p>${esc(t(d.en,d.he))}</p><p>${esc(t(r.en,r.he))}</p></div>
     ${beyondReview.excerpts(other,t('Other sources','מקורות נוספים'))}</section>
    ${beyondReview.focused(r)}${beyondReview.arukh(d)}${beyondReview.printComparison(r)}
   </div></details>`
 }
 function detail(all,d,m,start){
  const id=d.id,index=all.indexOf(d),size=m.nearest.length
  const step=delta=>link(all[(index+delta+all.length)%all.length].id)
  route=path(id,start)
  chrome()
  app.innerHTML=`<div class="mk">
   <div class="mk-nav"><a href="${href('machloket')}">${title()}</a>
    <div><a href="${step(-1)}">${t('Previous','הקודם')}</a> <bdi>${index+1} / ${all.length}</bdi> <a href="${step(1)}">${t('Next','הבא')}</a></div></div>
   <div class="micro"><a href="${href(readPath(d.part,d.s,d.k))}">${cite(d)}</a> · ${esc(beyond.plates()[id][0])}</div>
   <h1>${tr(m.ask)}</h1><p class="mk-limit">${tr(m.limit)}</p>
   <div class="mk-desk"><fieldset><legend>${t('Set the facts','פרטי המקרה')}</legend>
    ${m.facts.map((f,j)=>`<label><input type="checkbox" data-fact="${j}"><span>${tr(f)}</span></label>`).join('')}
    <button id="mk-reset">${t('Clear all facts','איפוס הבחירה')}</button></fieldset>
    <div class="mk-path" aria-live="polite"></div></div>
   <p class="mk-note">${t('Answers are our inferences for the selected facts. “Open” means this model lacks a conclusion. Labels below identify who states or reports each view.','התשובות הן הסקות שלנו לפי הפרטים שנבחרו. ״לא הוכרע״ מציין שהמודל אינו מסיק מסקנה. הייחוס מציין מי כתב את הדברים ומי הביאם בשם אחרים.')}</p>
   ${d.review.recheck?`<div class="mk-study"><strong>${t('Further study','עיון נוסף')}</strong>
    <button id="mk-sources">${t('Read the findings and inspect the scans','לממצאים ולעיון בסריקות')} ↓</button></div>`:''}
   <div class="mk-positions">${m.rules.map((rule,j)=>{
    const v=d.review.views[j]
    return `<article><div class="mk-head"><h2>${tr(rule)}</h2><span id="mk-answer-${j}"></span></div>
     <div class="mk-effect" id="mk-effect-${j}"></div>
     <div class="micro">${v.kind==='direct'?t('Author’s view','דעת המחבר'):t('Reported view','דעה המובאת בשם אחרים')}</div>
     <p>${esc(t(v.en,v.he))}</p><blockquote lang="he" dir="rtl">${esc(v.quote)}</blockquote>
     <div>${beyondReview.citation(d.review.sources[v.source])}</div></article>`
   }).join('')}</div>
   ${evidence(d,m)}
   <details class="mk-states"><summary>${t('All combinations','כל הצירופים')} · ${size}</summary>
    <p>${t('Each column follows the order above. Select a row to load its facts.','סדר העמודות לפי הסדר למעלה. בחרו שורה כדי להפעיל את פרטיה.')}</p>
    <div><table><thead><tr><th>${t('Facts','נתונים')}</th>${m.rules.map(r=>`<th>${tr(r)}</th>`).join('')}</tr></thead>
    <tbody>${m.nearest.map((_,i)=>`<tr><th><button data-row="${i}">${m.facts.map((f,j)=>`<span title="${tr(f)}">${answer(i&(1<<j)?'y':'n')}</span>`).join(' · ')}</button></th>
     ${verdict(m,i).map(a=>`<td>${badge(a)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
   </details>
   <div class="mk-proof"><p>${t('Lean checks all model answers and the minimum number of changed facts. The source interpretation still needs human review. For study only.','Lean בודק את כל תשובות המודל ואת מספר השינויים המזערי. פירוש המקורות טעון בדיקה אנושית. ללימוד בלבד.')}</p>
    <a download href="machloket/${id}.lean">${t('Download Lean proof','הורדת ההוכחה ב־Lean')} ↓</a>
    <a href="${href('beyond/'+id)}">${t('Beyond the Example','מעבר לדוגמה')}</a>
    <a href="${href(readPath(d.part,d.s,d.k))}">${t('Read the seif','עיון בסעיף')}</a></div>
  </div>`
  if(d.review.recheck)$('#mk-sources').onclick=()=>{
   const panel=$('.mk-evidence')
   panel.open=true
   panel.querySelector('summary').focus({preventScroll:true})
   panel.scrollIntoView({block:'start'})
  }
  let mask=start
  function change(next){
   mask=next
   route=path(id,mask)
   history.replaceState(null,'',href(route))
   chrome()
   renderCase()
  }
  function renderCase(){
   const target=m.nearest[mask]
   const changes=m.facts.flatMap((f,j)=>((mask^target)&(1<<j))?[`<li>${tr(f)} · <strong>${answer(target&(1<<j)?'y':'n')}</strong></li>`]:[])
   const goal=m.split?t('Nearest opposing answers','התשובות המנוגדות הקרובות ביותר'):t('Nearest evidence gap','פער הראיות הקרוב ביותר')
   const row=verdict(m,mask)
   $('.mk-path').innerHTML=`<div class="micro">${kind(m,mask)}</div>
    <p>${m.rules.map((r,j)=>`<span>${tr(r)} ${badge(row[j])}</span>`).join(' ')}</p>
    ${changes.length?`<strong>${goal} · ${changes.length} ${t(changes.length===1?'change':'changes',changes.length===1?'שינוי':'שינויים')}</strong>
    <ul>${changes.join('')}</ul><button id="mk-apply">${t('Apply change','החלת השינוי')}</button>`:
     `<strong>${m.split?t('The readings already give opposite answers.','הקריאות כבר מניבות תשובות מנוגדות.'):t('The evidence already differs.','כבר יש פער בראיות.')}</strong>`}
    ${m.split?'':`<small>${t('No combination in this model gives both yes and no.','אין במודל צירוף שמניב גם כן וגם לא.')}</small>`}`
   if(changes.length)$('#mk-apply').onclick=()=>{
    change(target)
    $('[data-fact]').focus({preventScroll:true})
   }
   row.forEach((v,j)=>{
    $('#mk-answer-'+j).innerHTML=badge(v)
    const moves=m.facts.flatMap((f,k)=>{
     const next=mask^(1<<k),result=m.rules[j][2][next]
     return result===v?[]:[`<li>${tr(f)} · ${answer(next&(1<<k)?'y':'n')} ⇒ <strong>${answer(result)}</strong></li>`]
    })
    $('#mk-effect-'+j).innerHTML=moves.length?
     `${t('How one change affects this answer','שינוי של פרט אחד')}<ul>${moves.join('')}</ul>`:
     t('Changing any one fact leaves this answer unchanged.','כאן שינוי של פרט אחד אינו משנה את התשובה.')
   })
   for(const field of app.querySelectorAll('[data-fact]'))field.checked=!!(mask&(1<<Number(field.dataset.fact)))
   for(const button of app.querySelectorAll('[data-row]'))button.setAttribute('aria-pressed',Number(button.dataset.row)===mask)
  }
  for(const field of app.querySelectorAll('[data-fact]'))field.onchange=()=>change(mask^(1<<Number(field.dataset.fact)))
  for(const button of app.querySelectorAll('[data-row]'))button.onclick=()=>change(Number(button.dataset.row))
  $('#mk-reset').onclick=()=>change(0)
  renderCase()
 }
 async function open(parts,turn){
  const [models,survey]=await Promise.all([loadBook('machloket'),loadBook('beyond')])
  if(turn!==token)return
  const all=survey.filter(d=>Object.hasOwn(models,d.id)),d=all.find(d=>d.id===parts[1])
  if(!d)return gallery(all,models)
  const m=models[d.id],i=Number(parts[2])
  detail(all,d,m,Number.isInteger(i)&&i>=0&&i<m.nearest.length?i:0)
 }
 return {open}
})()
