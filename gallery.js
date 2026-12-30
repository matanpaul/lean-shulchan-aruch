'use strict'
function playgroundNav(){
 const total=Object.values(library.meta.rules).reduce((n,x)=>n+x.length,0)
 const sections=[
  ['gallery','play',t('Guided cases','ניסויים מודרכים'),Object.keys(cases).length],
  ['beyond','beyond',t('Beyond the Example','מעבר לדוגמה'),library.meta.beyond.length],
  ['machloket','machloket',t('Machloket Engine','מנוע המחלוקות'),library.meta.machloket.length],
  ['cross','cross',t('Across books','בין החלקים'),library.meta.cross.count],
  ['dependencies','dependencies',t('Dependencies','מפת התלויות'),library.meta.dependencies],
  ['trace','trace',t('Discoveries','תגליות'),library.meta.traces.length],
  ['studies','study',t('Commentators','מפרשים'),studyList().length],
  ['comparisons','compare',t('Compare readings','השוואת קריאות'),comparisons.length+Object.values(books).reduce((n,b)=>n+(b.pairs||0),0)],
  ['lab','lab',t('Rule lab','מעבדת הכללים'),total]
 ]
 return `<div class="collection-tabs" role="navigation" aria-label="${t('Playground collections','אוספי ניסויים')}">${sections.map(([v,path,name,n])=>`<a href="${href(path)}" ${v===view?'aria-current="page"':''}>${name} <bdi>${n.toLocaleString('en')}</bdi></a>`).join('')}</div>`
}
// Keep each drawing's SVG gradients, masks and clipping paths local to its plate.
function preview(id,index){
 return scene(id,cases[id].states[index].choices)
  .replaceAll('id="','id="preview-'+id+'-')
  .replaceAll('url(#','url(#preview-'+id+'-')
}
const galleryPath=volume=>volume?'play/volume/'+volume:'play'
function galleryMarkup(volume=''){
 const entries=Object.entries(cases)
 const volumes=[...new Set(entries.map(([,c])=>c.part))]
 const filters=['',...volumes].map(p=>{
  const count=entries.filter(([,c])=>!p||c.part===p).length
  return `<button data-volume="${p}" aria-pressed="${p===volume}">${p?book(p):t('All','הכול')} <bdi>${count}</bdi></button>`
 }).join('')
 const plates=entries.map(([id,c],i)=>{
  const index=positions.get(id)??desc[id].initial
  return `<a class="plate" data-id="${id}" data-part="${c.part}" ${volume&&c.part!==volume?'hidden':''} href="${href(casePath(id))}">
    <span class="plate-art" dir="ltr" aria-hidden="true">${preview(id,index)}</span>
    <span class="plate-no" aria-hidden="true">${String(i+1).padStart(2,'0')}</span>
    <div class="plate-caption">
     <div><h2>${esc(desc[id].name)}</h2><span>${cite(c)}</span></div>${icon('arrow',23)}
    </div>
   </a>`
 }).join('')
 return `<section class="gallery">
  <div class="gallery-head">
   <div><h1>${t('Experiments','ניסויים')}</h1>
    <p>${t('Choose a case, change a detail, and see which rules apply in Lean.','בחרו מקרה, שנו פרט ובדקו אילו כללים חלים לפי המודל ב־Lean.')}</p>
   </div>
   <div class="volumes" role="group" aria-label="${t('Filter by volume','סינון לפי חלק')}">${filters}</div>
  </div>
  <div class="plates">${plates}</div>
 </section>`
}
function gallery(volume){
 document.title=t('Experiments · Shulchan Aruch Lab','ניסויים · מעבדת שולחן ערוך')
 app.innerHTML=galleryMarkup(volume)
 const filters=app.querySelectorAll('[data-volume]'),plates=app.querySelectorAll('.plate')
 const saved=history.state
 for(const b of filters)b.onclick=()=>{
  const part=b.dataset.volume
  for(const button of filters)button.setAttribute('aria-pressed',button===b)
  for(const a of plates)a.hidden=!!part&&part!==a.dataset.part
  route=galleryPath(part)
  history.replaceState(null,'',href(route))
  chrome()
 }
 for(const a of plates){
  const {id}=a.dataset,c=cases[id],index=positions.get(id)??desc[id].initial
  a.onclick=()=>history.replaceState({selected:id},'')
  const art=a.querySelector('.plate-art')
  const change=()=>{
   if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
   const next=(index+Math.ceil(c.states.length/2))%c.states.length
   art.innerHTML=preview(id,next)
  }
  const reset=()=>{art.innerHTML=preview(id,index)}
  a.onpointerenter=e=>{if(e.pointerType==='mouse')change()}
  a.onpointerleave=reset
  a.onfocus=()=>{if(a.matches(':focus-visible'))change()}
  a.onblur=reset
  if(saved?.selected===id&&!a.hidden){
   a.focus({preventScroll:true})
   a.scrollIntoView({block:'nearest'})
  }
 }
}
