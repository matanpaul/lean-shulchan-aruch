'use strict'
const attempts=new Map(), positions=new Map()
let studyMode=false
const guidedPath=(id,index,compare)=>'play/'+id+'/'+index+(compare?'/readings':'')
const casePath=id=>'play/'+id+'/'+(positions.get(id)??desc[id].initial)
function presentation(id,[v,custom]){
 const d=desc[id], opt=d.options?.[cases[id].axes[0].indexOf(v)]
 const data={
  scroll:[6,t('A scroll','ספר תורה'),t('for sale?','למכירה?'),d.question,t('Select the book or ring to change each purpose.','בחרו בספר או בטבעת לשינוי מטרת המכירה.')],
  coin:[6,t('Less than','פחות'),t('a perutah.','משווה פרוטה.'),d.question,t('Select the scales to change the original claim.','בחרו במאזניים לשינוי סכום התביעה המקורית.')],
  scribe:[6,t('Who are','מי הם'),t('the spouses?','בני הזוג?'),d.question,t('Select the seal to change the circumstances.','בחרו בחותם לשינוי הנסיבות.')],
  dusk:[3,t('By day','ביום'),t('or by night?','או בלילה?'),d.question,t('Select the sky to change the time.','בחרו בשמים לשינוי השעה.')],
  shofar:[4,t('Whose intent','של מי'),t('matters?','הכוונה נדרשת?'),d.question,t('Select a seal to change that person’s intent.','לחצו על חותם לשינוי הכוונה של השומע או התוקע.')],
  vessels:[4,t('One vessel','כלי אחד'),t('or many?','או כמה כלים?'),d.question,t('Select a cup to set the count. Select the last lit cup to remove it.','בחרו גביע לקביעת הכמות. לחצו שוב על הגביע המואר האחרון כדי להסירו.')],
  courts:[5,t('Can they form','האם העשרה'),t('a minyan?','מצטרפים למניין?'),d.premise,t('Select a light to move one person across.','לחצו על נקודת אור כדי להעביר אדם לחצר השנייה.')],
  lights:[3,t('How many','כמה'),t('lights?','נרות מדליקים?'),t('Choose a night of Hanukkah. Count the lights described in the main text, excluding the shamash.','בחרו לילה בחנוכה. כמה נרות מדליקים לפי גוף הסעיף, מלבד השמש?'),t('Select a lamp to set the night.','בחרו נר כדי לשנות את הלילה.')],
  sukkah:[5,t('Is it high','האם הסוכה'),t('enough?','גבוהה מספיק?'),t('Does this height alone disqualify the sukkah?','האם הגובה לבדו פוסל את הסוכה?'),t('Drag the roof up or down, or select a height.','גררו את הסכך למעלה או למטה, או בחרו גובה.')],
  needle:[6,t('Two opinions,','שתי דעות,'),t('one needle.','מחט אחת.'),d.question,t('Select the lens to change what is known about the eye.','לחצו על העדשה כדי לשנות את המידע על הנקב.')],
  omer:[5,t('A day','יום אחד'),t('in doubt.','בספק.'),d.question,t('Select the center to change what is known.','לחצו במרכז כדי לשנות את המידע על הדילוג.')],
  key:[8,t('Who searches','מי בודק'),t('the house?','את הבית?'),d.question,t('Select the key to move it. The center leaves the time unknown.','לחצו על המפתח כדי להזיזו. האמצע מייצג זמן לא ידוע.')],
  mixture:[5,t('A spilled','תערובת'),t('mixture.','שנשפכה.'),t('Like ingredients spilled and can no longer be measured. Was a permitted majority established?','תערובת מין במינו נשפכה ואי אפשר למדוד אותה. האם נודע שרובה היתר?'),t('Select the seal to change the evidence of a majority.','לחצו על החותם כדי לשנות את המידע על הרוב.')],
  ratio:[6,t('How much','כמה היתר'),t('is enough?','נדרש?'),d.question,t('Use the brass controls to add or remove a measure.','השתמשו בסימני הפלוס והמינוס כדי לשנות את הכמות.')],
  matzah:[2,t('One act,','מעשה אחד,'),t('two obligations.','שתי מצוות.'),d.question,t('Select the matzah to change the wrapping.','לחצו על המצה לשינוי הכריכה.')],
  minyan:[5,t('Who completes','מי משלים'),t('the minyan?','את המניין?'),d.question,t('Select a place to change attendance. The seal changes the local custom.','לחצו על מקום לשינוי הנוכחות ועל החותם לשינוי המנהג.')]
 }[id]
 const [length,first,last,context,hint]=data
 let caption=opt
 if(id==='shofar'||id==='scroll')caption=(id==='scroll'?[t('Study','לימוד'),t('Marriage','נישואין')]:[t('Listener','שומע'),t('Blower','תוקע')]).map((label,i)=>`<span>${label} · ${d.options[cases[id].axes[i].indexOf(i?custom:v)]}</span>`).join('<i></i>')
 else if(id==='vessels')caption=`<b>${v}</b> ${v===1?t('vessel','כלי'):t('vessels','כלים')}`
 else if(id==='courts')caption=`<span dir="${t('ltr','rtl')}"><b>${v}</b> ${t('Large courtyard','חצר גדולה')}</span><i></i><span dir="${t('ltr','rtl')}"><b>${10-v}</b> ${t('Small courtyard','חצר קטנה')}</span>`
 else if(id==='lights')caption=t('Night','לילה')+' <b>'+v+'</b>'
 else if(id==='sukkah')caption=`<b>${v}</b> ${t('handbreadths','טפחים')}`
 else if(id==='ratio')caption=`<b>${v}</b> ${t('permitted measures','חצאי זיתים של היתר')}`
 else if(id==='minyan')caption=`<span><b>${10-v}</b> ${t('present','נוכחים')}</span><i></i><span>${t('Custom','מנהג')} · ${d.options[cases[id].axes[1].indexOf(custom)]}</span>`
 else if(id==='needle')caption=v===null?t('Eye unknown','נקב לא ידוע'):v?t('With an eye','מחט נקובה'):t('Without an eye','מחט שאינה נקובה')
 else if(id==='key')caption=v===null?t('Time unknown','זמן לא ידוע'):v?t('Before the 14th','לפני י״ד'):t('On or after the 14th','מי״ד ואילך')
 else if(id==='mixture')caption=v===null?t('No information','אין מידע'):v?t('Permitted majority established','נודע שרובו היתר'):t('Majority not established','לא נודע שרובו היתר')
 else if(id==='matzah')caption=v===null?t('Wrapping unknown','לא ידוע אם נכרכו'):v?t('Wrapped in fiber','כרוכים בסיב'):t('Unwrapped','ללא כריכה')
 const [start,end]=({coin:[6,14],shofar:[44,48],key:[3,8],matzah:[13,19],omer:[17,24]})[id]||[0,length]
 const phrase=cases[id].page.text.split(' ').slice(start,end).join(' ')
 return {phrase,first,last,context,hint,caption}
}
function outcomeText(id,c,st){
 if(!st.matches.length)return t('No matching rule','אין כלל מתאים')
 return st.matches.map(i=>{
  const r=c.page.rows[i]
  const prefix=id==='needle'?(r.role==='opinion'?t('Second','דעה שנייה'):t('First','דעה ראשונה'))+' · ':''
  return prefix+t(english[r.outcome],r.outcome)
 }).join(' / ')
}
function alternatives(id,c,index){
 // Keys come from the actual ordered outcomes, including disagreements.
 const key=st=>JSON.stringify(st.matches.map(i=>c.page.rows[i].outcome))
 const options=new Map(c.states.map(st=>[key(st),outcomeText(id,c,st)]))
 if(id==='sukkah')options.set('valid',t('The sukkah is valid','הסוכה כשרה'))
 if(id==='ratio')options.set('[]',t('No matching rule','אין כלל מתאים'))
 const answer=key(c.states[index])
 let list=[...options.keys()]
 if(id==='lights'){
  const from=Math.min(5,Math.max(0,index-((index*5+1)%3)))
  list=list.slice(from,from+3)
 }
 if(id==='courts')list=[list[2],list[0],list[1]]
 return {labels:list.map(x=>options.get(x)),correct:list.indexOf(answer)}
}
function prediction(id,c,index,past,copy){
 const st=c.states[index],{labels,correct}=alternatives(id,c,index)
 const locus=`<a class="locus" href="${href(lastRead)}">${cite(c)}</a>`
 if(!studyMode&&past==null){
  return `${locus}<h1>${copy.first} <em>${copy.last}</em></h1>
   <p>${copy.context}</p><h2>${t('Predict the Lean result','מה יחזיר המודל ב־Lean?')}</h2>
   <div class="answers">${labels.map((label,i)=>`<button data-vote="${i}"><svg width="26" height="24" viewBox="0 0 26 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true">${[
    '<circle cx="10" cy="12" r="6"/><circle cx="16" cy="12" r="6"/>',
    '<circle cx="6" cy="12" r="4.5"/><circle cx="20" cy="12" r="4.5"/>',
    '<circle cx="13" cy="12" r="8" stroke-dasharray="3 3"/><circle cx="13" cy="12" r="1.2"/>'
   ][i]}</svg>${esc(label)}</button>`).join('')}</div>`
 }
 const words=c.page.text.split(' ')
 const excerpts=[...new Set(st.matches.map(i=>c.page.rows[i]).map(r=>words.slice(r.first-1,r.last).join(' ')))]
 const feedback=studyMode?t('Lean result','תוצאת Lean'):past===correct?t('Your prediction matches Lean','התחזית תואמת לתוצאת Lean'):t('Your prediction','התחזית שלכם')+' · '+labels[past]
 const text=outcomeText(id,c,st)
 const history=attempts.get(id)
 const finished=history.size===c.states.length
 const score=[...history].filter(([i,v])=>alternatives(id,c,i).correct===v).length
 return `${locus}<div class="reveal">
 ${studyMode?`<p class="study-question">${esc(desc[id].question)}</p>`:''}
 <div class="feedback">${esc(feedback)}</div>
 <h1 class="${text.length>30?'long-result':''}">${esc(text)}</h1>
 ${excerpts.length?`<blockquote dir="rtl" lang="he">${excerpts.map(esc).join(' ⋯ ')}</blockquote>`:''}
 <p>${desc[id].note(st.choices,!!st.matches.length)}</p>
 ${!studyMode&&finished?`<p>${t('Correct predictions','תחזיות נכונות')} · <bdi>${score} / ${history.size}</bdi></p>`:''}
 <div class="result-links">${id==='courts'?`<a class="court-open" href="${href(guidedPath(id,index,true))}">${icon('list',18)}${t('Compare readings','השוואת קריאות')}</a>`:''}<button data-side="lean">${icon('code',18)}${t('Inspect Lean','בדיקת הקוד')}</button><a href="${href(lastRead)}">${icon('book',17)}${t('Read the source','עיון במקור')}</a></div>
 ${!studyMode?`<button class="next" id="advance">${finished?t('Start again','מתחילים מחדש'):t('Try another case','למקרה הבא')}</button>`:''}</div>`
}
function controls(id,c,index,compare=false){
 const d=desc[id],st=c.states[index],votes=attempts.get(id)
 return c.axes.map((axis,i)=>{
  const numeric=typeof axis[0]==='number',label=i?d.second:d.label
  return `<fieldset><legend class="sr-only">${label}</legend>
   <div class="strip-head"><span>${id==='courts'?t('Choose a split','בחירת חלוקה'):label}</span>
   ${!i?`<div>${compare?`<span class="court-key">${t('Readings differ','הקריאות חלוקות')}</span>`:!studyMode?`<span>${t('Tried','נבדקו')} <bdi>${votes.size} / ${c.states.length}</bdi></span>`:''}
   <button id="reset">${icon('reset',15)}${t('Reset','איפוס')}</button></div>`:''}</div>
   <div class="strip ${numeric?'numbers':''}" ${numeric?'dir="ltr"':''} style="--len:${axis.length}">
   ${axis.map((value,j)=>{
    const stateIndex=axisIndex(c,index,i,j),v=votes.get(stateIndex)
    const court=id==='courts'
    const word=court?`${value}<i>/</i>${10-value}`:numeric?value:d.options[j]
    const differs=compare&&courtDiffers(c.states[stateIndex])
    const aria=court?`aria-label="${value} · ${t('Large courtyard','חצר גדולה')}, ${10-value} · ${t('Small courtyard','חצר קטנה')}${differs?', '+courtPreview(c.states[stateIndex]):''}"`:''
    return `<button ${differs?'class="court-diff" ':''}data-axis="${i}" data-val="${j}" aria-pressed="${value===st.choices[i]}" ${aria}>${word}${v!=null&&!studyMode&&!compare?`<small>${v===alternatives(id,c,stateIndex).correct?'✓':'×'}</small>`:''}</button>`
   }).join('')}</div></fieldset>`
 }).join('')
}
function axisIndex(c,index,axis,j){
 const desired=c.states[index].choices.slice()
 desired[axis]=c.axes[axis][j]
 return c.states.findIndex(s=>s.choices.every((v,i)=>v===desired[i]))
}
function playMarkup(id,index,compare=false){
 const c=cases[id],d=desc[id],st=c.states[index],copy=presentation(id,st.choices)
 const ids=Object.keys(cases),next=ids[(ids.indexOf(id)+1)%ids.length]
 const past=attempts.get(id).get(index)
 const mode=t('Experiment mode','מצב הניסוי')
 return `<section class="work">
 <div class="experiment-bar${id==='courts'?' court-bar':''}">
 <a id="choose" href="${href('play')}">${icon('gallery',18)}<span>${t('All experiments','כל הניסויים')}</span>${d.name}</a>
 <div role="group" class="modes" aria-label="${mode}">
 <button data-study="false" aria-pressed="${!compare&&!studyMode}">${t('Predict','חיזוי')}</button>
 <button data-study="true" aria-pressed="${!compare&&studyMode}">${t('Study','לימוד')}</button>
 ${id==='courts'?`<button data-study="readings" aria-pressed="${compare}">${t('Compare','השוואה')}</button>`:''}
 </div></div>
 <div class="experiment${compare?' court-experiment':''}">
 <figure class="model-figure">
  <a class="incipit" dir="rtl" lang="he" href="${href(lastRead)}">${esc(copy.phrase)}</a>
  <div id="drawing" dir="ltr">${guidedDrawing(id,st.choices)}</div>
  <figcaption ${id==='courts'?'dir="ltr"':''}>${copy.caption}</figcaption>
  ${idleCue(copy.hint)}
 </figure>
 <section class="prediction">${compare?courtPanel(st):prediction(id,c,index,past,copy)}</section>
 </div>
 <div class="axes ${c.axes.length>1?'paired':''}">${controls(id,c,index,compare)}</div>
 ${compare?courtSources():''}
 <div class="below"><div class="tabs">
 ${[['source',t('Source','מקור')],['study',t('English','אנגלית')],['lean','Lean 4']].map(([key,label])=>`<button data-side="${key}" aria-expanded="${side===key}">${label}</button>`).join('')}<a class="guided-lab" href="${href('lab/'+c.part+'/'+c.s+'/'+c.k+'/'+(ruleEngine.encode(ruleEngine.compile(c.page),st.facts)||'blank'))}">${t('Rule lab','מעבדת הכללים')}</a></div>
 <a class="another" href="${href(casePath(next))}">${t('Next experiment','הניסוי הבא')} · ${desc[next].name}</a></div>
 <section id="evidence" ${side?'':'hidden'}>${side?sourcePanel(id,c,st):''}</section>
 <div class="sr-only" role="status" id="status"></div></section>`
}
function playground(id,index,compare=false){
 const c=cases[id],d=desc[id]
 if(!attempts.has(id))attempts.set(id,new Map())
 const votes=attempts.get(id)
 positions.set(id,index)
 document.title=d.name+' · '+t('Shulchan Aruch Lab','מעבדת שולחן ערוך')
 app.innerHTML=playMarkup(id,index,compare)
 const update=(j,focus)=>{
  if(j<0||j>=c.states.length)return
  history.replaceState(null,'',href(guidedPath(id,j,compare)))
  render(false)
  if(focus)$(focus)?.focus({preventScroll:true})
  $('#status').textContent=$('figcaption').innerText+' · '+$('.prediction h1').textContent
 }
 const change=(axis,j,keyboard=false)=>{
  const idx=axisIndex(c,index,axis,j)
  if(idx===index||idx<0)return
  const message=guidedTransition(id,c,index,axis,j,true)
  update(idx,keyboard?`[data-axis="${axis}"][data-val="${j}"]`:null)
  confirmCue(message,`[data-axis="${axis}"][data-val="${j}"]`)
 }
 $('#reset').onclick=()=>{votes.clear();side='';update(d.initial,'#reset')}
 app.querySelectorAll('[data-axis]').forEach(b=>b.onclick=e=>change(+b.dataset.axis,+b.dataset.val,!e.detail))
 app.querySelectorAll('[data-study]').forEach(b=>b.onclick=()=>{
  compare=b.dataset.study==='readings'
  if(!compare)studyMode=b.dataset.study==='true'
  update(index,`[data-study="${b.dataset.study}"]`)
 })
 app.querySelectorAll('[data-vote]').forEach(b=>b.onclick=()=>{
  votes.set(index,+b.dataset.vote)
  update(index,'#advance')
 })
 if($('#advance'))$('#advance').onclick=()=>{
  if(votes.size===c.states.length){votes.clear();update(d.initial,'[data-vote]');return}
  const order=id==='courts'?[8,4,5,0,7,3,6,2,1]:c.states.map((_,i)=>(i+index+1)%c.states.length)
  update(order.find(i=>!votes.has(i)),'[data-vote]')
 }
 app.querySelectorAll('[data-side]').forEach(b=>b.onclick=()=>{
  side=side===b.dataset.side&&!b.closest('.result-links')?'':b.dataset.side
  update(index,`.tabs [data-side="${b.dataset.side}"]`)
  if(side)$('.below').scrollIntoView({block:'start'})
 })
 const drawing=$('#drawing')
 bindGuidedCues(id,c,index,change)
 if(id==='sukkah')enableRoof(drawing,index,change)
}
function enableRoof(drawing,index,change){
 // Keep pointer capture on the outer element while the roof is redrawn.
 let value=null
 function move(e){
  if(value===null)return
  const rect=drawing.querySelector('svg').getBoundingClientRect()
  const scale=Math.min(rect.width/800,rect.height/420)
  const n=Math.max(0,Math.min(10,value.start+Math.round((value.y-e.clientY)/(18*scale))))
  if(n===value.n)return
  value.n=n
  drawing.innerHTML=guidedDrawing('sukkah',[n+5])
  $('figcaption b').textContent=n+5
 }
 drawing.onpointerdown=e=>{
  if(!e.target.closest('[data-scale]')||value||e.button!==0)return
  value={start:index,n:index,y:e.clientY}
  drawing.setPointerCapture(e.pointerId)
 }
 drawing.onpointermove=move
 drawing.onpointerup=e=>{
  if(!value)return
  move(e)
  const n=value.n
  value=null
  change(0,n)
 }
 drawing.onpointercancel=()=>{value=null;drawing.innerHTML=guidedDrawing('sukkah',[index+5]);$('figcaption b').textContent=index+5}
}
