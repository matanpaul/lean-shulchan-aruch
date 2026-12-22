// Check the generated snapshot without any network or browser dependencies.
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const vm = require('node:vm')
const root = path.join(__dirname,'dist')
const ctx = vm.createContext({assert, console, document:{querySelector(){}}, window:{library:{}},addEventListener(){}})
ctx.library = ctx.window.library
for (const file of fs.readdirSync(path.join(root,'data'))) requireScript('data/'+file)
function requireScript(file){
 const src=fs.readFileSync(path.join(root,file),'utf8')
 vm.runInContext(file==='app.js'?src.replace(/\nrender\(\)\s*$/, ''):src,ctx,{filename:file})
}
for (const file of ['art.js','courtyard.js','plates.js','cases.js','editions.js','explorer.js','rule-engine.js','workbench.js','object-preview.js','affordances.js','compare-art.js','scenes-early.js','scenes-light.js','scenes-land.js','scenes-study.js','scene-hints.js','compare.js','court-readings.js','play.js','gallery.js','study-lamp.js','study-sukkah.js','study-wash.js','oc-studies.js','oc-supplements.js','yd-scenes.js','yd-studies.js','external-scenes.js','external-studies.js','study-catalog.js','studies.js','study-margin.js','home.js','trace-community.js','app.js'])requireScript(file)
vm.runInContext(`(async()=>{
assert.equal(normal('איסטניס'),normal('אסטניס'))
assert.notEqual(normal('אסטניס'),normal('אסטניס בערב פסח'))
const credits=new Map()
let translated=0,partial=0,combined=0,count=0,readings=0,refs=0,unresolved=0,states=0
for(const [p,info] of Object.entries(books)){
 assert.equal(library[p].length,info.sizes.length)
 library[p].forEach((chapter,i)=>{
  assert.equal(chapter.length,info.sizes[i])
  chapter.forEach((page,j)=>{
   count++
   assert.equal(page.text,library.index[p][i][j])
   const en=page.translation
   assert.equal(en?.text||'',library.englishIndex[p][i][j])
   if(en){
    translated++
    partial+=Number(!!en.partial)
    combined+=Number(!!en.combined)
    const ed=library.meta.editions[en.edition]
    assert.ok(ed.credit&&ed.title&&(ed.project||ed.license&&ed.licenseUrl))
    assert.ok(en.url.startsWith('https://www.sefaria.org/Shulchan_Arukh'))
    assert.ok(en.text.trim()&&en.text===en.text.trim())
    credits.set(en.edition,(credits.get(en.edition)||0)+1)
   }
   for(const [,q,s,k,ok] of page.refs||[]){
    refs++
    if(!ok)unresolved++
    assert.equal(!!library[q]?.[s-1]?.[(k||1)-1],ok)
   }
   for (const row of page.rows||[]){
    readings++
    assert.ok(row.first>0&&row.first<=row.last&&row.last<=page.text.split(' ').length)
    assert.ok(roles[row.role]&&labels[row.role])
   }
  })
 })
}
assert.equal(count,13552)
assert.equal(refs,1639)
assert.equal(unresolved,15)
assert.equal(readings,Object.values(books).reduce((n,b)=>n+(b.readings||0),0))
assert.equal(translated,Object.values(books).reduce((n,b)=>n+b.english,0))
assert.equal(translated,library.meta.editions['yd-enkin']?7826:7800)
const supplements=['oc-161-2','oc-204-12','oc-240-5','oc-303-18','oc-570-1','yd-37-3','yd-153-3','yd-218-1','yd-227-1','yd-267-80','cm-94-2','cm-410-16']
for(const id of supplements){
 const [part,s,k]=id.split('-')
 const page=library[part][s-1][k-1],en=page.translation,ed=library.meta.editions[en.edition]
 assert.equal(en.segments.length,page.rows.length)
 assert.equal([en.heading,...en.segments].filter(Boolean).join(' '),en.text)
 assert.equal(en.edition,id==='oc-204-12'?'oc-community':part+'-project')
 assert.equal((alignedEnglish(part,s,k,en).match(/data-en=/g)||[]).length,page.rows.length)
 assert.match(creditLine(en),ed.project?/AI-assisted/:/CC0/)
 assert.match(en.source,/vhe=/)
 assert.ok(!en.partial)
}
assert.equal(credits.get('oc-project'),4)
assert.equal(credits.get('yd-project'),5)
assert.equal(credits.get('cm-project'),2)
assert.deepEqual(library.cm[93][1].rows.map(row=>row.result),['yes','no','required'])
assert.equal(combined,2)
assert.ok(partial>=27)
for(const [key,ed] of Object.entries(library.meta.editions))assert.equal(credits.get(key),ed.count)
assert.equal(library.oc[0][0].translation,undefined)
assert.equal(library.oc[54][15].translation.edition,'oc-community')
assert.equal(library.oc[488][7].translation.edition,'oc-wiki')
for (lang of ['en','he']){
 desc=descriptions()
 assert.equal(galleryPath(''),'play')
 for(const volume of Object.keys(books)){
  assert.equal(galleryPath(volume),'play/volume/'+volume)
  const filtered=galleryMarkup(volume)
  assert.equal((filtered.match(/ hidden href=/g)||[]).length,Object.values(cases).filter(c=>c.part!==volume).length)
  assert.equal((filtered.match(/aria-pressed="true"/g)||[]).length,1)
 }
 assert.deepEqual([15,16,17,18,19,117].map(heb),['ט״ו','ט״ז','י״ז','י״ח','י״ט','קי״ז'])
 assert.equal(comparisons.length,43)
 assert.ok(playgroundNav().includes('10,515'))
 assert.ok(ruleLab.indexMarkup(10515).includes(href('lab/oc/364/2')))
 for(const {part,s,k} of ruleLab.catalog()){
  const page=library[part][s-1][k-1]
  const markup=ruleLab.caseMarkup({part,s,k,page},ruleEngine.compile(page))
  assert.ok(!/undefined|NaN/.test(markup.replace(esc(page.translation?.text||""),"")),part+' '+s+':'+k)
 }
 for(const [p,n] of [['eh',163],['cm',364]]){
  const data=library.reviews,rows=data.books[p].rows
  assert.equal(Object.keys(rows).length,n)
  assert.equal(books[p].pairs,n)
  for(const [id,r] of Object.entries(rows)){
   const page=library[p][r.siman-1][r.seif-1]
   assert.ok(page.reviews.includes(id))
   const html=reviewMarkup(p,id,data,page)
   assert.ok(!/undefined|NaN/.test(html),p+' '+id)
   for(const num of [r.a,r.b]){
    assert.ok(html.includes(href(readPath(p,r.siman,r.seif,+num-1))))
    const clause=page.rows[num-1]
    if(clause.when)assert.ok(ruleEngine.matches(clause.when,r.facts),id)
   }
   assert.ok(reviewLinks(p,page).includes(href('compare/'+p+'/'+id)))
   if(r.reason==='open'){
    assert.ok(r.scans.length>=2 && r.topic)
    for(const x of r.scans)assert.ok(html.includes(esc(x.url)))
   }
  }
 }
 const shelf=compareShelf()
 assert.equal((shelf.match(/data-pair=/g)||[]).length,43)
 assert.ok(!/undefined|NaN/.test(shelf))
 const fragmentIds=Array.from(shelf.matchAll(/ id="([^"]+)"/g),m=>m[1])
 assert.equal(fragmentIds.length,new Set(fragmentIds).size)
 let checked=0,targets=0
 const drawings=new Set()
 for(const c of comparisons){
  assert.ok(shelf.includes(href(compareRoute(c))))
  assert.equal(c.avoid.length,0)
  const initial=c.states[0].facts
  const keys=Object.keys(c.labels)
  const scene=comparisonArt(c,initial)
  const ids=new Set(Array.from(scene.matchAll(/data-hot="([0-9]+)"/g),m=>+m[1]))
  assert.ok(ids.size>=2,c.id)
  assert.deepEqual([...ids].sort(),Object.keys(comparisonPins(c,keys.map(k=>initial[k]))).map(Number).sort())
  assert.equal((scene.match(/class="brass-mark/g)||[]).length,ids.size)
  assert.ok(!comparisonArt(c,initial,true).includes('brass-mark'))
  targets+=ids.size
  assert.ok(!drawings.has(comparisonDrawing(c,Object.values(initial))),c.id)
  drawings.add(comparisonDrawing(c,Object.values(initial)))
  for(const i of ids){
   assert.ok(keys[i]&&scene.includes(esc(factName(c,i))),c.id+' '+i)
   const toggled={...initial,[keys[i]]:!initial[keys[i]]}
   assert.ok(comparisonArt(c,initial,true)!==comparisonArt(c,toggled,true),c.id+' inert '+i)
  }
  assert.ok(comparisonArt(c,initial,true,true)!==comparisonArt(c,initial,true),c.id+' preview')
  assert.ok(sceneHint(c))
  for(const state of c.states){
   assert.deepEqual(compareFacts(c,compareBits(c,state.facts)),state.facts)
   for(const variant of [true,false]){
    assert.deepEqual(compareHits(c,state.facts,variant),variant?state.after:state.before)
    const html=comparisonMarkup(c,state.facts,variant)
    assert.ok(!/undefined|NaN/.test(html),c.id)
    assert.equal((html.match(/role="switch"/g)||[]).length,Object.keys(c.labels).length)
   }
  }
  let any=false
  const n=Object.keys(c.labels).length
  const scenes=new Map()
  for(let j=0;j<2**n;j++){
   const facts=compareFacts(c,j.toString(2).padStart(n,'0'))
   const rendered=comparisonArt(c,facts)
   if(lang==='en')scenes.set(j,comparisonDrawing(c,keys.map(key=>facts[key])))
   assert.ok(!/undefined|NaN|Infinity/.test(rendered),c.id)
   const after=compareHits(c,facts,true)
   assert.ok(after.every(x=>typeof x==='boolean'))
   for(const i of ids){
    const toggle={...facts,[keys[i]]:!facts[keys[i]]}
    for(const variant of [false,true]){
     const cue=compareTransition(c,facts,variant,i)
     const beforeHits=compareHits(c,facts,variant),nextHits=compareHits(c,toggle,variant)
     assert.deepEqual(cue.changed,nextHits.map((v,j)=>v!==beforeHits[j]))
     assert.ok(!/undefined|NaN/.test(cue.message(true)+cue.message(false)))
     if(cue.changed.some(Boolean)){
      assert.ok(cue.message(false).includes(compareSummary(c,nextHits)))
      assert.ok(cue.message(true).includes(compareSummary(c,beforeHits)))
     }
    }
   }
   if(after.every(Boolean))any=true
   checked++
  }
  for(const [j,drawing] of scenes){
   for(const [,index] of drawing.matchAll(/data-hot="([0-9]+)"/g)){
    const sibling=j^(1<<(n-1-Number(index)))
    assert.ok(scenes.has(sibling)&&drawing!==scenes.get(sibling),c.id+' inert target '+index+' on input '+j)
   }
  }
  assert.equal(any,c.remaining)
 }
 assert.equal(checked,2472)
 console.log({lang,targets,illustrations:drawings.size,checked})
 const galleryHtml=galleryMarkup()
 assert.ok(!/undefined|NaN/.test(galleryHtml))
 assert.equal((galleryHtml.match(/class="plate"/g)||[]).length,Object.keys(cases).length)
 const svgIds=Array.from(galleryHtml.matchAll(/ id="([^"]+)"/g),m=>m[1])
 assert.equal(new Set(svgIds).size,svgIds.length)
 for(const [,ref] of galleryHtml.matchAll(/url\\(#([^)]+)\\)/g))assert.ok(svgIds.includes(ref))
 for(const id of Object.keys(cases)){
  assert.ok(galleryHtml.includes('href="'+href(casePath(id))+'"'))
  assert.ok(galleryHtml.includes(desc[id].name))
 }
 for(const [id,c] of Object.entries(cases)){
  const d=desc[id]
  assert.ok(c.states[d.initial])
  assert.ok(c.page.translation)
  assert.ok(englishColumn(c.part,c.s,c.k,c.page,id).includes(esc(c.page.translation.text)))
  assert.ok(sourcesContent(c.part).includes(esc(library.meta.editions[c.page.translation.edition].credit)))
  assert.deepEqual(c.page,library[c.part][c.s-1][c.k-1])
  for (const row of c.page.rows)assert.ok(glosses[id][row.first],id+' missing paraphrase')
  attempts.set(id,new Map())
  for(const [idx,st] of c.states.entries()){
   const {labels,correct}=alternatives(id,c,idx)
   assert.equal(labels.length,3,id)
   assert.equal(new Set(labels).size,3)
   assert.equal(labels[correct],outcomeText(id,c,st))
   const illustration=scene(id,st.choices)
   const pins=guidedMarks(id,st.choices,illustration)
   assert.ok(pins.includes('brass-mark')&&!/NaN|undefined/.test(pins),id)
   for(const [,n,axis] of pins.matchAll(/data-set="([0-9]+)" data-which="([0-9]+)"/g)){
    assert.ok(illustration.includes('data-set="'+n+'" data-which="'+axis+'"'),id)
    assert.ok(guidedTransition(id,c,idx,+axis,+n),id+' stale marker')
   }
   for(const [,n] of pins.matchAll(/data-n="([0-9]+)"/g)){
    assert.ok(illustration.includes('data-n="'+n+'"'))
    assert.ok(guidedTransition(id,c,idx,0,n-1))
   }
   assert.ok(/data-n=|data-set=|data-scale=/.test(illustration),id)
   for(const [,n,axis] of illustration.matchAll(/data-set="(\\d+)" data-which="(\\d+)"/g)){
    assert.ok(axisIndex(c,idx,+axis,+n)>=0,id)
   }
   const question=playMarkup(id,idx)
   assert.ok(!/undefined|NaN/.test(question),id)
   assert.equal((question.match(/data-vote=/g)||[]).length,3)
   if(id==='courts'){
    const markup=playMarkup(id,idx,true)
    const n=st.choices[0]
    assert.equal(st.readings.majority,n>=6)
    assert.equal(st.readings.singleton,n===9)
    assert.equal(courtDiffers(st),[6,7,8].includes(n))
    assert.equal((markup.match(/class="court-diff"/g)||[]).length,3)
    assert.equal((markup.match(/aria-pressed="true"/g)||[]).length,2)
    assert.ok(!markup.includes('data-vote=')&&!question.includes('court-rows'))
    assert.ok(markup.includes('@ohavben')&&markup.includes('/issues/1')&&!markup.includes('&lt;bdi'))
    assert.ok(markup.includes('Arukh_HaShulchan%2C_Orach_Chaim.55.22'))
    assert.ok(markup.includes('Mishnah_Berurah.55.55'))
    assert.ok(markup.includes('Levushei_Serad_on_Shulchan_Arukh%2C_Orach_Chayim.55.17'))
    assert.ok(markup.includes('Beur_HaGra_on_Shulchan_Arukh%2C_Orach_Chayim.55.13.3'))
    assert.equal(courtPrinted(st),st.matches.length?outcomeText(id,c,st):t('No matching example','אין דוגמה מתאימה'))
    assert.ok(!/undefined|NaN/.test(markup))
   }
   attempts.get(id).set(idx,correct)
   assert.ok(playMarkup(id,idx).includes('class="reveal"'))
   studyMode=true
   assert.ok(playMarkup(id,idx).includes('class="reveal"'))
   studyMode=false
   states++
   assert.ok(st.matches.every(i=>english[c.page.rows[i].outcome]))
   assert.ok(d.note(st.choices,st.matches.length>0))
   assert.ok(!/undefined|NaN/.test(scene(id,st.choices)))
   for(side of ['source','study','lean'])assert.ok(!/undefined|NaN/.test(sourcePanel(id,c,st)))
  }
 }
 for(const [q,p,s,k] of [['A torn corner','oc',15,5],['כנף שנקרעה','oc',15,5],['OC 301:8','oc',301,8],['יו״ד צ״ח ב׳','yd',98,2],['אורח חיים נ״ה ט״ז','oc',55,16],['spilled mixture','yd',98,2],['CM 306:1','cm',306,1],['EH 42:1','eh',42,1]]){
  const [x]=await searchAll(q,'oc')
  assert.equal(x.part,p);assert.equal(x.s,s);assert.equal(x.k,k)
 }
 assert.ok((await searchAll('small courtyard','oc')).some(x=>x.part==='oc'&&x.s===55&&x.k===16&&x.enPlain.includes('small courtyard')))
 assert.ok((await searchAll('קְרִיאַת שְׁמַע','oc')).length)
}
assert.equal(states,204)
positions.set('vessels',4)
assert.ok(galleryMarkup().includes('href="#he/play/vessels/4"'))
const outcomes=(id,index)=>cases[id].states[index].matches.map(i=>cases[id].page.rows[i].outcome).join('/')
assert.equal(outcomes('shofar',0),'מתקיים תנאי הכוונה של שניהם')
assert.equal(outcomes('shofar',1),'לא יצא ידי חובתו')
assert.equal(outcomes('shofar',4),'')
assert.equal(outcomes('vessels',0),'')
assert.equal(outcomes('vessels',1),'על טבילת כלי')
assert.equal(outcomes('vessels',2),'על טבילת כלים')
assert.equal(outcomes('courts',8),'מצטרפים')
assert.equal(outcomes('courts',4),'אין מצטרפים')
assert.equal(outcomes('courts',5),'')
assert.equal(outcomes('needle',0),'חייב/פטור')
assert.equal(outcomes('needle',1),'פטור/חייב')
assert.equal(outcomes('needle',2),'')
assert.equal(outcomes('sukkah',5),'')
assert.equal(outcomes('mixture',2),'')
assert.equal(outcomes('omer',1),'סופר בשאר ימים בברכה')
assert.equal(outcomes('omer',2),'')
console.log({count,translated,partial,combined,editions:credits.size,readings,refs,unresolved,states})
})()`,ctx).catch(err=>{console.error(err);process.exitCode=1})

