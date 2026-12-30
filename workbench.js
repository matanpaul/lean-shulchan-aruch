'use strict'
// Glosses here describe the model, independently of the credited translation of the seif.
const ruleLab=(()=>{
 const extra={
  'oc.55.16':{3:'The large courtyard is considered separate.',4:'The small courtyard is considered a corner of the larger one.'},
  'oc.301.8':{0:'Do not go out with either kind of needle.'},
  'oc.671.2':{8:'No additional lights for a large household.',11:'Each person places their lights separately.'},
  'oc.55.22':{0:'No compulsory hiring for the minyan.',4:'Hiring a cantor can be required.',5:'Fines may be used to secure a regular minyan.'},
  'oc.589.8':{1:'Obligation unfulfilled',2:'Obligation unfulfilled'},
  'yd.98.2':{2:'The ingredients count as the same kind.',3:'Taste does not determine the kind.',5:'Prohibited even with a known permitted majority.',6:'Disregard the other kind and assess cancellation within the same kind.'},
  'oc.364.2':['These doors do not suffice for the public domain.','The doors suffice.','They suffice even if left unlocked.','Clear the soil so that the doors can be locked.','The whole area counts as one courtyard.','Its alleys need no separate adjustment.'],
  'yd.249.1':{0:'Give according to the needs of the poor.',1:'Giving up to one fifth is especially commendable.',2:'A tenth is the average measure.',3:'This amount is described as stingy.',4:'Calculate from capital.',5:'Calculate from annual profits.',6:'Do not spend more than one fifth.',9:'One may give as much as one wishes.',11:'Give the tithe to the poor, reserving it for this purpose.'},
  'yd.89.1':{0:'Refrain from eating cheese.',1:'Remove it even after six hours.',2:'A wait is required.',3:'Rinse before eating cheese.',5:'Cheese is permitted immediately.',6:'The custom allows cheese after one hour.',7:'Grace after meals is required.',10:'An hour alone does not suffice.',11:'The wait can be before or after grace.',12:'Remove the remaining meat.',13:'Do not say grace for this purpose.',16:'Some are careful to wait six hours.',17:'Waiting six hours is preferred.'}
 }
 const number=n=>n.toLocaleString('en')
 const path=(p,s,k)=>'lab/'+p+'/'+s+'/'+k
 const fixed=n=>String(n+1).padStart(2,'0')
 const label=name=>ruleEngine.gloss(name)
 const heading=()=>t('Rule lab','מעבדת הכללים')
 const link=(url,str,ic='arrow')=>`<a class="wb-link" href="${href(url)}">${icon(ic,17)}${str}</a>`
 const catalog=()=>Object.entries(library.meta.rules).flatMap(([part,rows])=>rows.map(([s,k,n,total])=>({part,s,k,n,total})))
 const starterList=()=>[
  ['oc',364,2,0,t('Gates at night','שערים בלילה'),t('Must the gates be locked?','האם יש לנעול את השערים?')],
  ['yd',249,1,4,t('Giving a fifth','נתינת חומש'),t('Capital or annual profits?','מהקרן או מהרווח השנתי?')],
  ['eh',1,2,1,t('A Torah scroll','ספר תורה'),t('Which purposes allow a sale?','לאיזו מטרה מוכרים?')],
  ['cm',6,1,1,t('A small claim','תביעה קטנה'),t('When does the value matter?','מתי השווי קובע?')],
  ['get',1,5,0,t('Identifying the couple','הכרת בני הזוג'),t('What changes in danger?','מה הדין בשעת הסכנה?')],
  ['yd',89,1,6,t('After eating meat','אחרי אכילת בשר'),t('What changes after an hour?','מה משתנה אחרי שעה?')]
 ]
 function insignia(i){
  const motifs=[
   '<path d="M19 69V41Q19 24 40 14Q61 24 61 41V69H19ZM23 69V42Q23 27 40 19Q57 27 57 42V69M16 69H64M40 19V69M23 46H57M23 62H57"/>'+repeat(6,j=>`<path d="M${27+j*5.2} 46V62"/>`)+ring(40,37,5,brass),
   '<path d="M40 15V63M27 66H53L40 60ZM12 28H68M24 28L12 51H36ZM56 28L44 51H68ZM12 51Q24 65 36 51M44 51Q56 65 68 51"/>'+rosette(40,28,6),
   traced('M20 18V62M60 18V62M20 25H60V55H20Z',brass,3)+repeat(5,j=>traced(`M28 ${31+j*4}h24`)),
   ring(40,40,23,brass)+ring(40,40,20,brass)+lettering(40,49,'פ',29),
   traced('M18 22H52V62H18ZM33 55L63 17Q64 40 33 55Z',brass,2,paper)+repeat(4,j=>traced(`M24 ${28+j*5}h14`)),
   ring(40,41,26,brass)+ring(40,41,22,brass)+repeat(12,j=>turn(30*j,'<path d="M40 19V23"/>',40,41))+traced('M40 26V41L51 48',pale,2)+ring(40,41,2,brass,pale)
  ]
  return `<svg aria-hidden="true" viewBox="0 0 80 80" stroke="${brass}" stroke-width="1.15" fill="none" stroke-linejoin="round">${ring(40,40,37,patina)}${repeat(48,j=>turn(7.5*j,'<path d="M40 3V6"/>',40,40))}${motifs[i]}</svg>`
 }
 const filters={query:'',volume:'',en:false,offset:0}
 function indexMarkup(total){
  const help=t('Search by citation or phrase','חיפוש לפי מראה מקום או ביטוי')
  return `<section class="wb">
   <h1>${heading()}</h1>
   <p class="wb-intro">${t('Choose from '+number(total)+' passages. Change the facts and trace which readings follow.','בחרו מתוך '+number(total)+' סעיפים, שנו את נתוני המקרה ובדקו אילו קריאות מתקבלות.')}</p>
   <div class="wb-starters">${starterList().map(([part,s,k,row,title,sub],i)=>`<a href="${href(path(part,s,k)+'/row'+row)}">
    ${insignia(i)}<div><small>${cite({part,s,k},true)}</small><h2>${title}</h2><p>${sub}</p></div></a>`).join('')}</div>
   <div class="wb-search">
    <div class="search-box">${icon('search')}<input id="wb-query" dir="auto" aria-label="${help}" type="search" value="${esc(filters.query)}" placeholder="${t('Search Hebrew, English or OC 55:16','חיפוש בעברית, באנגלית או לפי או״ח נ״ה ט״ז')}"></div>
    <select id="wb-volume" aria-label="${t('Volume','חלק')}">${['',...Object.keys(library.meta.rules)].map(p=>`<option value="${p}" ${filters.volume===p?'selected':''}>${p?book(p):t('All volumes','כל החלקים')}</option>`).join('')}</select>
    <label><input type="checkbox" id="wb-en" ${filters.en?'checked':''}>${t('Has English text','עם תרגום לאנגלית')}</label>
   </div>
   <div id="wb-list" aria-busy="true">${t('Opening the index…','טוען את המפתח…')}</div>
  </section>`
 }
 function snippets(rows){
  return rows.map(x=>{
   const page=passages.get(address(x.part,x.s,x.k)),q=normal(filters.query)
   const en=page.en&&(lang==='en'?!(q&&page.plain.includes(q)&&!page.enPlain.includes(q)):q&&page.enPlain.includes(q)&&!page.plain.includes(q))
   const text=en?page.en:page.text
   const start=Math.max(0,(en?page.enPlain:page.plain).indexOf(q)-24)
   return `<a class="wb-entry" href="${href(path(x.part,x.s,x.k))}">
     <strong>${cite(x)}</strong>
     <span dir="${en?'ltr':'rtl'}" lang="${en?'en':'he'}">${start?'…':''}${esc(text.slice(start,start+102))}${text.length>start+102?'…':''}</span>
     <small>${t(x.total===1?'1 rule':x.total+' rules',x.total===1?'כלל אחד':x.total+' כללים')}</small>${icon('arrow',17)}</a>`
  }).join('')
 }
 async function landing(turn){
  const rows=catalog(),pageSize=12
  document.title=heading()+' · '+t('Shulchan Aruch Lab','מעבדת שולחן ערוך')
  app.innerHTML=indexMarkup(rows.length)
  const lookup=new Map(rows.map(x=>[address(x.part,x.s,x.k),x]))
  const box=$('#wb-query'),out=$('#wb-list')
  let serial=0
  async function refresh(reset){
   const seq=++serial
   if(reset)filters.offset=0
   filters.query=box.value.trim()
   filters.volume=$('#wb-volume').value
   filters.en=$('#wb-en').checked
   out.setAttribute('aria-busy','true')
   await searchIndex()
   if(turn!==token||seq!==serial)return
   let found=rows
   if(filters.query){
    const matches=await searchAll(filters.query,filters.volume||'oc')
    if(turn!==token||seq!==serial)return
    found=matches.map(x=>lookup.get(address(x.part,x.s,x.k))).filter(Boolean)
   }
   found=found.filter(x=>(!filters.volume||filters.volume===x.part)&&(!filters.en||passages.get(address(x.part,x.s,x.k)).en))
   if(filters.offset>=found.length)filters.offset=0
   const off=filters.offset
   const back=t('Previous','הקודם'),next=t('Next','הבא')
   out.innerHTML=`<div class="wb-line">
    <span role="status">${found.length?`<bdi>${number(off+1)}–${number(Math.min(off+pageSize,found.length))} / ${number(found.length)}</bdi>`:t('No conditional readings found. Try another citation or change the filters.','לא נמצאו קריאות מותנות. נסו מראה מקום אחר או שנו את הסינון.')}</span>
    <div>${off?`<button data-jump="-1">${back}</button>`:''}${off+pageSize<found.length?`<button data-jump="1">${next}</button>`:''}</div>
   </div>${snippets(found.slice(off,off+pageSize))}
   <p class="byline">${t('Excerpts via Sefaria. Open a passage for edition and license details.','קטעים מתוך ספריא. פרטי המהדורה והרישיון מופיעים בכל סעיף.')}</p>`
   out.setAttribute('aria-busy','false')
   for(const button of out.querySelectorAll('button'))button.onclick=()=>{
    filters.offset+=Number(button.dataset.jump)*pageSize
    refresh(false).then(()=>out.querySelector('a')?.focus())
   }
  }
  box.oninput=$('#wb-volume').onchange=$('#wb-en').onchange=()=>refresh(true)
  box.onkeydown=async e=>{if(e.key==='Enter'){await refresh(true);out.querySelector('a')?.click()}}
  await refresh(false)
 }
 const options=()=>[t('Yes','כן'),t('No','לא'),t('Unknown','לא ידוע')]
 const choices=[true,false,null]
 const terms=()=>({supported:t('Matched','מתאים'),failed:t('Not met','לא מתקיים'),unknown:t('Undetermined','חסר מידע')})
 function fieldMarkup(field,i){
  const {numeric,thresholds,label:name}=field
  const short=t(label(name),null),caption=`<bdi lang="he" dir="rtl">${esc(name)}</bdi>`
  const html=numeric?
   `<div class="wb-number"><input type="number" min="0" max="${Number.MAX_SAFE_INTEGER}" step="1" dir="ltr" inputmode="numeric" aria-labelledby="wb-label-${i}" placeholder="${options()[2]}">
    <button data-empty>${t('Clear','ניקוי')}</button>
    <div>${t('Thresholds','ערכי סף')} ${thresholds.map(n=>`<button data-num="${n}">${n}</button>`).join(' ')}</div></div>`:
   `<div class="wb-pick">${options().map((str,j)=>`<button data-choice="${j}">${str}</button>`).join('')}</div>`
  return `<div class="wb-field" data-field="${i}" role="group" aria-labelledby="wb-label-${i}">
   <div id="wb-label-${i}"><span class="wb-id">${fixed(i)}</span>${short?esc(short)+'<small>'+caption+'</small>':caption}</div>
   ${html}</div>`
 }
 function outcome(c,r){
  const key=address(c.part,c.s,c.k)
  const paired=comparisons.find(x=>x.part===c.part&&x.s===c.s&&x.k===c.k&&x.pair.includes(r.index+1))
  const text=extra[key]?.[r.index]||paired?.rows.find(row=>row.n===r.index+1).outcome.en||(c.experiment?english[r.row.outcome]:null)
  const tags=[r.row.issue,r.row.result].filter(Boolean).join(' · ')
  return t(text?esc(text):tags?t('Model tags','תגיות המודל')+' · '+esc(tags):'','')
 }
 function resultMarkup(c,r){
  const gloss=outcome(c,r)
  return `<article class="wb-reading" tabindex="-1" data-rule="${r.index}">
   <div class="wb-line"><small>${layer(r.row.layer)} · ${role(r.row.role)}</small><strong></strong></div>
   <p lang="he" dir="rtl">${esc(r.row.outcome)}</p>
   ${gloss?`<div class="wb-gloss">${gloss}</div>`:''}
   <div class="wb-line"><details>
    <summary>${t('Conditions','תנאים')}</summary>
    <ol>${r.groups.map(g=>`<li><span></span>${g.negative?t('Exclude','שלילה')+' · ':''}${g.tests.map(a=>`<bdi>${esc(t(label(a.label)||a.label,a.label))}</bdi>${a.op?` <bdi dir="ltr">${esc(a.op)} ${a.bound}</bdi>`:''}`).join(' '+t('or','או')+' ')}</li>`).join('')}</ol>
    ${link(readPath(c.part,c.s,c.k,r.index),t('Inspect in Explorer','עיון במקור'),'book')}
   </details>
   <button data-example="${r.index}" title="${t('Replace all facts with an example matching this reading','החלפת כל הנתונים בדוגמה המתאימה לקריאה זו')}">${t('Load example','טעינת דוגמה')}</button></div>
   </article>`
 }
 function caseMarkup(c,model){
  return `<section class="wb wb-editor">
   <div class="wb-line">${link('lab',heading(),'list')}${link(readPath(c.part,c.s,c.k),t('Open in Explorer','פתיחה בעיון'),'book')}</div>
   <h1>${cite(c)}</h1>
   ${link('dependencies/inputs/'+[c.part,c.s,c.k].join('-'),t('Trace input dependencies','מעקב אחר תלויות הנתונים'))}
   ${reviewLinks(c.part,c.page)}
   ${traceCommunity.lab(c)}
   <p class="wb-intro">${t('Change a fact or load an example to replace all facts. Matching readings appear in gold.','שנו נתון או טענו דוגמה להחלפת כל הנתונים. קריאות מתאימות מסומנות בזהב.')}</p>
   <details class="wb-source"><summary>${t('Read the passage','קריאת הסעיף')}${c.page.translation?' · עברית / English':''}</summary>
   <div class="parallel" data-mode="both">
    <section class="column en" dir="ltr">${englishColumn(c.part,c.s,c.k,c.page)}</section>
    <section class="column he" dir="rtl" lang="he"><h2>${books[c.part].he}</h2><div id="wb-he" class="passage"></div>
     <div class="byline">למברג · ${books[c.part].year} · ${external(sefaria(c.part,c.s,c.k,'he'),'ספריא')} · נחלת הכלל</div></section>
   </div></details>
   <div id="wb-caution" class="text-warning" hidden></div>
   <div class="wb-summary"><div class="wb-line"><span class="micro">${t('Facts','נתונים')}</span><button id="wb-clear">${icon('reset',16)}${t('Clear all','ניקוי הכול')}</button></div>
    <div class="wb-line"><span class="micro">${t('Readings','קריאות')}</span><button id="wb-count" aria-live="polite" title="${t('Jump to matching readings','מעבר לקריאות המתאימות')}"></button></div>
   </div>
   <div class="wb-diagram">
    <div id="wb-fields">${model.fields.map(fieldMarkup).join('')}</div>
    <svg id="wb-lines" aria-hidden="true"></svg>
    <div id="wb-results">${model.rules.map(r=>resultMarkup(c,r)).join('')}</div>
   </div>
   <details class="wb-code"><summary>${t('Inspect Lean query','בדיקת השאילתה ב־Lean')}</summary><pre dir="ltr"></pre></details>
   <p class="wb-info">${t('The browser evaluates the conditions exported from Lean. Only conditional readings are tested. Unknown facts stay open. English glosses and model tags are study aids. Untranslated labels remain in Hebrew.','הדפדפן בודק את התנאים שיוצאו מ־Lean. נבדקות רק קריאות מותנות. נתון חסר נשאר לא ידוע. התמציות ותגיות המודל באנגלית נועדו לסיוע בלימוד.')}</p>
   ${c.part!=='oc'?`<p class="wb-info">${t('Provisional readings, edited with AI assistance.','קריאות ראשוניות שנערכו בסיוע בינה מלאכותית.')}</p>`:''}
  </section>`
 }
 // Paths connect each fact control to the readings which use it.
 function connect(model,fields,results){
  const svg=$('#wb-lines')
  if(!svg||!fields[0].isConnected)return
  const rect=svg.getBoundingClientRect()
  if(!rect.width)return
  const center=el=>{const b=el.getBoundingClientRect();return Math.round(b.top+b.height/2-rect.top)}
  const from=fields.map(center),to=results.map(center)
  const w=rect.width,start=lang==='he'?w:0,end=w-start
  const wires=[]
  model.rules.forEach(({groups},j)=>{
   const used=new Set(groups.flatMap(g=>g.tests.map(test=>test.label)))
   model.fields.forEach(({label},i)=>{
    if(!used.has(label))return
    const a=from[i],b=to[j],status=results[j].dataset.status
    const d=`M${start} ${a} C${end*.6+start*.4} ${a} ${end*.4+start*.6} ${b} ${end} ${b}`
    wires.push(`<path d="${d}" data-status="${status}" data-i="${i}" data-j="${j}"/>`)
   })
  })
  svg.innerHTML=wires.join('')+from.map(y=>ring(start,y,4,brass,paper)).join('')+to.map((y,i)=>ring(end,y,4,brass,results[i].dataset.status==='supported'?pale:paper)).join('')
 }
 function mount(c,model,code){
  const {part:p,s,k,page}=c
  const row=/^row\d+$/.test(code)?+code.slice(3):model.rules[0].index
  const pair=code?.match(/^pair-(\d+)-(\d+)-([01]+)$/)
  const comparison=pair&&comparisons.find(x=>x.part===p&&x.id===[s,k,pair[1],pair[2]].join('-'))
  let facts=!code||/^row\d+$/.test(code)?ruleEngine.example(model,row)||{}:ruleEngine.decode(model,code)
  if(comparison){
   const inputs=compareFacts(comparison,pair[3])
   facts=ruleEngine.decode(model,ruleEngine.encode(model,inputs))
  }
  document.title=cite(c)+' · '+heading()
  app.innerHTML=caseMarkup(c,model)
  traceCommunity.wireLab()
  if(comparison)$('.wb-intro').insertAdjacentHTML('afterend',`<p class="wb-info">${t('Shared facts from the comparison are filled in. This page tests the original conditions only.','הנתונים המשותפים הועברו מההשוואה. כאן נבדקים רק התנאים המקוריים.')}</p>`)
  const fields=Array.from(app.querySelectorAll('[data-field]'))
  const results=Array.from(app.querySelectorAll('[data-rule]'))
  const lines=$('#wb-lines')
  const draw=()=>connect(model,fields,results)
  const update=(initial=false)=>{
   const values=ruleEngine.evaluate(model,facts)
   const matched=values.filter(v=>v.status==='supported')
   const notes=ruleEngine.exclusions(page,facts)
   $('#wb-caution').hidden=!notes.length
   $('#wb-caution').innerHTML=notes.length?t('The profile flags incompatible facts. Matches below still reflect the raw inputs.','פרופיל הבדיקה מזהה נתונים שאינם מתיישבים. ההתאמות משקפות את הנתונים שהוזנו.')+notes.map(x=>`<p lang="he" dir="rtl">${esc(x)}</p>`).join(''):''
   const count=$('#wb-count')
   count.innerHTML=t('Matched ','התאמות ')+'<bdi dir="ltr">'+matched.length+' / '+values.length+'</bdi>'+(matched.length?' ↓':'')
   count.disabled=!matched.length
   let cursor=0
   count.onclick=()=>{
    const hit=matched[cursor++%matched.length]
    const el=results.find(el=>+el.dataset.rule===hit.index)
    el?.focus({preventScroll:true})
    el?.scrollIntoView({block:'center'})
   }
   $('#wb-he').innerHTML=sourceText(page,matched.map(v=>v.index))
   $('.wb-code pre').textContent=ruleEngine.lean(p,s,k,facts)
   fields.forEach((field,i)=>{
    const value=facts[model.fields[i].label]??null
    const input=field.querySelector('input')
    if(input&&input!==document.activeElement)input.value=value??''
    field.dataset.known=value!==null
    for(const b of field.querySelectorAll('[data-choice]'))b.setAttribute('aria-pressed',choices[b.dataset.choice]===value)
    for(const b of field.querySelectorAll('[data-num]'))b.setAttribute('aria-pressed',+b.dataset.num===value)
   })
   const names=terms()
   results.forEach((el,j)=>{
    const r=values[j]
    el.dataset.status=r.status
    el.querySelector('strong').textContent=names[r.status]
    el.querySelectorAll('li').forEach((li,i)=>{
     const status=r.values[i]===true?'supported':r.values[i]===false?'failed':'unknown'
     li.dataset.status=status
     li.title=names[status]
     li.querySelector('span').textContent=names[status]+' · '
    })
   })
   draw()
   if(!initial){
    route=path(p,s,k)+'/'+(ruleEngine.encode(model,facts)||'blank')
    history.replaceState(null,'',href(route))
   }
   lastRead=readPath(p,s,k,matched[0]?.index)
   chrome()
  }
  function highlight(el,axis,i){
   function enter(){
    for(const wire of lines.querySelectorAll('path'))wire.classList.toggle('wb-focus',wire.dataset[axis]===String(i))
   }
   function leave(){for(const wire of lines.querySelectorAll('path'))wire.classList.remove('wb-focus')}
   el.addEventListener('focusin',enter)
   el.addEventListener('focusout',leave)
   el.onpointerenter=enter
   el.onpointerleave=leave
  }
  fields.forEach((field,i)=>{
   highlight(field,'i',i)
   const {label}=model.fields[i]
   const change=value=>{
    if(value==null)delete facts[label]
    else facts[label]=value
    update()
   }
   field.onclick=e=>{
    const b=e.target.closest('button')
    if(b)change(b.hasAttribute('data-choice')?choices[b.dataset.choice]:b.hasAttribute('data-num')?Number(b.dataset.num):null)
   }
   const input=field.querySelector('input')
   if(input){
    input.oninput=()=>{
     input.setAttribute('aria-invalid',!input.validity.valid)
     change(input.validity.valid&&input.value!==''?input.valueAsNumber:null)
    }
    input.onblur=()=>{if(!input.validity.valid){input.value='';input.setAttribute('aria-invalid','false')}}
   }
  })
  results.forEach((el,j)=>{
   highlight(el,'j',j)
   el.querySelector('[data-example]').onclick=()=>{
    facts=ruleEngine.example(model,model.rules[j].index)||{}
    update()
   }
  })
  $('#wb-clear').onclick=()=>{facts={};update()}
  update(true)
  const observer=new ResizeObserver(draw)
  for(const el of [...fields,...results,lines])observer.observe(el)
  const cleaner=new MutationObserver(()=>{if(!lines.isConnected){observer.disconnect();cleaner.disconnect()}})
  cleaner.observe(app,{childList:true})
 }
 return {catalog,landing,mount,caseMarkup,indexMarkup}
})()
async function workbench(parts,turn){
 const p=parts[1],s=+parts[2],k=+parts[3]
 if(!p)return ruleLab.landing(turn)
 if(!Object.hasOwn(library.meta.rules,p)||!library.meta.rules[p].some(([i,j])=>s===i&&k===j)){
  app.innerHTML=`<div class="wb"><p>${t('No conditional readings at this address.','אין קריאות מותנות במראה מקום זה.')}</p><a class="wb-link" href="${href('lab')}">${t('Choose another passage','בחירת סעיף אחר')}</a></div>`
  return
 }
 app.innerHTML=`<div class="wb">${t('Opening the passage…','טוען את הסעיף…')}</div>`
 const data=await loadBook(p)
 if(turn!==token)return
 const page=data[s-1][k-1]
 const experiment=Object.keys(cases).find(id=>cases[id].part===p&&cases[id].s===s&&cases[id].k===k)
 ruleLab.mount({part:p,s,k,page,experiment},ruleEngine.compile(page),parts[4])
}
