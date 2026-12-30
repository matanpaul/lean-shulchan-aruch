'use strict'
const citationGraph=(()=>{
 const path='dependencies/references'
 function address(ref){
  const [part,s,k]=ref.split('-')
  return {part,s:+s,k:+k}
 }
 const label=ref=>esc(cite(address(ref),true))
 const jump=ref=>href(path+'/'+ref)
 const arrow=()=>`<span class="cg-arrow" role="img" aria-label="${t('cites','מפנה אל')}">${icon('arrow',22)}</span>`
 function read(ref){
  const {part,s,k}=address(ref)
  return `<a class="cg-read" href="${href(readPath(part,s,k))}">${icon('book',16)}${esc(cite({part,s,k}))}</a>`
 }
 function open(parts,{links}){
  const types={
   parallel:t('Parallel','הקבלה'),contrast:t('Contrast','הבדל'),
   application:t('Application','יישום'),uncertain:t('Uncertain','טעון בירור')
  }
  // Trace both ways for navigation. Preserve the edition's direction on each edge.
  const adjacent=new Map()
  for(const e of links){
   for(const ref of [e.ref,e.target]){
    if(!adjacent.has(ref))adjacent.set(ref,[])
    adjacent.get(ref).push(e)
   }
  }
  const focus=adjacent.has(parts[2])?parts[2]:''
  const nearby=new Set()
  if(focus){
   const visited=new Set([focus])
   for(const r of visited)for(const e of adjacent.get(r)){
    nearby.add(e)
    visited.add(e.ref)
    visited.add(e.target)
   }
  }
  const edges=focus?[...nearby]:links
  const node=ref=>`<a data-node="${ref}" href="${jump(ref)}" ${ref===focus?'aria-current="page"':''}><bdi>${label(ref)}</bdi></a>`
  const stack=refs=>`<div class="cg-stack">${refs.map(node).join('')}</div>`
  // Show each junction with the passages that cite it and the passages it cites.
  const junctions=[...adjacent].filter(([,es])=>es.length>1&&edges.includes(es[0]))
  function junction([r,es]){
   const incoming=es.filter(e=>e.target===r).map(e=>e.ref)
   const outgoing=es.filter(e=>e.ref===r).map(e=>e.target)
   return `<div class="cg-path">
    ${incoming.length?stack(incoming)+arrow():''}${node(r)}${outgoing.length?arrow()+stack(outgoing):''}
   </div>`
  }
  const map=junctions.length?junctions.map(junction).join(''):
    focus?`<div class="cg-path">${node(edges[0].ref)}${arrow()}${node(edges[0].target)}</div>`:''
  const intro=t('Arrows point from the passage citing another seif to the seif it names. Select a passage to follow its connections. The notes explain each link. A citation alone cannot change a model’s answer.',
   'כל חץ מוביל מהסעיף המפנה לסעיף הנזכר בו. בחרו סעיף למעקב אחר קשריו. ההערות מסבירות את הקשר. עצם ההפניה אינה משנה את תשובת המודל.')
  const queryLabel=t('Search by phrase or seif, e.g. CM 163:3','חיפוש לפי ביטוי או סעיף, למשל חו״מ קס״ג ג׳')
  const alternate=t('All cross-references, including whole chapters','כל ההפניות, כולל הפניות לסימנים שלמים')
  $('#dp-references').innerHTML=`
   <div class="cg-heading"><h2>${focus?t('Connected to','קשרים של')+' <bdi>'+label(focus)+'</bdi>':t('Passages with multiple links','סעיפים בעלי כמה קשרים')}</h2>
    ${focus?`<a id="cg-all" href="${href(path)}">${t('All exact references','כל ההפניות לסעיפים')} · ${links.length}</a>`:`<a href="${href('cross/refs')}">${alternate}</a>`}</div>
   <p class="mk-note">${intro}</p>
   <div id="cg-map">${map}</div>
   <div class="mk-filter">
    <input id="cg-query" type="search" dir="auto" placeholder="${queryLabel}" aria-label="${queryLabel}">
    <select id="cg-kind" aria-label="${t('Relationship','סוג הקשר')}">
     <option value="">${t('All relationships','כל סוגי הקשרים')}</option>
     ${Object.entries(types).map(([k,name])=>`<option value="${k}">${name} · ${edges.filter(e=>e.kind===k).length}</option>`).join('')}
    </select>
    <button id="cg-reset">${t('Clear filters','ניקוי סינון')}</button><output id="cg-count"></output>
   </div>
   <div id="cg-list"></div>
   ${focus?`<a class="cg-index" href="${href('cross/refs')}">${alternate}</a>`:''}`
  const terms=e=>normal([e.before+e.phrase+e.after,...e.note,...[e.ref,e.target].flatMap(r=>{
   const a=address(r)
   return [r,cite(a,true),cite(a),names[a.part],books[a.part].he]
  })].join(' '))
  const indexed=edges.map(e=>({e,text:terms(e)}))
  function card({ref,target,kind,phrase,before,after,note}){
   return `<article data-kind="${kind}">
    <div class="cg-edge">${node(ref)}${arrow()}${node(target)}<span class="micro">${types[kind]}</span></div>
    <blockquote dir="rtl" lang="he">${esc(before)}<mark>${esc(phrase)}</mark>${esc(after)}</blockquote>
    <p>${esc(t(...note))}</p>
    ${target==='yd-401-6'?`<a class="cg-effect" href="${href('dependencies/tziduk-hadin')}">${t('Test the rule for Tziduk HaDin','בדקו את הכלל בעניין צידוק הדין')} ${icon('arrow',16)}</a>`:''}
    <div class="cg-sources">${read(ref)}${read(target)}</div>
   </article>`
  }
  const query=$('#cg-query'),kind=$('#cg-kind')
  function render(){
   const term=normal(query.value)
   const hits=indexed.filter(({e,text})=>(!kind.value||e.kind===kind.value)&&text.includes(term))
   $('#cg-count').textContent=hits.length+' / '+edges.length
   $('#cg-list').innerHTML=hits.map(({e})=>card(e)).join('')||
    `<p>${t('No matches. Try another phrase or clear the filters.','אין תוצאות. נסו ביטוי אחר או נקו את הסינון.')}</p>`
  }
  query.oninput=kind.onchange=render
  $('#cg-reset').onclick=()=>{query.value=kind.value='';render()}
  render()
 }
 return {open}
})()
