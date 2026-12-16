'use strict'
// Anchor the selected editions by their wording. If the wording changes,
// keep the translation intact until the alignment has been reviewed.
function studyEnglish(d,page){
 if(page.translation?.segments)return
 const text=page.translation?.text
 if(!text||!['lamp','sukkah','wash'].includes(d.id))return
 const anchors={
  lamp:[[1,'If a Gentile lit',' RAMA:'],[4,'However, if a Gentile',' RAMA:'],[7,'every Jew may make use',' The same applies']],
  sukkah:[[1,'Women, slaves',' A tumtum'],[2,'A tumtum',' And similarly'],[3,'And similarly',null]],
  wash:[[1,'If one stayed',' Rem"a:'],[2,'Rem"a:',null]]
 }
 let cursor=0,html=''
 for(const [n,start,end] of anchors[d.id]){
  const i=text.indexOf(start,cursor),j=end?text.indexOf(end,i):text.length
  if(i<cursor||j<=i)return
  html+=esc(text.slice(cursor,i))+`<a class="span" data-en="${n-1}" href="${href(readPath(d.part,d.s,d.k,n-1))}">${esc(text.slice(i,j))}</a>`
  cursor=j
 }
 $('.en .english-text').innerHTML=html+esc(text.slice(cursor))
}
function bindMargin(d,page,parts,index,showRow){
 const small=()=>matchMedia('(max-width:1050px)').matches
 const explicit=parts[5]==='study'
 let state=studyState(d,parts[6],parts[7])
 let active=explicit||parts[4]==null
 let row=index
 const label=t('Commentators','מפרשים')
 const margin=$('#study-margin')
 $('#margin-tools').innerHTML=`<div class="modes"><button id="show-study">${label}</button>
 <button id="show-lean">${t('Lean readings','קריאות ב־Lean')}</button></div>`
 $('#mobile-study').innerHTML=`<button class="open" id="open-sheet">${icon('book',17)}${label}</button>
 <a class="open" id="mobile-play"></a>
 <dialog id="study-sheet" aria-label="${label}"><div class="voice-heading"><h2>${label}</h2>
 <button id="close-sheet">${t('Close','סגירה')} ×</button></div><div class="sheet-body"></div></dialog>`
 const sheet=$('#study-sheet')
 studyEnglish(d,page)
 function paint(){
  const selected=active?state.selected:null
  const rows=selected?selected.rows:state.trace&&active?state.voices.filter(a=>state.traceIds.includes(a.id)).flatMap(a=>a.rows):[row+1]
  const links=state.voices.slice(1).flatMap(a=>a.rows)
  for(const el of app.querySelectorAll('[data-span],[data-en]')){
   const n=+(el.dataset.span??el.dataset.en)+1
   el.classList.toggle('annotated',links.includes(n))
   el.setAttribute('aria-pressed',rows.includes(n))
  }
  $('#show-study').setAttribute('aria-pressed',active)
  $('#show-lean').setAttribute('aria-pressed',!active)
  $('.readings').classList.toggle('with-commentary',active)
  const jump=href(studyPath(d,state))
  $('#mobile-play').href=jump
  $('#mobile-play').innerHTML=icon('play',16)+esc(d.title)
  const head=`<a class="open" href="${jump}">${icon('play',17)}${t('Explore the case','לניסוי')} · ${esc(d.title)}</a>
  <p class="study-context">${esc(studyContext(d,state))}</p>
  <p class="margin-summary">${esc(state.summary)}</p>`
  const content=studyPicker(d,state,true)+head+voiceMarkup(state,true)+`<p class="study-credit">${t('Project summaries. Select a name for the cited sources.','תמציות המיזם. בחרו שם לעיון במקורות.')}</p>`
  const target=sheet.open?$('.sheet-body'):margin
  target.innerHTML=content
  bindStudyPicker()
  target.querySelectorAll('[data-voice]').forEach(b=>{
   b.onclick=()=>{
    const id=b.dataset.voice
    state=studyState(d,studyBits(state.v),b.getAttribute('aria-expanded')==='true'?'all':id)
    row=(state.selected?.rows[0]||row+1)-1
    active=true
    showRow(row)
    save()
    const btn=target.querySelector(`[data-voice="${id}"]`)
    btn.focus({preventScroll:true})
    if(sheet.open){btn.parentElement.scrollIntoView({block:'nearest'});alignSource()}
    else if(!small()){
     btn.parentElement.scrollIntoView({block:'nearest'})
     Array.from(app.querySelectorAll('.parallel [aria-pressed=true]')).find(n=>n.getClientRects().length)?.scrollIntoView({block:'nearest'})
    }
   }
  })
 }
 function save(){
  studyPositions.set(d.id,state.slug.split('/'))
  route=lastRead=active?marginPath(d,state,row):readPath(d.part,d.s,d.k,row)
  history.replaceState(null,'',href(route))
  chrome()
 }
 function alignSource(){
  const highlights=Array.from(app.querySelectorAll('.parallel .span[aria-pressed=true]')).filter(n=>n.getClientRects().length)
  const el=highlights.find(n=>n.closest('[lang]')?.lang===lang)||highlights[0]
  if(!el)return
  const rect=el.getBoundingClientRect(),top=sheet.getBoundingClientRect().top
  if(rect.top<12||rect.bottom>top-8)window.scrollBy(0,rect.top-Math.max(12,(top-rect.height)/2))
 }
 function openSheet(){
  if(!sheet.open)sheet.showModal()
  paint()
  sheet.scrollTop=0
  alignSource()
 }
 $('#open-sheet').onclick=()=>{active=true;openSheet();save()}
 $('#close-sheet').onclick=()=>sheet.close()
 sheet.onclose=()=>{if(sheet.isConnected)paint()}
 $('#show-study').onclick=()=>{active=true;paint();save()}
 $('#show-lean').onclick=()=>{active=false;paint();save()}
 $('.column.en').addEventListener('click',e=>{
  const el=e.target.closest('[data-en]')
  if(el){e.preventDefault();showRow(+el.dataset.en,'english')}
 })
 paint()
 if(small()&&explicit)openSheet()
 return {onRow(i,origin){
  row=i
  if(!origin){paint();return true}
  if(origin==='text'||origin==='english'){
   const linked=state.voices.filter(a=>a.id!=='base'&&a.rows.includes(i+1))
   active=linked.length>0
   state=studyState(d,studyBits(state.v),linked.length===1?linked[0].id:'all')
   if(active){
    if(small())openSheet()
    else paint()
    save()
    return true
   }
  }
  active=false
  paint()
  return false
 }}
}
