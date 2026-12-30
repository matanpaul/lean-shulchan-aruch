'use strict'
const premiseMap=(()=>{
 const path='dependencies/inputs'
 const volume=p=>['get','halitzah'].includes(p)?'eh':p
 const addressOf=ref=>{
  const [part,s,k]=ref.split('-')
  return {part,s:+s,k:+k}
 }
 const fmt=n=>n.toLocaleString('en')
 const caption=label=>{
  const gloss=lang==='en'&&ruleEngine.gloss(label)
  return (gloss?esc(gloss)+' · ':'')+'<bdi lang="he" dir="rtl">'+esc(label)+'</bdi>'
 }
 const fieldType=num=>num?t('Number','מספר'):t('Yes or no','כן או לא')
 function catalogue(data,ref){
  const names=new Map()
  const entries=data.map(([label,numeric,uses],id)=>{
   const refs=[...new Set(uses.map(([r])=>r))]
   for(const r of refs)if(!names.has(r)){
    const c=addressOf(r)
    names.set(r,normal([r,cite(c,true),cite(c)].join(' ')))
   }
   const volumes=new Set(refs.map(r=>volume(addressOf(r).part)))
   return {label,numeric,uses,refs,id,volumes,terms:normal([label,ruleEngine.gloss(label),...refs.map(r=>names.get(r))].join(' '))}
  })
  const hint=t('Search by input, gloss or seif','חיפוש לפי נתון, תרגום או סעיף')
  $('#dp-inputs').innerHTML=`
   <p class="mk-note">${t('Pick one Rule Lab input. Each reading starts with its own matching example. A shared label can have different meanings in different passages.','בחרו נתון ממעבדת הכללים. כל קריאה מתחילה בדוגמה משלה. אותה תווית עשויה לציין דברים שונים בסעיפים שונים.')}</p>
   <div class="pm-tools">
    <input id="pm-query" type="search" dir="auto" placeholder="${hint}" aria-label="${hint}">
    <select id="pm-kind" aria-label="${t('Filter inputs','סינון נתונים')}">
     <option value="">${t('All inputs','כל הנתונים')}</option>
     <option value="shared">${t('Multiple books','בכמה חלקים')}</option>
     <option value="numeric">${fieldType(true)}</option><option value="boolean">${fieldType(false)}</option>
    </select>
    <button id="pm-reset">${t('Clear','ניקוי')}</button>
   </div>
   <div id="pm-pager"></div><div id="pm-list"></div>`
  const query=$('#pm-query'),kind=$('#pm-kind'),size=24
  query.value=ref||''
  function display(page=0){
   const q=normal(query.value)
   const exact=/^[a-z]+-\d+-\d+$/.test(query.value)
   const hits=entries.filter(e=>(exact?e.refs.includes(query.value):e.terms.includes(q))&&
    (!kind.value||(kind.value==='shared'?e.volumes.size>1:e.numeric===(kind.value==='numeric'))))
   const offset=page*size,total=hits.length
   $('#pm-pager').innerHTML=`<output><bdi dir="ltr">${total?fmt(offset+1)+'–'+fmt(Math.min(total,offset+size)):'0'} / ${fmt(total)}</bdi> ${t('inputs','נתונים')}</output>
    <button data-pm-page="-1" ${page===0?'disabled':''}>${t('Previous','הקודם')}</button>
    <button data-pm-page="1" ${offset+size>=total?'disabled':''}>${t('Next','הבא')}</button>`
   $('#pm-list').innerHTML=hits.slice(offset,offset+size).map(e=>`
    <a class="pm-link" href="${href(path+'/'+e.id)}">
     <span class="micro">${fieldType(e.numeric)} · ${t('Readings','קריאות')} ${e.uses.length}</span>
     <strong>${caption(e.label)}</strong>
     <small>${[...e.volumes].map(book).join(' · ')}</small>
    </a>`).join('')||`<p>${t('No inputs found. Try a different label or citation.','לא נמצאו נתונים. נסו תווית או מראה מקום אחרים.')}</p>`
   for(const b of document.querySelectorAll('[data-pm-page]'))b.onclick=()=>{
    display(page+Number(b.dataset.pmPage))
    $('#pm-list a')?.focus()
   }
  }
  query.oninput=kind.onchange=()=>display()
  $('#pm-reset').onclick=()=>{query.value=kind.value='';display();query.focus()}
  display()
 }
 const status=s=>({
  supported:t('Matched','מתאים'),failed:t('Condition failed','התנאי לא התקיים'),unknown:t('Undetermined','חסר מידע')
 })[s]
 const value=v=>v==null?t('Unknown','לא ידוע'):v===true?t('Yes','כן'):v===false?t('No','לא'):String(v)
 function prepare([ref,index],cache,label){
  const {part,s,k}=addressOf(ref)
  if(!cache.has(ref))cache.set(ref,ruleEngine.compile(library[part][s-1][k-1]))
  const model=cache.get(ref)
  const facts=ruleEngine.example(model,index)
  const before=facts??{}
  const field=model.fields.find(f=>f.label===label)
  const state=inputs=>{
   const result=ruleEngine.evaluate(model,inputs).find(r=>r.index===index)
   return {status:result.status,value:inputs[label],flags:ruleEngine.exclusions(model.page,inputs),
    url:href('lab/'+part+'/'+s+'/'+k+'/'+(ruleEngine.encode(model,inputs)||'blank'))}
  }
  const initial=state(before)
  const replace=v=>state({...before,[label]:v})
  // A comparison can change only at a boundary or immediately next to one.
  function automatic(){
   const v=initial.value
   if(v==null)return initial
   if(!field.numeric)return replace(!v)
   const cuts=[...new Set(field.thresholds.flatMap(n=>[n-1,n,n+1]))]
    .filter(n=>n>=0&&n!==v&&Number.isSafeInteger(n)).sort((a,b)=>Math.abs(a-v)-Math.abs(b-v)||a-b)
   for(const n of cuts){
    const candidate=replace(n)
    if(candidate.status!==initial.status)return candidate
   }
   return initial
  }
  const auto=automatic()
  return {c:{part,s,k},index,row:model.page.rows[index],initial,
   after:mode=>!facts||initial.value==null?initial:mode==='auto'?auto:replace(mode==='clear'?null:mode),
   missing:!facts}
 }
 function card({c,index,row,initial,missing,final}){
  const link=(state,after)=>`<a class="pm-${after?'after':'before'}" href="${state.url}" data-status="${state.status}">
    <span>${after?t('After','אחרי'):t('Before','לפני')} · ${value(state.value)}</span>
    <strong>${status(state.status)}</strong>
    <span>${t('Rule Lab','מעבדת הכללים')} ${icon('arrow',14)}</span></a>`
  return `<article class="pm-row" data-changed="${initial.status!==final.status}">
   <div><a href="${href(readPath(c.part,c.s,c.k,index))}">${cite(c,true)} · ${t('Reading','קריאה')} ${index+1}</a>
    <small>${layer(row.layer)} · ${role(row.role)}</small>
    <div class="pm-when">${condition(row.when)}</div>
    <blockquote lang="he" dir="rtl">${esc(row.outcome)}</blockquote></div>
   <div class="pm-delta">${link(initial,false)}${icon('arrow',18)}${link(final,true)}</div>
   ${missing?`<p>${t('No compatible starting example. Inputs are left unknown.','אין דוגמה התחלתית מתאימה. הנתונים נשארו לא ידועים.')}</p>`:
     initial.value==null?`<p>${t('This example already matches through another condition. The input stays unknown.','הדוגמה מתאימה כבר בזכות תנאי אחר. הנתון נשאר לא ידוע.')}</p>`:''}
   ${final.flags.length?`<p class="pm-flag">${t('Incompatible facts flagged. Results show the raw evaluation.','זוהו נתונים שאינם מתיישבים. מוצגת הבדיקה לפי הקלט הגולמי.')}
    ${final.flags.map(note=>`<bdi lang="he" dir="rtl">${esc(note)}</bdi>`).join(' · ')}</p>`:''}
  </article>`
 }
 async function detail([label,numeric,uses],id,preset,turn){
  const parts=new Set(uses.map(([r])=>addressOf(r).part))
  await Promise.all([...parts].map(p=>loadBook(p)))
  if(token!==turn)return
  const cache=new Map()
  const examples=uses.map(use=>prepare(use,cache,label))
  const manual=numeric&&/^(0|[1-9]\d*)$/.test(preset)&&Number.isSafeInteger(+preset)
  const volumes=[...new Set([...parts].map(volume))]
  $('#dp-inputs').innerHTML=`
   <a class="pm-back" href="${href(path)}">${t('All inputs','כל הנתונים')}</a>
   <h2>${caption(label)}</h2>
   <p class="mk-note">${t('Each reading has its own starting example. Change just this input and keep all other facts fixed. Unknown inputs stay unknown. A failed condition means this reading no longer applies.','לכל קריאה דוגמת מוצא משלה. רק הנתון הזה משתנה ושאר הנתונים נשמרים. נתון חסר נשאר לא ידוע. אם תנאי נכשל הקריאה אינה חלה עוד.')}</p>
   <div class="pm-tools">
    <select id="pm-mode" aria-label="${t('Change this input','שינוי הנתון')}">
     <option value="auto">${numeric?t('Nearest change per reading','השינוי הקרוב בכל קריאה'):t('Flip yes and no','היפוך כן ולא')}</option>
     <option value="clear">${t('Remove this fact','הסרת הנתון')}</option>
     ${numeric?`<option value="set">${t('Set one number','קביעת מספר אחיד')}</option>`:''}
    </select>
    <input id="pm-number" type="number" dir="ltr" step="1" min="0" max="${Number.MAX_SAFE_INTEGER}" required aria-label="${t('New value','ערך חדש')}" value="${manual?+preset:0}" hidden>
    <select id="pm-volume" aria-label="${t('Book','חלק')}"><option value="">${t('All books','כל החלקים')}</option>
     ${volumes.map(p=>`<option value="${p}">${book(p)}</option>`).join('')}</select>
    <label><input type="checkbox" id="pm-changed"> ${t('Changed only','שינויים בלבד')}</label>
   </div>
   <div id="pm-summary" role="status"></div>
   <div id="pm-results"></div>`
  const mode=$('#pm-mode'),number=$('#pm-number'),changed=$('#pm-changed'),filter=$('#pm-volume')
  mode.value=manual?'set':preset==='clear'?'clear':'auto'
  function update(){
   number.hidden=mode.value!=='set'
   if(!number.hidden&&!number.validity.valid){
    $('#pm-summary').textContent=t('Enter a nonnegative whole number.','הזינו מספר שלם שאינו שלילי.')
    $('#pm-results').innerHTML=''
    return
   }
   const action=mode.value==='set'?number.valueAsNumber:mode.value
   const rows=examples.filter(e=>!filter.value||volume(e.c.part)===filter.value).map(e=>({...e,final:e.after(action)}))
   const different=rows.filter(e=>e.initial.status!==e.final.status)
   const flags=rows.filter(e=>e.final.flags.length).length
   $('#pm-summary').innerHTML=`<b>${different.length}</b> ${t('changed','השתנו')} · <b>${rows.length-different.length}</b> ${t('unchanged','ללא שינוי')} · <b>${flags}</b> ${t('flagged','עם אזהרה')}`
   $('#pm-results').innerHTML=(changed.checked?different:rows).map(card).join('')||
    `<p>${t('No readings changed in this selection.','אין שינוי בקריאות בבחירה הזו.')}</p>`
   const target=path+'/'+id+(action==='auto'?'':'/'+action)
   if(route!==target){route=target;history.replaceState(null,'',href(target));chrome()}
  }
  mode.onchange=changed.onchange=filter.onchange=number.oninput=update
  update()
 }
 async function open(parts,turn){
  const data=await loadBook('premises')
  if(token!==turn)return
  const key=parts[2]
  if(/^\d+$/.test(key)&&data[+key])return detail(data[+key],+key,parts[3],turn)
  catalogue(data,key)
 }
 return {open,prepare}
})()
