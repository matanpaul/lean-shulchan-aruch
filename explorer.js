'use strict'
const loading = new Map()
function loadBook(key){
 if(library[key])return Promise.resolve(library[key])
 if(!loading.has(key))loading.set(key,new Promise((resolve,reject)=>{
  const script=document.createElement('script')
  script.src='data/'+key+'.js?v='+(['dependencies','premises'].includes(key)?'graph1':key==='cross'?'cross1':key==='machloket'?'threshold1':key==='beyond'?'teacher1':key==='traces'?'blessing1':'traces1')
  script.onload=()=>resolve(library[key])
  script.onerror=()=>{loading.delete(key);reject(new Error(key))}
  document.head.appendChild(script)
 }))
 return loading.get(key)
}
// Search aliases only. Keep original fact labels and evidence intact.
const normal=s=>s.normalize('NFD').toLowerCase().replace(/[\u0591-\u05bd\u05bf\u05c1-\u05c7"'’״׳]/g,'').replace(/איסטניס/g,'אסטניס').replace(/[.,:־–-]/g,' ').replace(/\s+/g,' ').trim()
let searchCache,query='',readingMode='both'
const passages=new Map()
const address=(p,s,k)=>[p,s,k].join('.')
function searchIndex(){
 if(!searchCache)searchCache=Promise.all([loadBook('index'),loadBook('englishIndex')]).then(([index,english])=>{
  const rows=[]
  for(const [p,chapters] of Object.entries(index)){
   chapters.forEach((chapter,i)=>chapter.forEach((text,j)=>{
    const s=i+1,k=j+1,en=english[p][i][j]
    const row={part:p,s,k,text,en,plain:normal(text),enPlain:normal(en)}
    rows.push(row)
    passages.set(address(p,s,k),row)
   }))
  }
  return rows
 }).catch(err=>{searchCache=undefined;throw err})
 return searchCache
}
async function searchAll(q,part){
 const rows=await searchIndex()
 const key=normal(q)
 if(!key)return []
 const addresses=[]
 const known=[]
 for(const [p,b] of Object.entries(books)){
  const aliases=[p,names[p],b.he,({oc:'או״ח',yd:'יו״ד',eh:'אה״ע',cm:'חו״מ'})[p],p==='oc'?'orach chaim':null].filter(Boolean)
  const alias=aliases.map(normal).find(a=>key.startsWith(a+' '))
  if(alias||p===part){
   const bits=(alias?key.slice(alias.length).trim():key).replace(/(?:סימן|סעיף|siman|seif) /g,'').split(' ')
   const parse=(x,count)=>/^\d+$/.test(x)?+x:alias?Array.from({length:count},(_,i)=>i+1).find(n=>normal(heb(n))===x):null
   const single=b.sizes.length===1
   const s=single?1:parse(bits[0],b.sizes.length)
   const k=parse(bits[single?0:1]||'',b.sizes[s-1]||0)
   if(s&&b.sizes[s-1]&&bits.length<=(single?1:2)&&(k||(!single&&bits.length===1))){
    for(let j=1;j<=b.sizes[s-1];j++)if(!k||j===k)addresses.push(passages.get(address(p,s,j)))
   }
  }
 }
 if(addresses.length)return addresses
 for(const [id,c] of Object.entries(cases)){
  if(normal(id+' '+desc[id].name+' '+desc[id].question+' '+(englishTitles[id]||'')).includes(key)){
   known.push(passages.get(address(c.part,c.s,c.k)))
  }
 }
 for(const c of comparisons){
  if(normal([c.title.en,c.title.he,c.question.en,c.question.he].join(' ')).includes(key)){
   const x=passages.get(address(c.part,c.s,c.k))
   if(!known.includes(x))known.push(x)
  }
 }
 return known.concat(rows.filter(x=>(x.plain.includes(key)||x.enPlain.includes(key))&&!known.includes(x)))
}
const englishTitles={shofar:'the shofar intent',vessels:'immersing vessels blessing',courts:'two courtyards minyan',needle:'needle shabbat',lights:'hanukkah chanukah candles',omer:'counting the omer',sukkah:'sukkah height',key:'house key chametz passover',mixture:'spilled mixture',ratio:'one in sixty',matzah:'matzah maror',minyan:'short of a minyan high holidays'}
function searchBox(p){
 const input=$('#search'),results=$('#results')
 let serial=0
 async function run(){
  const request=++serial
  query=input.value.trim()
  results.hidden=!query
  if(!query)return
  results.textContent=t('Searching…','מחפש…')
  let matches
  try{ matches=await searchAll(query,p) }
  catch(err){results.textContent=t('Cannot load the search index. Please reload.','טעינת מפתח החיפוש נכשלה. יש לרענן את הדף.');return}
  if(request!==serial||!input.isConnected)return
  let offset=0
  function show(){
   results.innerHTML=`<div class="hits"><strong>${matches.length.toLocaleString()} ${t('results','תוצאות')}</strong><button id="clear">${t('Clear','ניקוי')}</button></div>`
   if(!matches.length)results.insertAdjacentHTML('beforeend',`<p>${t('Try OC 55:16 or a phrase in English or Hebrew.','נסו או״ח נ״ה ט״ז, שם ניסוי או ביטוי בעברית.')}</p>`)
   $('#clear').onclick=()=>{input.value='';run();input.focus()}
   for(const x of matches.slice(offset,offset+12)){
    const key=normal(query)
    const en=x.en&&(x.enPlain.includes(key)||(!x.plain.includes(key)&&lang==='en'))
    const body=en?x.en:x.text
    const at=Math.max(0,(en?x.enPlain:x.plain).indexOf(key)-34)
    const sample=(at?'…':'')+body.slice(at,at+124)+(at+124<body.length?'…':'')
    results.insertAdjacentHTML('beforeend',`<a href="${href(readPath(x.part,x.s,x.k))}"><b>${cite(x)}</b><span dir="${en?'ltr':'rtl'}" lang="${en?'en':'he'}">${esc(sample)}</span></a>`)
   }
   results.insertAdjacentHTML('beforeend',`<div class="hits">${offset?`<button id="less">${t('Previous','הקודם')}</button>`:''}${offset+12<matches.length?`<button id="more">${t('More results','תוצאות נוספות')}</button>`:''}</div>`)
   if($('#less'))$('#less').onclick=()=>{offset-=12;show()}
   if($('#more'))$('#more').onclick=()=>{offset+=12;show()}
   results.scrollTop=0
  }
  show()
 }
 let delay
 input.oninput=()=>{clearTimeout(delay);serial++;results.replaceChildren();delay=setTimeout(run,120)}
 input.onfocus=()=>{if(input.value)run()}
 input.onkeydown=async e=>{
  if(e.key==='Escape'){serial++;clearTimeout(delay);results.hidden=true}
  if(e.key==='Enter'){
   clearTimeout(delay);await run()
   results.querySelector('a')?.click()
  }
 }
 results.onclick=e=>{if(e.target.closest('a')){results.hidden=true;query='';input.value=''}}
 document.onclick=e=>{if(!e.target.closest('.search-box')){serial++;clearTimeout(delay);results.hidden=true}}
}
function condition(s){
 if(!s)return ''
 return s.split('+').map(g=>{
  const neg=g.startsWith('!')
  const options=g.replace(/^!/,'').split('~').map(x=>esc(t(englishFact(x),x))).join(' '+t('or','או')+' ')
  return `<span dir="auto">${neg?t('Not ','שלילה של '):''}${neg?'('+options+')':options}</span>`
 }).join(' <b>+</b> ')
}
function links(page){
 if(!page.refs)return ''
 return `<div class="refs"><h3>${t('Cross-references','הפניות')}</h3>${page.refs.map(([label,p,s,k,valid])=>{
  const target=cite({part:p,s,k})
  return `<div><span dir="rtl" lang="he">${esc(label)}</span>${valid?`<a href="${href(readPath(p,s,k||1))}">${target}</a>`:`<span>${target} · ${t('Unresolved','טעון בירור')}</span>`}</div>`
 }).join('')}</div>`
}
function passageRows(page,selected,experiment,pairs=[]){
 if(!page.rows)return ''
 return page.rows.map((r,i)=>{
  const gloss=pairs.flatMap(c=>c.rows).find(x=>x.n===i+1)?.outcome.en
  const note=['definition','reference','reason','illustration'].includes(r.role)
  const extra=selected===i?`<div class="explain"><small>${r.when?t('Conditions','תנאים'):note?t('For context only','לעיון בלבד'):t('Local reading without input conditions','קריאה מקומית ללא תנאי קלט')}</small>
   ${r.when?`<div class="conditions">${condition(r.when)}</div>`:''}
   ${r.issue?`<p class="model-tag">${t('Model tags','תגיות המודל')} · <bdi dir="ltr">${esc([r.reading,r.issue,r.result].join(' · '))}</bdi></p>`:''}
   <details><summary>${t('Inspect Lean definition','הגדרה ב־Lean')}</summary>${definition(page,i)}</details></div>`:''
  return `<div class="clause ${i===selected?'selected':''}"><button data-row="${i}" aria-expanded="${i===selected}">
   <small>${role(r.role)} · ${layer(r.layer)} <span>${t('Words','מילים')} <bdi dir="ltr">${r.first}–${r.last}</bdi></span></small>
   <div dir="rtl" lang="he">${esc(r.outcome)}</div>${lang==='en'&&(experiment||gloss)?`<div class="translation">${esc(gloss||english[r.outcome]||glosses[experiment][r.first])}</div>`:''}</button>${extra}</div>`
 }).join('')
}
function textView(page,sel,p,s,k){
 if(!page.rows)return esc(page.text)
 const words=page.text.split(' '),seen=new Set()
 let html=words.slice(0,page.rows[0].first-1).map(esc).join(' ')
 page.rows.forEach((r,i)=>{
  if(seen.has(r.first))return
  seen.add(r.first)
  const selected=page.rows[sel]?.first===r.first
  html+=` <a href="${href(readPath(p,s,k,i))}" class="span" data-span="${i}" aria-pressed="${selected}">${esc(words.slice(r.first-1,r.last).join(' '))}</a>`
 })
 return html
}
async function explorer(parts,turn){
 const p=Object.hasOwn(books,parts[1])?parts[1]:'oc'
 const b=books[p],num=(x,max)=>Number.isInteger(+x)&&+x>0&&+x<=max?+x:1
 let s=num(parts[2],b.sizes.length)
 if(!b.sizes[s-1])s=168
 const k=num(parts[3],b.sizes[s-1])
 if(!library[p])app.innerHTML=`<div class="reader">${t('Opening','פתיחה של')} ${book(p)}…</div>`
 const data=await loadBook(p)
 if(token!==turn)return
 const page=data[s-1][k-1]
 let sel=page.rows?.[+parts[4]]?+parts[4]:0
 const title=cite({part:p,s,k})
 const experiment=Object.keys(cases).find(id=>cases[id].part===p&&cases[id].s===s&&cases[id].k===k)
 const pairs=comparisons.filter(c=>c.part===p&&c.s===s&&c.k===k)
 const study=passageStudy(p,s,k,parts[8])
 const question=[p,s,k].join('-')
 const inGraph=library.meta.citationNodes.includes(question)
 const crossTests=library.meta.cross.byRef[question]||[]
 const hasQuestion=library.meta.beyond.includes(question)
 const labLink=library.meta.rules[p]?.some(([i,j])=>s===i&&k===j)
 const appendix=b.sizes.length===1
 const opt=(v,x,label,disabled=false)=>`<option value="${v}" ${v===x?'selected':''} ${disabled?'disabled':''}>${label}</option>`
 function step(delta){
  let i=s,j=k+delta
  if(j<1){do i--;while(i>0&&!b.sizes[i-1]);j=b.sizes[i-1]}
  if(j>b.sizes[i-1]){do i++;while(i<=b.sizes.length&&!b.sizes[i-1]);j=1}
  if(!b.sizes[i-1])return '<span></span>'
  return `<a href="${href(readPath(p,i,j))}">${delta<0?t('Previous','הקודם'):t('Next','הבא')} · ${appendix?j:i+':'+j}</a>`
 }
 document.title=title+' · '+t('Explorer','עיון')
 app.innerHTML=`<div class="reader">
 <div class="reader-head"><div><div class="ref">${t('Text explorer','עיון במקורות')}${!study?`<a href="${href('study')}">${icon('book',16)}${t('Commentary studies','עיונים במפרשים')}</a>`:''}${experiment?`<a href="${href(casePath(experiment))}">${icon(experiment,17)}${t('Try this case','לניסוי')}</a>`:''}</div><h1>${title}</h1></div>
 <div class="search-box">${icon('search')}<input type="search" dir="auto" id="search" autocomplete="off" value="${esc(query)}" aria-label="${t('Search all books','חיפוש בכל החלקים')}" placeholder="${t('English, Hebrew or OC 55:16','עברית, אנגלית או או״ח נ״ה ט״ז')}"><div id="results" hidden></div></div></div>
 <div class="locator">
 <label>${t('Volume','חלק')}<select id="volume">${Object.keys(books).map(code=>opt(code,p,book(code))).join('')}</select></label>
 ${appendix?'':`<label>${t('Siman','סימן')}<select id="chapter">${b.sizes.map((size,j)=>opt(j+1,s,t(j+1,heb(j+1)),!size)).join('')}</select></label>`}
 <label>${t('Seif','סעיף')}<select id="passage">${repeat(b.sizes[s-1],i=>opt(i+1,k,t(i+1,heb(i+1))))}</select></label>
 <div class="pager">${step(-1)}${step(1)}</div>
 <div class="lang-views" role="group" aria-label="${t('Text language','שפת הטקסט')}">
 ${[['en','English'],['both',t('Both','שתיהן')],['he','עברית']].map(([key,label])=>`<button data-mode="${key}" aria-pressed="${readingMode===key}">${label}</button>`).join('')}
 </div>
 </div>
 ${p==='yd'&&s===168?`<p class="text-warning">${t('Simanim 168 and 169 share a heading in this edition.','לסימנים קס״ח וקס״ט כותרת אחת במהדורה זו.')}</p>`:''}
 <div class="reader-grid ${page.rows?'':'text-only'}">
 <article class="text-card">
 ${study?'<div id="mobile-study"></div>':''}
 <div class="parallel" data-mode="${readingMode}">
 <section class="column en" dir="ltr">${englishColumn(p,s,k,page,experiment)}</section>
 <section class="column he" dir="rtl" lang="he">
 <h2>${b.he} ${appendix?'':heb(s)} ${heb(k)}</h2>
 <div id="text" class="passage"></div>
 <div class="byline">למברג · ${b.year} · ${external(sefaria(p,s,k,'he'),'ספריא')} · נחלת הכלל</div>
 </section></div>
 ${experiment==='sukkah'?`<p class="text-warning">${t('The English wording can suggest that ten is included. The Lean model tests heights strictly below ten handbreadths.','התרגום עשוי להשתמע ככולל גם גובה עשרה. המודל ב־Lean בודק רק גובה קטן מעשרה טפחים.')}</p>`:''}
 <div class="annotations">
 <button id="credits">${icon('book',16)} ${t('Editions & credits','מהדורות וקרדיטים')}</button>
 <span>${b.english.toLocaleString('en')} / ${b.count.toLocaleString('en')} ${t('with English in this volume','עם תרגום בחלק זה')}</span>
 </div>
 ${links(page)}
 ${!page.rows?`<p class="text-only-note">${t('This volume has no detailed Lean readings yet.','עדיין אין קריאות Lean מפורטות בחלק זה.')}</p>`:''}
 </article>
 <aside class="readings" ${page.rows?'':'hidden'}>
 ${study?'<div id="margin-tools"></div><div id="study-margin"></div>':''}
 <div id="lean-margin"><h2 class="micro">${icon('list',19)}${t('Lean readings','קריאות ב־Lean')} ${page.rows?'· '+page.rows.length:''}</h2>
 <p>${t('Select a reading to see its conditions and the corresponding Hebrew words.','בחרו קריאה כדי לראות את התנאים ואת מילות המקור שלה.')}</p>
 ${p!=='oc'?`<p class="warning">${t('Provisional readings, edited with AI assistance.','קריאות ראשוניות שנערכו בסיוע בינה מלאכותית.')}</p>`:''}
 ${inGraph||crossTests.length||labLink||hasQuestion||library.meta.traces.includes(question)||page.beyondReview||pairs.length||page.reviews?`<div class="reader-labs">
 ${reviewLinks(p,page)}
 ${inGraph?`<a class="dp-citations" href="${href('dependencies/references/'+question)}">${icon('book',17)}${t('Trace citations','מעקב אחר הפניות')}</a>`:''}
 ${crossTests.map(key=>`<a class="cb-backlink" href="${href('cross/'+key+'/0')}">${icon('book',17)}${t('Across books','בין החלקים')} · ${esc(t(...library.meta.cross.titles[key]))}</a>`).join('')}
 ${library.meta.traces.includes(question)?`<a href="${href('trace/'+question)}">${icon('book',17)}${t('Biblical roots & sources','שורשים במקרא ומקורות')}</a>`:''}
 ${page.beyondReview&&!hasQuestion?`<a href="${href('beyond/'+page.beyondReview)}">${t('Reason review','סקירת הטעם')}</a>`:''}
 ${library.meta.machloket.includes(question)?`<a href="${href('machloket/'+question)}">${t('Machloket Engine','מנוע המחלוקות')}</a>`:''}
 ${hasQuestion?`<a href="${href('beyond/'+question)}">${icon('arrow',17)}${t('Beyond the Example','מעבר לדוגמה')}</a>`:''}
 ${labLink?`<a id="to-lab" href="${href('lab/'+p+'/'+s+'/'+k)}">${icon('play',17)}${t('Test these rules','בדיקת הכללים')}</a>`:''}
 ${pairs.map(c=>`<a href="${href('compare/'+c.id)}">${icon('book',17)}${t('Compare','השוואה')} · ${esc(c.title[lang])}</a>`).join('')}
 </div>`:''}
 <div id="rows"></div></div></aside></div>
 <dialog id="sources" aria-labelledby="credit-title"></dialog></div>`
 $('#credits').onclick=()=>{
  const modal=$('#sources')
  modal.innerHTML=sourcesContent(p)
  modal.showModal()
  modal.scrollTop=0
 }
 function setMode(mode){
  readingMode=mode
  $('.parallel').dataset.mode=mode
  app.querySelectorAll('button[data-mode]').forEach(btn=>btn.setAttribute('aria-pressed',String(mode===btn.dataset.mode)))
 }
 app.querySelectorAll('button[data-mode]').forEach(btn=>btn.onclick=()=>setMode(btn.dataset.mode))
 let margin
 function showRow(index,origin){
  if(origin==='rows'&&readingMode==='en')setMode('both')
  sel=index
  $('#text').innerHTML=textView(page,sel,p,s,k)
  if(labLink){
   const r=page.rows[sel]
   const preset=r?.when&&!['definition','reference','reason','illustration'].includes(r.role)
   $('#to-lab').href=href('lab/'+p+'/'+s+'/'+k+(preset?'/row'+sel:''))
  }
  $('#rows').innerHTML=passageRows(page,sel,experiment,pairs)
  if($('#gloss'))$('#gloss').innerHTML=studyText(experiment,[sel])
  const rows=$('#rows'),item=$('.selected')
  if(item&&rows.scrollHeight>rows.clientHeight){
   const top=item.getBoundingClientRect().top-rows.getBoundingClientRect().top
   if(top<0||top+item.offsetHeight>rows.clientHeight)rows.scrollTop+=top-8
  }
  if(margin?.onRow(sel,origin))return
  if(!origin)return
  route=lastRead=readPath(p,s,k,sel)
  history.replaceState(null,'',href(route))
  chrome()
  const btn=$(origin==='text'?'.span[aria-pressed=true]':'.selected button')
  btn?.focus({preventScroll:true})
  const destination=$(origin==='text'?'.selected':'.span[aria-pressed=true]')
  if(destination){
   const rect=destination.getBoundingClientRect()
   if(rect.top<0||rect.bottom>innerHeight)destination.scrollIntoView({block:'nearest'})
  }
 }
 showRow(sel)
 if(study)margin=bindMargin(study,page,parts,sel,showRow)
 $('#rows').onclick=e=>{
  const btn=e.target.closest('[data-row]')
  if(btn)showRow(+btn.dataset.row,'rows')
 }
 $('#text').onclick=e=>{
  const btn=e.target.closest('[data-span]')
  if(btn){e.preventDefault();showRow(+btn.dataset.span,'text')}
 }
 $('#volume').onchange=e=>location.hash=href(readPath(e.target.value,1,1))
 if(!appendix)$('#chapter').onchange=e=>location.hash=href(readPath(p,e.target.value,1))
 $('#passage').onchange=e=>location.hash=href(readPath(p,s,e.target.value))
 searchBox(p)
}