// Exercise the separate design page against the same generated cases.
const elements = new Map()
const ctxDesign = vm.createContext({
 window:{library:ctx.library,addEventListener(){}},location:{hash:''},
 document:{documentElement:{},body:{},addEventListener(){},querySelector(selector){
  if(!elements.has(selector))elements.set(selector,{})
  return elements.get(selector)
 }}
})
for (const file of ['cases.js','courtyard.js','concepts.js'])vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),ctxDesign,{filename:file})
let studies=0
for(const language of ['en','he'])for(const mode of ['folio','plan','probe'])for(let n=1;n<=9;n++){
 ctxDesign.location.hash='#'+language+'/'+mode+'/'+n
 vm.runInContext('render()',ctxDesign)
 const html=elements.get('main').innerHTML
 assert.equal(ctxDesign.document.documentElement.lang,language)
 assert.ok(html&&!/undefined|NaN/.test(html))
 assert.equal(vm.runInContext('answer',ctxDesign),n===9?'yes':n===1||n===5?'no':'open')
 if(mode==='plan')assert.equal((html.match(/data-pin=/g)||[]).length,10)
 if(mode==='probe'){
  assert.equal((html.match(/class="witness"/g)||[]).length,10)
  assert.ok(html.includes('חצר קטנה שנפרצה במילואה לגדולה'))
  const moves=Array.from(html.matchAll(/class="witness" data-n="(\d+)"/g),x=>Number(x[1]))
  assert.equal(moves.filter(x=>x===n-1).length,n===1?0:n)
  assert.equal(moves.filter(x=>x===n+1).length,n===9?0:10-n)
  assert.equal((html.match(/data-vote=/g)||[]).length,3)
  vm.runInContext("votes.set(large,{choice:answer,answer});render()",ctxDesign)
  assert.ok(elements.get('main').innerHTML.includes('class="reveal"'))
  assert.ok(elements.get('main').innerHTML.includes('#eval'))
  vm.runInContext('votes.clear()',ctxDesign)
 }
 studies++
}
console.log(studies,'design states')
