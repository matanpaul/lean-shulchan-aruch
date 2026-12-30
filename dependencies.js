'use strict'
const dependencyGraph=(()=>{
 const tr=value=>esc(t(...value))
 const title=()=>t('Dependency graph','מפת התלויות')
 const root='dependencies'
 const addr=ref=>{
  const [part,s,k]=ref.split('-')
  return {part,s:+s,k:+k}
 }
 const label=ref=>esc(cite(addr(ref),true))
 function source(q){
  const {part,s,k}=addr(q.ref)
  return `<blockquote dir="rtl" lang="he">${esc(q.quote)}</blockquote>
    <a href="${href(readPath(part,s,k))}">${icon('book',16)} ${esc(cite({part,s,k}))}</a>`
 }
 const badge=v=>`<b class="mk-badge" data-answer="${v}">${v==='y'?t('Yes','כן'):t('No','לא')}</b>`
 const kind=p=>p.kind==='reported'?t('Source-based alternative','חלופה מן המקורות'):t('Hypothetical rule','כלל היפותטי')
 const first=e=>e.changes.findIndex(c=>c.length)
 const options=(principles,chosen)=>['reported','hypothesis'].map(type=>{
  const entries=principles.filter(x=>x.kind===type)
  return `<optgroup label="${kind(entries[0])} · ${entries.length}">${entries.map(x=>
   `<option value="${x.id}" ${x===chosen?'selected':''}>${tr(x.title)}</option>`).join('')}</optgroup>`
 }).join('')
 const agreement=r=>r.includes('y')&&r.includes('n')?t('Answers differ','התשובות שונות'):t('Answers agree','התשובות תואמות')
 const url=(p,e,i,active)=>[root,p.id,e.id,i,+active].join('/')
 const captions=[['Fast','תענית'],['Vow','נדר'],['Betrothal','קידושין'],['Land sale','מכר קרקע']]
 function branches(changed,inward){
  const count=changed.length
  return `<svg class="dp-wires${inward?' inward':''}" aria-hidden="true" viewBox="0 0 1000 42" preserveAspectRatio="none">${changed.map((change,j)=>{
   const x=(j+.5)*1000/count
   return `<path class="${change?'on':''}" d="M500 0 C500 25 ${x} 14 ${x} 42"/>`
  }).join('')}</svg>`
 }
 function render(data,tests,parts){
  const principles=Object.values(data.principles)
  let p=principles.find(x=>x.id===parts[1])||principles[0]
  let e=p.effects.find(x=>x.id===parts[2])||p.effects[0]
  let i=Number(parts[3]),active=parts[4]!=='0'
  if(!Number.isInteger(i)||i<0||i>=e.rows.length)i=first(e)
  const out=$('#dp-principles')
  function refresh(focus){
   const d=tests[e.id],original=d.rows[i],now=active?e.rows[i]:original
   const changed=d.sides.map((_,j)=>original[j]!==now[j])
   const total=p.effects.flatMap(x=>x.changes).filter(c=>c.length).length
   const settings=p.effects.reduce((n,x)=>n+x.rows.length,0)
   const current=changed.filter(Boolean).length
   const calendar=d.id===data.calendar.id
   const question=p.id==='private-intent'&&e.id==='proof-of-intent'?
    t('Can the unspoken purpose defeat the apparent result?','האם הכוונה שלא נאמרה יכולה לבטל את התוצאה הנראית לעין?'):tr(d.question)
   const selected=j=>j===i?'aria-pressed="true"':'aria-pressed="false"'
   const changeText=(before,after)=>before===after?before:`${before} <span class="dp-arrow" aria-hidden="true">↓</span> ${after}`
   const target=j=>changed[j]?'on':e.columns.includes(j)?'same':'control'
   route=url(p,e,i,active)
   history.replaceState(null,'',href(route))
   chrome()
   document.title=t(...p.title)+' · '+title()
   out.innerHTML=`
    <div class="dp-edit">
     <label><span class="micro">${t('Principle','עיקרון')}</span>
      <select id="dp-principle">${options(principles,p)}</select>
     </label>
     <div class="dp-choice">
      <button id="dp-base" aria-pressed="${!active}"><strong>${t('Original model','מודל מקורי')}</strong>${tr(p.base)}</button>
      <button id="dp-alt" aria-pressed="${active}"><strong>${kind(p)}</strong>${tr(p.alternative)}</button>
     </div>
    </div>
    <div class="dp-panel">
     <div class="dp-views">${p.effects.map(x=>`<button data-study="${x.id}" title="${t('Affected settings / total settings','מצבים שהשתנו / כלל המצבים')}" aria-pressed="${e===x}">${tr(tests[x.id].title)} <bdi dir="ltr">${x.changes.filter(a=>a.length).length}/${x.rows.length}</bdi></button>`).join('')}</div>
     <div class="dp-flow" aria-live="polite">
      <div class="dp-origin"><div class="micro">${active?kind(p):t('Original model','מודל מקורי')} · ${t('Starting passage','מקור לדיון')} ${label(p.ref)}</div>
       <h2>${question}</h2>
      </div>
      ${branches(changed,false)}
      <div class="dp-nodes" style="--columns:${changed.length}">${d.sides.map((s,j)=>{
       const caption=s.caption||(d.group==='four'?captions[j]:[names[addr(s.ref).part],books[addr(s.ref).part].he])
       return `<button data-col="${j}" class="dp-node ${target(j)}" aria-controls="dp-witness">
        <strong>${tr(caption)}</strong><bdi>${label(s.ref)}</bdi>
        <span class="dp-answers">${changed[j]?`<span class="dp-old">${badge(original[j])}</span>${icon('arrow',17)}`:''}${badge(now[j])}</span>
        <small>${changed[j]?t('Changed','השתנה'):!active?t('Original','מקורי'):t('Unchanged','ללא שינוי')}</small></button>`
      }).join('')}</div>
      ${branches(changed,true)}
      <div class="dp-final"><b><bdi dir="ltr">${current} / ${changed.length}</bdi> ${t('changed','השתנו')}</b>
       ${changeText(agreement(original),agreement(now))}</div>
     </div>
     <div class="dp-settings">
      <div>${d.facts.length?`<div class="micro">${t('Facts in this setting','העובדות במצב זה')}</div>
      ${d.facts.map((f,j)=>`<label><input type="checkbox" data-dp-bit="${j}" ${i&(1<<j)?'checked':''}>${tr(f)}</label>`).join('')}`:''}
      <p>${tr(d.limit)}</p></div>
      <div class="dp-masks">
       <div class="micro">${t('Settings affected by this rule','מצבים שהכלל משנה')} · <bdi dir="ltr">${total} / ${settings}</bdi></div>
       <small>${t('Each row compares the alternative with the original at the same facts.','כל שורה משווה את החלופה למקור באותן עובדות.')}</small>
       ${e.changes.map((indices,m)=>`<button data-setting="${m}" ${selected(m)}>
        <span>${d.facts.length?d.facts.map((_,b)=>m&(1<<b)?t('Yes','כן'):t('No','לא')).join(' · '):t('Daytime','ביום')}</span>
        <bdi>${indices.length?indices.map(j=>label(d.sides[j].ref)).join(' · '):t('No change','ללא שינוי')}</bdi>
       </button>`).join('')}
      </div>
     </div>
    </div>
    <div class="dp-details">
     <article><div class="micro">${kind(p)}</div><h2>${tr(p.title)}</h2><p>${tr(p.why)}</p>${source(p)}</article>
     <article id="dp-witness" tabindex="-1"></article>
    </div>
    <div class="mk-proof"><a href="${href(calendar?'dependencies/references/yd-401-6':'cross/'+e.id+'/'+i)}">${calendar?t('Trace the three citations','מעקב אחר שלוש ההפניות'):t('Open original experiment','לניסוי המקורי')} ${icon('arrow',15)}</a>
     <a href="Dependencies.lean" download>${t('Download Lean proofs','הורדת הוכחות Lean')} ↓</a>
     <p>${t('Lean checks the effects of the declared rules in these models. A change here leaves the edition and original experiments intact.','Lean בודק את השלכות הכללים שהוגדרו במודלים. השינוי כאן אינו משנה את המהדורה או את הניסויים המקוריים.')}</p></div>`
   function explain(j,scroll){
    const s=d.sides[j]
    const box=$('#dp-witness')
    box.innerHTML=`<div class="micro">${s.voice?tr(s.voice):tr(s.caption)}</div>
     <h2>${label(s.ref)} · ${t('Original reading','קריאה מקורית')}</h2>
     <p class="dp-role">${!e.columns.includes(j)?t('The rule change does not apply to this case. Its answer stays the same under both rules.','מקרה זה מחוץ לתחולת השינוי. תשובתו קבועה ביחס לשינוי הכלל בכל צירופי העובדות.'):
      e.changes[i].includes(j)?t('Switching the rule changes this answer at the selected facts.','החלפת הכלל משנה תשובה זו בעובדות שנבחרו.'):
      t('This case uses the rule, but both versions give the same answer at these facts.','הכלל חל על מקרה זה, אך בנתונים שנבחרו שתי הגרסאות נותנות אותה תשובה.')}</p>
     ${s.setting?`<p>${tr(s.setting)}</p>`:''}<p>${tr(s.reason)}</p>${source(s)}
     ${(s.also||[]).map(source).join('')}`
    out.querySelectorAll('[data-col]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.col===j))
    if(scroll){box.focus({preventScroll:true});box.scrollIntoView({block:'nearest'})}
   }
   explain(e.changes[i][0]??e.columns[0],false)
   for(const node of out.querySelectorAll('[data-col]'))node.onclick=()=>explain(+node.dataset.col,true)
   $('#dp-principle').onchange=event=>{
    p=data.principles[event.target.value];e=p.effects[0];i=first(e);active=true;refresh('#dp-principle')
   }
   for(const btn of out.querySelectorAll('[data-study]'))btn.onclick=()=>{
    e=p.effects.find(x=>x.id===btn.dataset.study);i=first(e);refresh('[data-study="'+e.id+'"]')
   }
   for(const btn of out.querySelectorAll('[data-setting]'))btn.onclick=()=>{
    i=+btn.dataset.setting;refresh('[data-setting="'+i+'"]')
   }
   for(const box of out.querySelectorAll('[data-dp-bit]'))box.onchange=()=>{
    i^=1<<box.dataset.dpBit;refresh('[data-dp-bit="'+box.dataset.dpBit+'"]')
   }
   $('#dp-base').onclick=()=>{active=false;refresh('#dp-base')}
   $('#dp-alt').onclick=()=>{active=true;refresh('#dp-alt')}
   if(focus)$(focus).focus({preventScroll:true})
  }
  refresh()
 }
 async function open(parts,turn){
  const data=await loadBook(root)
  if(turn!==token)return
  const tabs={
   principles:[t('Change a principle','שינוי עיקרון'),Object.keys(data.principles).length],
   inputs:[t('Rule inputs','נתוני הכללים'),library.meta.inputs.toLocaleString('en')],
   references:[t('Reviewed citations','הפניות שנבדקו'),data.links.length]
  }
  const tab=['inputs','references'].includes(parts[1])?parts[1]:'principles'
  route=parts.join('/')
  chrome()
  document.title=title()+' · '+t('Shulchan Aruch Lab','מעבדת שולחן ערוך')
  app.innerHTML=`<div class="mk dp">
   <div class="dp-head"><h1>${title()}</h1>
    <p>${tab==='references'?t('Trace the cross-book citations that name a specific seif. Seven links need further evidence.','עקבו אחר ההפניות בין החלקים המציינות סעיף מסוים. שבע מהן טעונות בירור נוסף.'):
     tab==='inputs'?t('Explore how one fact affects the applicability of individual readings across the four books.','בדקו כיצד שינוי נתון אחד משפיע על תחולת הקריאות בארבעת החלקים.'):t('Switch one principle and follow each conclusion. Select a node to inspect the original reading.','שנו עיקרון אחד ועקבו אחר המסקנות. בחרו צומת כדי לעיין בקריאה המקורית.')}</p></div>
   <div class="cb-tabs">${Object.entries(tabs).map(([key,[name,count]])=>`<a data-dp="${key}" href="${href(root+(key==='principles'?'':'/'+key))}" ${key===tab?'aria-current="page"':''}>${name} <bdi>${count}</bdi></a>`).join('')}</div>
   <div id="dp-${tab}"><p class="mk-note">${t('Loading…','טוען…')}</p></div></div>`
  if(tab==='references')return citationGraph.open(parts,data)
  if(tab==='inputs')return premiseMap.open(parts,turn)
  const cross=await loadBook('cross')
  if(turn===token)render(data,{...cross.tests,[data.calendar.id]:data.calendar},parts)
 }
 return {open}
})()
