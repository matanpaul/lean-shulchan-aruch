'use strict'
const studyCatalog=new Map()
function studyList(){
 if(studyCatalog.has(lang))return studyCatalog.get(lang)
 const lamp=lampStudy(),sukkah=sukkahStudy(),wash=washStudy()
 const pairs=comparisons.map(ocPairedStudy)
 const pair=pairs.find(d=>d.comparison==='276-1-1-4')
 // Preserve the original study URLs while adding the other tests at each address.
 lamp.comparison=pair.comparison
 for(const d of [lamp,sukkah,wash]){
  const evaluate=d.evaluate
  d.evaluate=v=>{
   const result=evaluate(v)
   const extra=d===wash?washParallels():d===lamp?pair.evaluate(v).voices.filter(a=>a.kind):ocNotes(640,1,[1,2,3])
   return {...result,voices:[...result.voices,...extra]}
  }
 }
 const studies=[lamp,sukkah,wash,...pairs.filter(d=>d!==pair),...ocSupplements(),...externalStudies(),...ydStudies()]
 const members=new Map()
 for(const d of studies){
  const key=[d.part,d.s,d.k].join('/')
  if(!members.has(key))members.set(key,[])
  d.siblings=members.get(key)
  d.siblings.push(d)
  d.topic=d===lamp?t('Different conclusions','מחלוקת למעשה'):
   d===sukkah?t('Different grounds','טעמים שונים'):
   d===wash||d.id.startsWith('open-')?t('Open question','שאלה פתוחה'):
   d.id.startsWith('note-')?t('Text & commentary','נוסח ופירוש'):
   d.id.endsWith('-gap')?t('Coverage gap','פער במודל'):t('Compare readings','השוואת קריאות')
 }
 studyCatalog.set(lang,studies)
 return studies
}
function studyById(id){return studyList().find(d=>d.id===id)}
function passageStudy(p,s,k,id){
 const first=studyList().find(d=>d.part===p&&d.s===s&&d.k===k)
 return first?.siblings.find(d=>d.id===id)||first
}
function studyPicker(d,state,reader){
 if(d.siblings.length===1)return ''
 return `<label class="study-picker">${t('Cases in this passage','מקרים בסעיף זה')} · ${d.siblings.length}
 <select data-sibling>${d.siblings.map(other=>{
  const st=d===other?state:studyState(other,...(studyPositions.get(other.id)||[]))
  const path=reader?marginPath(other,st):studyPath(other,st)
  return `<option value="${href(path)}" ${d===other?'selected':''}>${esc(other.title)}</option>`
 }).join('')}</select></label>`
}
function bindStudyPicker(){
 for(const sel of app.querySelectorAll('[data-sibling]'))sel.onchange=()=>location.hash=sel.value
}
function comparisonStudyLink(c,facts){
 const d=studyList().find(x=>x.comparison===c.id)
 if(!d)return ''
 const bits=studyBits(d.initial.map((value,i)=>i<Object.keys(c.labels).length?facts[Object.keys(c.labels)[i]]:value))
 return `<a class="open study-jump" href="${href('study/'+d.id+'/'+bits+'/all')}">${icon('book',17)}${t('Compare the commentators','השוואת המפרשים')}</a>`
}
function studyArt(d,v,compact=false){
 const marks=compact?'':Object.entries(d.pins?.(v)||d.marks).map(([i,xy])=>brassMark(xy,`data-hot="${i}"`)).join('')
 return engravedPlate(d.id,d.title,d.draw(v),v,i=>d.labels[i],marks,compact)
}
function indexedVoices(d){
 return d.evaluate(d.initial).voices.filter(a=>a.id!=='base'&&(!a.kind||a.kind==='note'))
}
function commentatorIndex(studies){
 const people=new Map()
 for(const d of studies){
  for(const a of indexedVoices(d)){
   const name=a.name
   if(!people.has(name))people.set(name,new Map())
   const group=people.get(name)
   if(group.has(d.id))continue
   const state=studyState(d,studyBits(d.initial),a.id)
   group.set(d.id,`<a href="${href(marginPath(d,state))}">${cite(d,true)} · ${esc(d.title)}</a>`)
  }
 }
 return `<details class="study-index"><summary>${icon('book',18)}${t('Read by commentator','עיון לפי מפרש')}</summary>
 <div class="study-people">${[...people].sort(([a],[b])=>a.localeCompare(b,lang)).map(([name,links])=>`<details><summary>${esc(name)} <bdi>${links.size}</bdi></summary>${[...links.values()].join('')}</details>`).join('')}</div></details>`
}
function studyGallery(){
 const studies=studyList(),saved=history.state
 const part=location.hash.split('/')[2]
 let volume=['oc','yd'].includes(part)?part:''
 const filters=['','oc','yd'].map(p=>`<button data-book="${p}" aria-pressed="${p===volume}">${p?book(p):t('All','הכול')} <bdi>${studies.filter(d=>!p||p===d.part).length}</bdi></button>`).join('')
 const catalog=studies.map(d=>({
  d,words:normal([d.title,d.question,cite(d),cite(d,true),d.s+':'+d.k,...indexedVoices(d).map(a=>a.name)].join(' ')),
  state:studyState(d,...(studyPositions.get(d.id)||[]))
 }))
 document.title=t('Commentators · Shulchan Aruch Lab','מפרשים · מעבדת שולחן ערוך')
 app.innerHTML=`<section class="gallery studies">
 <div class="gallery-head"><div><h1>${t('Commentators','מפרשים')}</h1>
 <p>${t('Choose a case to compare readings of the same facts.','בחרו מקרה להשוואת פירושים על סמך אותם הנתונים.')}</p></div>
 <div class="volumes">${filters}</div></div>
 <div class="study-search"><label>${icon('search',19)}<input type="search" id="study-search" dir="auto" aria-label="${t('Search studies','חיפוש בעיונים')}" placeholder="${t('Case, commentator or citation','מקרה, מפרש או מראה מקום')}"></label><span id="study-count" role="status"></span></div>
 <div id="catalog-authors"></div>
 <div class="plates"></div>
 <p class="study-credit">${t('Bilingual study summaries by the project. Citations link to Sefaria, Wikisource and the other editions used.','תמציות לימוד בשתי שפות מאת המיזם. מראי המקום מקשרים לספריא, לוויקיטקסט ולמהדורות נוספות.')}</p></section>`
 const input=$('#study-search')
 input.value=saved?.search||''
 const observer=new IntersectionObserver(entries=>{
  for(const e of entries)if(e.isIntersecting){
   const el=e.target
   if(el.isConnected)el.paint(false)
   observer.unobserve(el)
  }
 },{rootMargin:'520px'})
 function paint(){
  observer.disconnect()
  const terms=normal(input.value).split(' ')
  const matches=catalog.filter(({d,words})=>(!volume||d.part===volume)&&terms.every(q=>words.includes(q)))
  $('#study-count').textContent=matches.length+' '+t(matches.length===1?'study':'studies','עיונים')
  $('#catalog-authors').innerHTML=matches.length?commentatorIndex(matches.map(m=>m.d)):''
  $('.plates').innerHTML=matches.map(({d,state},i)=>`<a class="plate" data-study="${d.id}" href="${href(studyPath(d,state))}">
   <span class="plate-art" dir="ltr" aria-hidden="true"></span><span class="plate-no" aria-hidden="true">${String(i+1).padStart(2,'0')}</span>
   <div class="plate-caption"><div><small class="micro">${d.topic}</small><h2>${esc(d.title)}</h2><span>${cite(d)}</span></div>${icon('arrow',22)}</div></a>`).join('')||`<p>${t('No studies match this search.','לא נמצאו עיונים מתאימים.')}</p>`
  app.querySelectorAll('[data-study]').forEach((a,i)=>{
   const {d,state:{v}}=matches[i],art=a.querySelector('.plate-art')
   a.paint=on=>{art.innerHTML=studyArt(d,on?studyToggle(d,v,+Object.keys(d.marks)[0]):v,true)}
   const preview=on=>{if(!matchMedia('(prefers-reduced-motion: reduce)').matches)a.paint(on)}
   if(i<6)a.paint(false)
   else observer.observe(a)
   a.onpointerenter=e=>{if(e.pointerType==='mouse')preview(true)}
   a.onfocus=()=>{if(a.matches(':focus-visible'))preview(true)}
   a.onblur=a.onpointerleave=()=>preview(false)
   a.onclick=()=>history.replaceState({study:d.id,search:input.value},'')
  })
 }
 function setRoute(){
  route='study'+(volume?'/'+volume:'')
  history.replaceState({search:input.value},'',href(route))
  chrome()
 }
 app.querySelectorAll('[data-book]').forEach(b=>b.onclick=()=>{
  volume=b.dataset.book
  app.querySelectorAll('[data-book]').forEach(e=>e.setAttribute('aria-pressed',e===b))
  setRoute()
  paint()
 })
 input.oninput=()=>{history.replaceState({search:input.value},'');paint()}
 if(volume)setRoute()
 paint()
 const chosen=Array.from(app.querySelectorAll('[data-study]')).find(a=>a.dataset.study===saved?.study)
 if(chosen){chosen.focus({preventScroll:true});chosen.scrollIntoView({block:'nearest'})}
}
