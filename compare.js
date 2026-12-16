'use strict'
const comparisonPositions=new Map()
function basisName(key){
 return {reading:t('Commentary','קריאה בפירוש'),inference:t('Hypothesis','השערת קידוד'),probe:t('Case study','מקרה מצומצם')}[key]
}
function compareRoute(c){
 return comparisonPositions.get(c.id)||'compare/'+c.id
}
function previewFacts(c){
 return compareFacts(c,compareRoute(c).split('/')[3])
}
function compareShelf(filter=''){
 const filters=['','reading','probe','inference'].map(key=>{
  const n=comparisons.filter(c=>!key||c.basis===key).length
  return `<button data-basis="${key}" aria-pressed="${key===filter}">${key?basisName(key):t('All','הכול')} <bdi>${n}</bdi></button>`
 }).join('')
 return `<section class="gallery comparisons"><div class="gallery-head">
  <div><h1>${t('Compare readings','השוואת קריאות')}</h1>
  <p>${t('Two rules fit the same facts. Does a change in interpretation separate them?','שני כללים חלים על אותו מקרה. האם שינוי בפרשנות מפריד ביניהם?')}</p></div>
  <div class="volumes" role="group" aria-label="${t('Type of comparison','סוג ההשוואה')}">${filters}</div></div>
  <div class="plates">${comparisons.map((c,i)=>`<a href="${href(compareRoute(c))}" data-pair="${c.id}" class="plate" ${filter&&filter!==c.basis?'hidden':''}>
   <span class="plate-art" dir="ltr" aria-hidden="true">${comparisonArt(c,previewFacts(c),true)}</span>
   <span class="plate-no" aria-hidden="true">${String(i+1).padStart(2,'0')}</span>
   <div class="plate-caption"><div><h2>${esc(c.title[lang])}</h2><span>${cite(c,true)} · ${basisName(c.basis)}</span></div>${icon('arrow',23)}</div>
  </a>`).join('')}</div></section>`
}
function comparisonGallery(){
 const key=location.hash.split('/')[2]
 const filter=['reading','probe','inference'].includes(key)?key:''
 if(filter){route+='/'+filter;chrome()}
 document.title=t('Compare readings · Shulchan Aruch Lab','השוואת קריאות · מעבדת שולחן ערוך')
 app.innerHTML=compareShelf(filter)
 const buttons=app.querySelectorAll('[data-basis]')
 const plates=app.querySelectorAll('[data-pair]')
 for(const b of buttons)b.onclick=()=>{
  const type=b.dataset.basis
  for(const button of buttons)button.setAttribute('aria-pressed',button===b)
  plates.forEach((a,i)=>a.hidden=!!type&&comparisons[i].basis!==type)
  route='compare'+(type?'/'+type:'')
  history.replaceState(null,'',href(route))
  chrome()
 }
 plates.forEach((a,i)=>{
  const c=comparisons[i],art=a.querySelector('.plate-art')
  a.onclick=()=>history.replaceState({pair:c.id},'')
  const draw=v=>{
   if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
   art.innerHTML=comparisonArt(c,previewFacts(c),true,v)
  }
  a.onpointerenter=e=>{if(e.pointerType==='mouse')draw(true)}
  a.onpointerleave=a.onblur=()=>draw(false)
  a.onfocus=()=>{if(a.matches(':focus-visible'))draw(true)}
  if(history.state?.pair===c.id&&!a.hidden){
   a.focus({preventScroll:true})
   a.scrollIntoView({block:'nearest'})
  }
 })
}
function compareHits(c,facts,variant){
 return c.rows.map(r=>ruleEngine.matches([r.when,variant?r.added:''].filter(Boolean).join('+'),facts))
}
function compareBits(c,facts){
 return Object.keys(c.labels).map(k=>facts[k]?1:0).join('')
}
function compareFacts(c,bits){
 const keys=Object.keys(c.labels)
 if(!bits||bits.length!==keys.length||!/^[01]+$/.test(bits))return {...c.states[0].facts}
 return Object.fromEntries(keys.map((k,i)=>[k,bits[i]==='1']))
}
function rowCondition(c,when){
 if(!when)return t('Depends on context','תלוי בהקשר')
 return when.split('+').map(g=>{
  const opts=g.replace(/^!/,'').split('~').map(f=>esc(t(c.labels[f],f))).join(t(' or ',' או '))
  return g.startsWith('!')?t('Not','שלילה של')+' ('+opts+')':opts
 }).join(t(' and ',' וגם '))
}
function compareSummary(c,hits){
 if(hits.every(Boolean))return t('Both match','שתי הקריאות חלות')
 if(!hits.some(Boolean))return t('Neither matches','אף קריאה אינה חלה')
 const n=c.pair[hits.indexOf(true)]
 return t('Only reading '+n+' matches','רק קריאה '+n+' חלה')
}
function comparisonMarkup(c,facts,variant){
 const hits=compareHits(c,facts,variant)
 const i=comparisons.indexOf(c),next=comparisons[(i+1)%comparisons.length]
 const examples=c.states.map((ex,j)=>`<button data-example-id="${j}" aria-pressed="${compareBits(c,ex.facts)===compareBits(c,facts)}">${j+1}</button>`).join('')
 const both=c.states.findIndex(st=>st.after.every(Boolean))
 const models=[t('Original model','המודל המקורי'),t('Proposed reading','הקריאה המוצעת')]
 const controls=Object.entries(c.labels).map(([k,en],j)=>{
  const added=c.rows.some(r=>r.added.split(/[+~!]/).includes(k))
  return `<div class="cmp-fact"><label for="fact-${j}">${esc(t(en,k))}${added?`<small>${t('In the proposed reading','בקריאה המוצעת')}</small>`:''}</label>
   <button id="fact-${j}" role="switch" aria-checked="${facts[k]}" data-fact="${j}"><span>${facts[k]?t('Yes','כן'):t('No','לא')}</span><i></i></button></div>`
 }).join('')
 const rows=c.rows.map((r,j)=>`<details class="cmp-row" data-match="${hits[j]}" id="reading-${j}">
   <summary><bdi>${r.n}</bdi><span>${esc(r.outcome[lang])}</span><small>${hits[j]?t('Matches','חל'):t('No match','לא חל')}</small></summary>
   <blockquote lang="he" dir="rtl">${esc(r.excerpt)}</blockquote>
    ${lang==='en'?`<p><small>Study paraphrase</small> · ${esc(r.gloss)}</p>`:''}
   <p><small>${t('Original conditions','התנאים במקור')}</small> · ${rowCondition(c,r.when)}</p>
   ${r.added?`<p class="cmp-delta">${t("Proposed addition","תוספת מוצעת")} · ${rowCondition(c,r.added)}</p>`:''}
   <a class="open" href="${href(readPath('oc',c.s,c.k,r.n-1))}">${icon('book',16)}${t('See in context','עיון בהקשר')}</a>
  </details>`).join('')
 return `<section class="cmp">
  <div class="experiment-bar"><a class="open" href="${href('compare')}">${icon('gallery',17)}${t('All comparisons','כל ההשוואות')}</a>
  <span class="cmp-counter"><bdi dir="ltr">${i+1} / ${comparisons.length}</bdi> · ${basisName(c.basis)}</span></div>
  <div class="cmp-spread">
   <figure class="model-figure">
    <div class="modes" role="group" aria-label="${t('Model','מודל')}">${models.map((m,j)=>`<button data-model="${j}" aria-pressed="${+variant===j}">${m}</button>`).join('')}</div>
    <div dir="ltr" class="cmp-art">${comparisonArt(c,facts)}</div>
    <figcaption>${compareSummary(c,hits)}</figcaption>
    ${idleCue(sceneHint(c))}
   </figure>
   <div class="cmp-question">
    <a class="locus" href="${href(readPath('oc',c.s,c.k,c.pair[0]-1))}">${cite(c)}</a>
    <h1>${esc(c.title[lang])}</h1>
    <p>${esc(c.question[lang])}</p>
    ${comparisonStudyLink(c,facts)}
    <div class="cmp-results">${rows}</div>
   </div>
  </div>
  <div class="cmp-facts-head"><h2>${t('Change the facts','שינוי הנתונים')}</h2>
   <div>${c.states.length>1?`<span>${t('Examples','דוגמאות')}</span>${examples}`:''}<button id="cmp-reset">${icon('reset',16)}${t('Reset','איפוס')}</button></div>
  </div>
  <div class="cmp-facts">${controls}</div>
  <section class="cmp-findings">
   <div><h2>${t('What changes?','מה השתנה?')}</h2><p>${esc(c.note[lang])}</p>
   <div class="cmp-refs">${c.refs.map(ref=>external(ref.url,esc(t(ref.label,ref.he)))).join(' · ')}</div></div>
   <div><h2>${t('Across all inputs','בכל צירופי הנתונים')}</h2>
   <p>${c.remaining?t('The proposed reading still lets both rules match at once.','גם בקריאה המוצעת יש מקרה שבו שני הכללים חלים יחד.'):t('No input in the model matches both rules under the proposed reading.','בקריאה המוצעת אין במודל קלט שמפעיל את שני הכללים יחד.')}</p>
   <button class="open" data-witness="${Math.max(0,both)}">${icon('play',17)}${both>=0?t('Show a shared example','הצגת מקרה משותף'):t('Show how they separate','הצגת ההפרדה')}</button></div>
  </section>
  <div class="below"><div class="cmp-sources"><a href="${href(lastRead)}">${icon('book',18)}${t('Read the source','עיון במקור')}</a>
   ${library.meta.rules.oc.some(([s,k])=>s===c.s&&k===c.k)?`<a href="${href('lab/oc/'+c.s+'/'+c.k+'/pair-'+c.pair.join('-')+'-'+compareBits(c,facts))}">${icon('play',17)}${t('Test original rules','בדיקת הכללים המקוריים')}</a>`:''}</div>
   <a class="another" href="${href(compareRoute(next))}">${t('Next','הבא')} · ${esc(next.title[lang])}</a></div>
  <div class="sr-only" role="status" id="cmp-status"></div>
 </section>`
}
function compareCase(c,parts){
 let facts=compareFacts(c,parts[3]),variant=parts[2]==='after'
 lastRead=readPath('oc',c.s,c.k,c.pair[0]-1)
 document.title=c.title[lang]+' · '+t('Compare readings','השוואת קריאות')
 function update(focus){
  const opened=focus?Array.from(app.querySelectorAll('.cmp-row[open]'),d=>d.id):[]
  route='compare/'+c.id+'/'+(variant?'after':'before')+'/'+compareBits(c,facts)
  comparisonPositions.set(c.id,route)
  chrome()
  app.innerHTML=comparisonMarkup(c,facts,variant)
  if(focus){
   history.replaceState(null,'',href(route))
   for(const id of opened)$('#'+id).open=true
   $(focus)?.focus({preventScroll:true})
   $('#cmp-status').textContent=$('.cmp figcaption').textContent
  }
  app.querySelectorAll('[data-model]').forEach(b=>b.onclick=()=>{
   variant=b.dataset.model==='1'
   update('[data-model="'+b.dataset.model+'"]')
  })
  app.querySelectorAll('[data-example-id]').forEach(b=>b.onclick=()=>{
   facts={...c.states[+b.dataset.exampleId].facts}
   variant=true
   update('[data-example-id="'+b.dataset.exampleId+'"]')
  })
  $('#cmp-reset').onclick=()=>{variant=false;facts={...c.states[0].facts};update('#cmp-reset')}
  $('[data-witness]').onclick=e=>{
   variant=true
   facts={...c.states[+e.currentTarget.dataset.witness].facts}
   update('[data-model="1"]')
   $('.cmp-spread').scrollIntoView({block:'start'})
  }
  bindComparisonArt(c,facts,variant,update)
 }
 update()
}
