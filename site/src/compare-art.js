'use strict'
// Each hotspot changes exactly one input of the paired source rows.
function hot(i,body){
 return `<g data-hot="${i}">${body}</g>`
}
function comparisonDrawing(c,v){
 if(c.s<=204)return earlyScene(c,v)
 if(c.s>=257&&c.s<=298||c.s===624)return lightScene(c,v)
 if(c.s>=310&&c.s<=537)return landScene(c,v)
 return studyScene(c,v)
}
function factName(c,i){
 const key=Object.keys(c.labels)[i]
 return t(c.labels[key],key)
}
function comparisonArt(c,facts,compact=false,alternate=false){
 const v=Object.keys(c.labels).map(k=>facts[k])
 let drawing=comparisonDrawing(c,v)
 if(alternate){
  const [,first]=drawing.match(/data-hot="(\d+)"/)
  v[first]=!v[first]
  drawing=comparisonDrawing(c,v)
 }
 return engravedPlate(c.id,c.title[lang],drawing,v,i=>factName(c,i),compact?'':compareMarks(c,v),compact)
}
function engravedPlate(id,title,drawing,v,label,marks,compact){
 const seen=new Set()
 drawing=drawing.replace(/<g data-hot="(\d+)">/g,(_,i)=>{
  if(compact)return '<g>'
  const duplicate=seen.has(i)
  seen.add(i)
  return `<g data-hot="${i}" class="cmp-target" ${duplicate?'aria-hidden="true"':`tabindex="0" role="button" aria-pressed="${v[i]}" aria-label="${esc(label(i))}"`}>`
 })
 const svg=`<svg class="engraving" viewBox="0 0 800 420" stroke-linecap="round" stroke-linejoin="round" ${compact?'aria-hidden="true"':`role="group" aria-label="${esc(title)}"`}><defs>${Object.values(engravings).join('')}</defs>${drafting()}${drawing}${marks}</svg>`
 return compact?svg.replaceAll('id="','id="c'+id+'-').replaceAll('url(#','url(#c'+id+'-'):svg
}
function compareTransition(c,facts,variant,i){
 const name=Object.keys(c.labels)[i],value=facts[name]
 const before=compareHits(c,facts,variant)
 const after=compareHits(c,{...facts,[name]:!value},variant)
 const changed=after.map((v,j)=>v!==before[j])
 const valueName=x=>x?t('Yes','כן'):t('No','לא')
 const same=!changed.some(Boolean)
 const message=done=>{
  const effect=same?t('No change in readings','ללא שינוי בקריאות'):
   done?t('Before · ','לפני השינוי · ')+compareSummary(c,before):
    t('After selection · ','לאחר הבחירה · ')+compareSummary(c,after)
  return transitionText(factName(c,i),valueName(value),valueName(!value),done,effect)
 }
 return {name,changed,message}
}
function bindComparisonArt(c,facts,variant,update){
 const art=$('.cmp-art')
 const highlight=item=>{
  const i=item?.key
  for(const node of art.querySelectorAll('[data-hot]'))node.classList.toggle('lit',node.dataset.hot===i)
  for(const b of app.querySelectorAll('[data-fact]'))b.parentElement.classList.toggle('lit',b.dataset.fact===i)
  app.querySelectorAll('.cmp-row').forEach((row,j)=>row.classList.toggle('will-change',!!item?.changed[j]))
 }
 const change=(i,focus)=>{
  if(i==null)return
  const {name,changed,message}=compareTransition(c,facts,variant,i)
  facts[name]=!facts[name]
  update(focus)
  confirmCue(message(true),'#fact-'+i)
  app.querySelectorAll('.cmp-row').forEach((row,j)=>{
   if(changed[j])row.classList.add('just-changed')
  })
 }
 function describe(i){
  const {changed,message}=compareTransition(c,facts,variant,i)
  return {key:i,anchor:art.querySelector('.brass-mark[data-hot="'+i+'"]'),
   html:message(false),changed,apply:()=>change(i,'.cmp-art')}
 }
 const preview=bindObjectPreview(art,'[data-hot]',hit=>describe(hit.dataset.hot),highlight)
 art.onkeydown=e=>{
  if(e.key==='Enter'||e.key===' '){
   e.preventDefault()
   const i=e.target.closest('[data-hot]')?.dataset.hot
   if(!e.repeat)change(i,'[data-hot="'+i+'"]')
  }
 }
 for(const b of app.querySelectorAll('[data-fact]')){
  b.onclick=()=>change(b.dataset.fact,'#'+b.id)
  b.onpointerenter=e=>{if(e.pointerType==='mouse')preview.show(describe(b.dataset.fact))}
  b.onfocus=()=>{if(b.matches(':focus-visible'))preview.show(describe(b.dataset.fact),false,b)}
  b.onpointerleave=b.onblur=preview.hide
 }
}
