'use strict'
const studyPositions=new Map()
const studyBits=v=>v.map(Number).join('')
function studyState(d,bits,voice){
 const v=bits?.length===d.labels.length&&/^[01]+$/.test(bits)?[...bits].map(n=>n==='1'):[...d.initial]
 const data=d.evaluate(v)
 const selected=data.voices.find(a=>a.id===voice)
 const example=studyBits(v)===studyBits(d.example)
 const trace=voice==='trace'&&example
 return {v,...data,selected,example,trace,study:d,traceIds:d.traceIds,slug:studyBits(v)+'/'+(trace?'trace':selected?.id||'all')}
}
function marginPath(d,state,row){
 return readPath(d.part,d.s,d.k,row??((state.selected?.rows[0]||1)-1))+'/study/'+state.slug+'/'+d.id
}
const studyPath=(d,state)=>'study/'+d.id+'/'+state.slug
const studyToggle=(d,v,i)=>d.toggle?d.toggle(v,i):v.map((x,j)=>j===i?!x:x)
// Describe the case separately from the conclusion, including on the text page.
function studyContext(d,state){
 if(state.example)return d.exampleText
 if(d.id==='wash'&&state.v.every(x=>!x))return t('Awake all night, with no additional reason to wash.','ער כל הלילה, בלי סיבה נוספת לנטילה.')
 if(d.context)return d.context(state.v)
 return d.labels.filter((_,i)=>state.v[i]).join(' · ')||t('No categories selected','לא נבחרו קטגוריות')
}
function studyCitation(r){
 const link=external(r.url,r.label)
 if(!r.edition)return link
 return `<span class="study-citation">${r.responsum?t('Responsum','תשובה')+' · ':''}${link}
 <span class="study-edition" dir="auto">${esc(r.edition)}</span></span>`
}
function voiceMarkup(state,margin=false){
 const {voices,selected}=state
 const row=a=>{
  const open=a===selected||state.trace&&state.traceIds.includes(a.id)
  const detail=!selected&&!margin&&!!a.showGrounds
  const jump=a.related?`<a class="open" href="${href(readPath(a.related.part,a.related.s,a.related.k))}">${icon('book',16)}${t('Read parallel passage','עיון בסעיף המקביל')}</a>`:''
  const preset=a.preset&&!a.applies?`<a class="open" href="${href('study/'+state.study.id+'/'+studyBits(a.preset)+'/'+a.id)}">${icon('play',16)}${t('Load this example','טעינת דוגמה זו')}</a>`:''
  return `<article class="voice ${open?'chosen':''}" data-author="${a.id}">
  <button data-voice="${a.id}" aria-expanded="${open}">
   <span class="voice-name">${esc(a.name)}<small>${esc(a.basis)}${a.kind==='path'?' · '+(a.applies?t('Applies','חל'):t('Other facts','מקרה אחר')):''}</small></span>
   <span class="voice-action">${esc(a.action)}</span>
  </button>
  ${detail||open?`<dl>${[[t('Force','תוקף'),a.force],[t('Grounds','טעם'),a.grounds]].filter(([,x])=>x).map(([label,x])=>`<div><dt>${label}</dt><dd>${esc(x)}</dd></div>`).join('')}</dl>`:''}
  ${open?`<p>${esc(a.note)}</p><div class="study-refs">${a.refs.map(studyCitation).join(a.refs.some(r=>r.edition)?'':' · ')}${jump}${preset}</div>`:''}
  </article>`
 }
 const notesFirst=voices.every(a=>a.id==='base'||a.kind)
 const secondary=a=>a.kind==='context'||a.kind==='note'&&!notesFirst||a.kind==='path'&&!a.applies
 const sections=(list,name)=>{
  if(!list.length)return ''
  const shown=list.some(a=>a===selected||state.trace&&state.traceIds.includes(a.id))
  return `<details class="voice-group" ${shown?'open':''}><summary>${name} · ${list.length}</summary>${list.map(row).join('')}</details>`
 }
 return voices.filter(a=>!secondary(a)).map(row).join('')+
  sections(voices.filter(a=>a.kind==='path'&&!a.applies),t('Other tested cases','מקרים נוספים שנבדקו'))+
  sections(voices.filter(a=>a.kind==='note'&&!notesFirst||a.kind==='context'),t('Notes and parallels','הערות ומקבילות'))
}
function studyMarkup(d,state){
 const {v,selected,summary}=state
 const all=studyList(),next=all[(all.findIndex(x=>x.id===d.id)+1)%all.length]
 const controls=d.labels.map((name,i)=>`<div class="cmp-fact"><label for="study-${i}">${esc(name)}</label>
 <button role="switch" id="study-${i}" aria-checked="${v[i]}" data-fact="${i}"><span>${v[i]?t('Yes','כן'):t('No','לא')}</span><i></i></button></div>`).join('')
 return `<section class="cmp study">
  <div class="experiment-bar"><a class="open" href="${href('study')}">${icon('gallery',17)}${t('Commentators','מפרשים')}</a>
   <a class="open" href="${href(marginPath(d,state))}">${icon('book',17)}${cite(d)}</a></div>
  ${studyPicker(d,state,false)}
  ${d.review?`<a class="review-link" href="${href('compare/'+d.part+'/'+d.review)}">${t('Pair study and sources','ההשוואה ומקורותיה')} ${icon('arrow',16)}</a>`:''}
  <div class="study-spread">
   <div class="study-title cmp-question"><h1>${esc(d.title)}</h1><p>${esc(state.example?d.exampleText:d.question)}</p></div>
   <figure class="model-figure">
    <div class="cmp-art" dir="ltr">${studyArt(d,v)}</div>
    <figcaption aria-live="polite">${esc(summary)}</figcaption>
    ${idleCue(t('Choose a marked detail to change the case.','בחרו פרט מסומן לשינוי המקרה.'))}
   </figure>
   <section class="voices">
    <div class="voice-heading"><h2>${t('Readings','פירושים')}</h2>
    <button id="compare-all" ${selected||state.trace?'':'disabled'}>${t('Compare all','השוואת הכול')}</button></div>
    ${voiceMarkup(state)}
    <button class="open" id="study-example">${icon('play',17)}${state.trace?t('Close explanation','סגירת ההסבר'):state.example?t('Trace the reasoning','עיון בנימוקים'):esc(d.exampleLabel)}</button>
   </section>
  </div>
  <div class="cmp-facts-head"><h2>${t('Change the facts','שינוי הנתונים')}</h2>
   <button id="cmp-reset">${icon('reset',16)}${t('Reset','איפוס')}</button></div>
  <div class="cmp-facts">${controls}</div>
  <div class="below"><a class="open" href="${href(marginPath(d,state))}">${icon('book',17)}${t('Read with commentary','עיון עם המפרשים')}</a>
   <a class="open" href="${href('study/'+next.id)}">${t('Next','הבא')} · ${esc(next.title)}${icon('arrow',16)}</a></div>
  <p class="study-credit">${t('Study summaries by Shulchan Aruch Lab. Select a name for the reasoning and cited editions.','תמציות לימוד מאת מעבדת שולחן ערוך. בחרו שם לעיון בנימוקים ובמקורות.')}</p>
  <span class="sr-only" id="cmp-status" role="status"></span>
 </section>`
}
function openStudy(d,parts){
 document.title=d.title+' · '+t('Commentators','מפרשים')
 function update(bits,voice,focus){
  const state=studyState(d,bits,voice)
  const {v,selected}=state
  studyPositions.set(d.id,state.slug.split('/'))
  route=studyPath(d,state)
  lastRead=marginPath(d,state)
  if(focus!==undefined)history.replaceState(null,'',href(route))
  chrome()
  app.innerHTML=studyMarkup(d,state)
  bindStudyPicker()
  for(const i of selected?.focus||[]){
   app.querySelectorAll(`[data-hot="${i}"]`).forEach(el=>el.classList.add('emphasis'))
   $(`#study-${i}`)?.parentElement.classList.add('emphasis')
  }
  app.querySelectorAll('[data-voice]').forEach(b=>{
   b.onclick=()=>update(studyBits(v),b.getAttribute('aria-expanded')==='true'?'all':b.dataset.voice,`[data-voice="${b.dataset.voice}"]`)
  })
  $('#compare-all').onclick=()=>update(studyBits(v),'all','[data-voice="base"]')
  $('#cmp-reset').onclick=()=>update(studyBits(d.initial),'all','#cmp-reset')
  $('#study-example').onclick=()=>{
   update(studyBits(d.example),state.trace?'all':'trace','#study-example')
   $('.voices').scrollIntoView({block:'nearest'})
   if(!state.trace) $('.voices').classList.add('demonstrate')
   $('#cmp-status').textContent=$('figcaption').textContent
  }
  bindStudyArt(d,state,update)
  if(focus)$(focus)?.focus({preventScroll:true})
  if(!focus&&selected&&selected!==state.voices[0]&&$('.chosen')?.getBoundingClientRect().top>innerHeight-70)
   $('.chosen').scrollIntoView({block:'center'})
 }
 update(parts[2],parts[3])
}
function bindStudyArt(d,state,update){
 const {v,selected}=state
 const art=$('.cmp-art')
 const yes=x=>x?t('Yes','כן'):t('No','לא')
 function describe(key,focus){
  const i=+key,next=studyToggle(d,v,i),after=d.evaluate(next)
  const changed=after.voices.filter((a,j)=>['action','force','grounds','basis'].some(k=>a[k]!==state.voices[j][k])).map(a=>a.id)
  const extra=next.findIndex((x,j)=>j!==i&&v[j]!==x)
  const result=selected&&after.voices.find(a=>a.id===selected.id)
  const effect=(extra<0?'':d.labels[extra]+' · '+yes(next[extra])+' · ')+
   (result&&result.action!==selected.action?result.name+' · '+result.action:after.summary)
  return {key,changed,anchor:art.querySelector(`.brass-mark[data-hot="${i}"]`),
   html:transitionText(d.labels[i],yes(v[i]),yes(next[i]),false,effect),
   apply(){
    update(studyBits(next),selected?.id,focus||null)
    confirmCue(transitionText(d.labels[i],yes(v[i]),yes(next[i]),true,extra<0?'':d.labels[extra]+' · '+yes(next[extra])),'#study-'+i)
    for(const name of changed)$(`[data-author="${name}"]`).classList.add('just-changed')
   }}
 }
 function highlight(item){
  art.querySelectorAll('[data-hot]').forEach(n=>n.classList.toggle('lit',n.dataset.hot===item?.key))
  app.querySelectorAll('[data-fact]').forEach(b=>b.parentElement.classList.toggle('lit',b.dataset.fact===item?.key))
  app.querySelectorAll('[data-author]').forEach(a=>a.classList.toggle('affected',!!item?.changed.includes(a.dataset.author)))
 }
 const preview=bindObjectPreview(art,'[data-hot]',n=>describe(n.dataset.hot),highlight)
 art.onkeydown=e=>{
  const key=e.target.closest('[data-hot]')?.dataset.hot
  if(key!=null&&(e.key==='Enter'||e.key===' ')){
   e.preventDefault()
   if(!e.repeat)describe(key,`[data-hot="${key}"]`).apply()
  }
 }
 app.querySelectorAll('[data-fact]').forEach(b=>{
  const change=()=>describe(b.dataset.fact,'#'+b.id)
  b.onclick=()=>change().apply()
  b.onpointerenter=e=>{if(e.pointerType==='mouse')preview.show(change())}
  b.onfocus=()=>{if(b.matches(':focus-visible'))preview.show(change(),false,b)}
  b.onpointerleave=b.onblur=preview.hide
 })
}
