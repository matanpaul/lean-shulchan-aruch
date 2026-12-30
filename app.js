'use strict'
const $=selector=>document.querySelector(selector)
const {books,cases,roles,comparisons}=library.meta
const names={oc:'Orach Chayim',yd:"Yoreh De’ah",eh:'Even HaEzer',cm:'Choshen Mishpat',get:'Seder HaGet',halitzah:'Seder Halitzah'}
const labels={rule:'Rule',opinion:'Opinion',custom:'Custom',exception:'Exception',preference:'Preference',decision:'Decision',doubt:'Doubt',classification:'Classification',definition:'Definition',reason:'Reason',reference:'Reference',illustration:'Illustration'}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const t=(en,he)=>lang==='he'?he:en
const book=p=>t(names[p],books[p].he)
const pad=n=>String(n).padStart(3,'0')
const role=r=>t(labels[r],roles[r])
const layer=r=>r==='M'?t('Main text','גוף הסעיף'):t('Gloss','הגהה')
const app=$('#app')
let lang,route,desc,view,active,token=0,side='',lastRead='read/oc/55/16'
const href=path=>'#'+lang+'/'+path
const readPath=(p,s,k,row)=>`read/${p}/${s}/${k}${row==null?'':'/'+row}`
function heb(n){
 let out=''
 for(const [v,c] of [[400,'ת'],[300,'ש'],[200,'ר'],[100,'ק'],[90,'צ'],[80,'פ'],[70,'ע'],[60,'ס'],[50,'נ'],[40,'מ'],[30,'ל'],[20,'כ'],[16,'טז'],[15,'טו'],[10,'י'],[9,'ט'],[8,'ח'],[7,'ז'],[6,'ו'],[5,'ה'],[4,'ד'],[3,'ג'],[2,'ב'],[1,'א']]){
  if((v===16||v===15)&&n!==v)continue
  while(n>=v){out+=c;n-=v}
 }
 return out.length===1?out+'׳':out.slice(0,-1)+'״'+out.slice(-1)
}
function cite({part:p,s,k},short=false){
 const appendix=books[p].sizes.length===1
 const numbers=appendix?(k||''):s+(k?':'+k:'')
 return t((short&&!appendix?p.toUpperCase():names[p])+' '+numbers,
  (short&&!appendix?{oc:'או״ח',yd:'יו״ד',cm:'חו״מ',eh:'אה״ע'}[p]:books[p].he)+' '+(appendix?'':heb(s))+(k?' '+heb(k):''))
}
function chrome(){
 closeObjectPreview()
 const repoLabel=t('View the project on GitHub','למאגר הפרויקט ב־GitHub')
 const play=view!=='read'&&view!=='home'
 document.body.dataset.view=view
 $('#collections').innerHTML=['gallery','comparisons','studies','beyond','machloket','dependencies','cross','trace'].includes(view)||route==='lab'?playgroundNav():''
 document.documentElement.lang=lang
 document.documentElement.dir=t('ltr','rtl')
 $('header').innerHTML=`<div class="bar">
 <a class="brand" href="${href('home')}"><img width="34" height="34" alt="" src="mark.svg">${t('Shulchan Aruch <em>Lab</em>','מעבדת שולחן ערוך')}</a>
 <nav><a href="${href('home')}" ${view==='home'?'aria-current="page"':''}>${t('Home','בית')}</a>
 <a href="${href('play')}" ${play?'aria-current="page"':''}>${icon('play')}${t('Playground','ניסויים')}</a>
 <a href="${esc(href(lastRead))}" ${view==='read'?'aria-current="page"':''}>${icon('book')}${t('Explorer','עיון')}</a></nav>
 <div class="tools"><a class="lang" href="#${t('he','en')}/${esc(route)}" lang="${t('he','en')}">${icon('globe',18)}${t('עברית','English')}</a>
 <a class="repo" href="${projectRepo}" target="_blank" rel="noopener noreferrer" aria-label="${repoLabel}" title="${repoLabel}">${icon('github',22)}</a></div></div>`
 $('footer').innerHTML=`<span>${icon('info',16)}${t('For textual study only. Model results are not practical rulings.','ללימוד ולעיון בלבד. אין לראות בתוצאות המודל פסק הלכה.')}</span>
 <span>${t('Lemberg editions via Sefaria','מהדורות למברג דרך ספריא')} · Lean 4</span>
 <span>${icon('code',16)}${external(projectRepo,t('GitHub repository','המאגר ב־GitHub'))}</span>`
}
function sourceText(page,ids=[]){
 const marked=new Set()
 for(const i of ids){
  const row=page.rows[i]
  for(let w=row.first;w<=row.last;w++)marked.add(w)
 }
 return page.text.split(' ').map((word,i)=>
  (marked.has(i+1)&&!marked.has(i)?'<mark>':'')+esc(word)+(marked.has(i+1)&&!marked.has(i+2)?'</mark>':'')).join(' ')
}
function leanCode(c,st){
 const rows=c.page.rows, focus=st.matches.length?st.matches:rows.map((_,i)=>i)
 return `<div class="lean"><div class="micro">${t('Lean query','שאילתה ב־Lean')}</div><pre dir="ltr">import ShulchanAruch.${books[c.part].module}.Details
open ShulchanAruch.Orach
open ShulchanAruch.Orach.Detail${c.part==='oc'?'':'\nopen ShulchanAruch.'+books[c.part].module+'.Detail'}

#eval (${esc(st.call)}).map Clause.outcome
-- ${esc(JSON.stringify(st.matches.map(i=>rows[i].outcome)))}</pre>
 <div class="micro">${st.matches.length?t('Matching definitions','הגדרות תואמות'):t('Definitions','הגדרות')}</div>${focus.map(i=>definition(c.page,i)).join('')}</div>`
}
function definition(page,i){
 return `<pre dir="ltr"><small>${page.path} · L${page.start+i+1}</small>\n${esc(page.rows[i].lean)}</pre>`
}
function sourcePanel(id,c,st){
 const source=`<div dir="rtl" lang="he" class="passage">${sourceText(c.page,st.matches)}</div>
 <div class="byline">${t('Lemberg','למברג')} · ${books[c.part].year} · ${external(sefaria(c.part,c.s,c.k,'he'),t('Sefaria','ספריא'))}</div>`
 const en=`<div class="english-text" lang="en" dir="ltr">${esc(c.page.translation.text)}</div>${creditLine(c.page.translation)}
 <details><summary>${t('English study paraphrase','תמצית לימודית באנגלית')}</summary><p class="study" lang="en" dir="ltr">${studyText(id,st.matches)}</p></details>`
 return `${side==='lean'?leanCode(c,st):side==='source'?source:en}
 <a class="open" href="${href(readPath(c.part,c.s,c.k,st.matches[0]))}">${icon('book',18)}${t('Open in Explorer','פתיחה בעיון')}</a>`
}
// Only pages showing the community state need GitHub. Keep the reader offline.
let watchingCommunity=false
function checkCommunity(force=false){
 if(!document.hidden&&(view==='home'||view==='beyond'))community.refresh(force)
}
function watchCommunity(){
 if(!watchingCommunity){
  watchingCommunity=true
  community.onChange(()=>{
   if(view==='home')updateHomeCommunity()
   if(view==='beyond')beyond.updateCommunity()
  })
  setInterval(()=>checkCommunity(),15000)
  document.addEventListener('visibilitychange',()=>checkCommunity())
  addEventListener('online',()=>checkCommunity(true))
 }
 checkCommunity()
}
function render(scroll=true){
 const parts=location.hash.slice(1).split('/')
 lang=parts.shift()==='he'?'he':'en'
 desc=descriptions()
 const id=parts[0]==='play'&&Object.hasOwn(cases,parts[1])?parts[1]:null
 const comparison=parts[0]==='compare'&&comparisons.find(c=>c.id===parts[1])
 const study=parts[0]==='study'&&studyById(parts[1])
 view=parts[0]==='beyond'?'beyond':!parts[0]||parts[0]==='home'?'home':parts[0]==='study'?(study?'study':'studies'):parts[0]==='read'?'read':parts[0]==='lab'?'lab':parts[0]==='compare'?(comparison?'compare':'comparisons'):id?'play':'gallery'
 if(['trace','jethro','machloket','dependencies','cross'].includes(parts[0]))view=parts[0]
 const turn=++token
 if(scroll)window.scrollTo(0,0)
 if(view==='home'){
  const n=/^[1-9]$/.test(parts[1])?Number(parts[1]):9
  const compare=parts[2]==='readings'
  const section=['research','community'].includes(parts[1])?parts[1]:''
  route=section?'home/'+section:homeRoute(n,compare)
  chrome()
  homePage(n,compare)
  watchCommunity()
  if(section)document.fonts.ready.then(()=>{
   if(turn===token&&route==='home/'+section)$('.home-'+section).scrollIntoView({block:'start'})
  })
 }else if(['trace','jethro','machloket','dependencies','cross'].includes(view)){
  const reader=view==='dependencies'?dependencyGraph:view==='cross'?crossBook:view==='machloket'?machloket:view==='jethro'?jethroStudy:sourceTraces
  reader.open(parts,turn).catch(e=>{
   if(turn===token)app.textContent=t('Could not load the studies. Reload the page.','טעינת העיונים נכשלה. נסו לרענן את העמוד.')
   console.error(e)
  })
 }else if(view==='beyond'){
  beyond.open(parts,turn).catch(e=>{
   if(turn===token)app.textContent=t('Unable to load the survey. Rebuild the site and reload.','לא ניתן לטעון את הסקירה. יש לבנות את האתר מחדש ולרענן.')
   console.error(e)
  })
  watchCommunity()
 }else if(view==='studies'){
  route=studyList().some(d=>d.part===parts[1])?'study/'+parts[1]:'study'
  chrome()
  studyGallery()
 }else if(view==='study'){
  openStudy(study,parts)
 }else if(view==='gallery'){
  active=null
  side=''
  const volume=parts[1]==='volume'&&Object.values(cases).some(c=>c.part===parts[2])?parts[2]:''
  route=galleryPath(volume)
  chrome()
  gallery(volume)
 }else if(view==='play'){
  if(active!==id)side=''
  active=id
  const index=Number.isInteger(+parts[2])&&cases[id].states[+parts[2]]?+parts[2]:desc[id].initial
  const compare=id==='courts'&&parts[3]==='readings'
  route=guidedPath(id,index,compare)
  lastRead=readPath(cases[id].part,cases[id].s,cases[id].k,cases[id].states[index].matches[0])
  chrome()
  playground(id,index,compare)
 }else if(view==='comparisons'){
  const volume=['eh','cm'].includes(parts[1])?parts[1]:''
  route=volume?parts.slice(0,3).join('/'):'compare'
  chrome()
  if(volume)openReview(volume,parts[2],turn).catch(error=>{
   if(turn===token)app.textContent=t('Could not load the local reviews.','טעינת העיונים נכשלה.')
   console.error(error)
  })
  else comparisonGallery()
 }else if(view==='compare'){
  compareCase(comparison,parts)
 }else{
  route=parts.join('/')
  if(view==='read')lastRead=route
  chrome()
  const show=view==='read'?explorer:workbench
  show(parts,turn).catch(e=>{
   if(turn===token)app.textContent=t('Unable to open the local edition. Rebuild the site and reload.','לא ניתן לפתוח את המהדורה המקומית. יש לבנות מחדש ולטעון את האתר.')
   console.error(e)
  })
 }
}
addEventListener('hashchange',()=>render())
render()
