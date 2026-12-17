// Compare the bilingual UI to the committed research, without a browser or network.
const fs=require('node:fs')
const path=require('node:path')
const vm=require('node:vm')
const assert=require('node:assert/strict')
const read=file=>fs.readFileSync(path.join(__dirname,file),'utf8')
const records=name=>read('../results/consistency/oc/'+name+'.jsonl').trim().split('\n').map(JSON.parse)
const sources=new Map(['commentary/comparison-sources','external/oc/sources'].flatMap(name=>
 read('../rules/'+name+'.tsv').trim().split(/\r?\n/).slice(1).map(line=>{
  const [ref,,url]=line.split('\t')
  return [ref,url]
 })))
const lamp=records('competition').find(x=>x.siman===276&&x.seif===1&&x.rows.join()==='1,4')
const sukkah=records('sukkah')
const wash=records('external/studies').find(x=>x.siman===4&&x.seif===13)
const library={}
const ctx=vm.createContext({library,window:{library},document:{querySelector(){}},addEventListener(){}})
for(const [,url] of read('src/index.html').matchAll(/<script defer src="([^"]+)"/g)){
 const file=url.split('?')[0]
 const src=read((file==='data/meta.js'?'dist/':'src/')+file)
 vm.runInContext(file==='app.js'?src.replace(/\nrender\(\)\s*$/,''):src,ctx,{filename:file})
}
const {setLanguage,t,esc,studyList,studyState,studyToggle,studyBits,studyArt,studyPath,marginPath,
 studyMarkup,voiceMarkup,passageStudy,ruleEngine}=vm.runInContext(`({setLanguage(value){lang=value},t,esc,
 studyList,studyState,studyToggle,studyBits,studyArt,studyPath,marginPath,studyMarkup,voiceMarkup,passageStudy,ruleEngine})`,ctx)

function checkStudy(d,lang){
 const localized=s=>{
  assert.ok(typeof s==='string'&&s.trim())
  if(!/^[0-9:–. ]+$/.test(s))assert.equal(/[א-ת]/.test(s),lang==='he',s)
 }
 assert.equal(passageStudy(d.part,d.s,d.k,d.id).id,d.id)
 assert.equal(studyState(d,'invalid','unknown').slug,studyBits(d.initial)+'/all')
 const state=studyState(d,studyBits(d.example))
 for(const s of [d.title,d.question,d.exampleLabel,...d.labels,state.summary])localized(s)
 const full=studyArt(d,state.v),preview=studyArt(d,state.v,true)
 assert.doesNotMatch(full+preview,/NaN|undefined/)
 assert.doesNotMatch(preview,/data-hot=|brass-mark|tabindex=/)
 assert.equal((full.match(/class="brass-mark/g)||[]).length,Object.keys(d.marks).length)
 for(const i of Object.keys(d.marks).map(Number)){
  assert.ok(full.includes('aria-label="'+esc(d.labels[i])+'"'))
  assert.ok(full.includes('data-hot="'+i+'" class="cmp-target"'))
  const next=studyToggle(d,state.v,i)
  assert.equal(next[i],!state.v[i])
  assert.ok(!d.valid||d.valid(next))
  assert.ok(studyArt(d,next,true)!==preview,d.id+' inert target '+i)
 }
 for(const a of state.voices){
  const selected=studyState(d,studyBits(state.v),a.id)
  assert.equal(selected.selected.id,a.id)
  assert.equal(selected.slug,studyBits(d.example)+'/'+a.id)
  assert.ok(studyPath(d,selected).endsWith('/'+selected.slug))
  assert.ok(marginPath(d,selected).endsWith('/study/'+selected.slug+'/'+d.id))
  assert.ok(a.rows.every(n=>n>0))
  assert.ok(a.focus.every(i=>Object.hasOwn(d.marks,i)))
  assert.ok(a.refs.length)
  for(const s of [a.name,a.action,a.basis,a.grounds,a.note,...a.refs.map(r=>r.label)])localized(s)
  if(a.force)localized(a.force)
  const playground=studyMarkup(d,selected)
  assert.ok(playground.includes('href="#'+lang+'/'+marginPath(d,selected)+'"'))
  assert.equal((playground.match(/role="switch"/g)||[]).length,d.labels.length)
  for(const html of [playground,voiceMarkup(selected,true)]){
   assert.doesNotMatch(html,/undefined|NaN/)
   for(const s of [a.action,a.note,a.grounds,...a.refs.map(r=>r.url)])assert.ok(html.includes(esc(s)),s)
  }
 }
}

function checkLamp(d){
 const pair=library.meta.comparisons.find(c=>c.id==='276-1-1-4')
 const keys=Object.keys(pair.labels)
 assert.equal(studyBits(d.example),studyBits(keys.map(k=>lamp.retained.confirmed[k])))
 let opposed=0,confirmed=0
 for(let i=0;i<2**keys.length;i++){
  const {v,voices:[base,ma,na]}=studyState(d,i.toString(2).padStart(keys.length,'0'))
  const facts=Object.fromEntries(keys.map((k,j)=>[k,v[j]]))
  const [left,right]=lamp.need.map(expr=>ruleEngine.matches(expr,facts))
  if(!left||!right){
   assert.equal(base.action,left?t('Forbidden','אסור'):right?t('Permitted','מותר'):t('No match','אין התאמה'))
   assert.equal(ma.action,t('Outside this dispute','מחוץ למחלוקת זו'))
   assert.equal(na.action,ma.action)
   continue
  }
  opposed++
  for(const a of [ma,na]){
   const reading=lamp.readings.find(x=>x.author===a.id)
   assert.equal(a.refs[0].url,sources.get(reading.refs[0]))
   assert.equal(a.action,reading.left.length?t('Forbidden','אסור'):t('Permitted','מותר'))
  }
  if(ruleEngine.matches(lamp.dispute.facts,facts)){
   confirmed++
   assert.equal(ma.basis,t('Direct view','עמדה מפורשת'))
   assert.equal(na.basis,t('Reported view','עמדה מובאת'))
  }else for(const a of [ma,na])assert.equal(a.basis,t('Model only','במודל בלבד'))
 }
 assert.equal(opposed,lamp.original.inputs)
 assert.equal(confirmed,lamp.retained.inputs)
}

function checkSukkah(d){
 assert.equal(sukkah.length,14)
 for(const row of sukkah){
  const [base,kaf,sah]=d.evaluate(d.keys.map(k=>row.facts[k])).voices
  assert.deepEqual([...base.rows],row.rows)
  for(const a of [kaf,sah]){
   assert.deepEqual([...a.rows],row.survivors[a.id])
   assert.equal(a.action,row.action==='sit'?t('Sit in the sukkah','ישיבה בסוכה'):t('Exempt','פטור'))
   if(row.grade==='doubt')assert.equal(a.force,t('Obligation out of doubt','חיוב מספק'))
   for(const ref of a.refs)assert.ok([...sources.values()].includes(ref.url),ref.url)
  }
  assert.equal(kaf.grounds!==sah.grounds,kaf.rows.join()!==sah.rows.join())
 }
}

function checkWash(d){
 const actions={
  wash_three_unblessed:t('Wash three times without a blessing','שלוש נטילות בלי ברכה'),
  wash_unblessed:t('Wash without a blessing','נטילה בלי ברכה'),
  wash_and_bless:t('Wash and bless','נטילה בברכה'),
  '-':t('No decision','ללא הכרעה'),absent:t('No spiritual impurity','אין רוח רעה'),
  required:t('Pour water three times','עירוי שלוש פעמים')
 }
 for(const bits of ['00','01','10','11']){
  const {v,voices}=studyState(d,bits)
  const [base,...others]=voices.filter(a=>a.kind!=='context')
  const facts={'עשה צרכיו לפני התפילה':v[0],'נגע במקום מטונף':v[1]}
  assert.equal(base.action,actions.wash_unblessed)
  assert.deepEqual([...base.rows],wash.source_rows.map(r=>r.row))
  assert.deepEqual(new Set(others.map(a=>a.id)),new Set(wash.views.map(x=>x.authority)))
  for(const a of others){
   const view=wash.views.find(x=>x.authority===a.id&&x.terms.some(expr=>ruleEngine.matches(expr,facts)))
   if(!view){
    assert.equal(a.action,t('Outside this reading','מחוץ לתחום הקריאה'))
    continue
   }
   assert.equal(a.action,actions[view.conclusion])
   assert.equal(a.basis,view.attribution==='direct'?t('Direct view','עמדה מפורשת'):t('Reported view','עמדה מובאת'))
   assert.deepEqual(Array.from(a.refs,r=>r.url),view.citations.map(ref=>sources.get(ref)))
   if(view.target==='spirit')assert.equal(a.force,t('A separate question','שאלה נפרדת'))
  }
 }
}

function checkCatalog(studies){
 assert.equal(studies.length,98)
 assert.equal(new Set(studies.map(d=>d.id)).size,98)
 assert.equal(new Set(studies.map(d=>d.draw(d.initial))).size,98)
 assert.equal(new Set(studies.map(d=>[d.part,d.s,d.k].join('/'))).size,76)
 const notes=new Set()
 let paths=0,parallels=0,yd=0,oc=0
 for(const d of studies){
  const {voices}=d.evaluate(d.initial)
  assert.equal(new Set(voices.map(a=>a.id)).size,voices.length,d.id)
  assert.ok(d.traceIds.length&&d.traceIds.every(id=>voices.some(a=>a.id===id)),d.id)
  for(const a of voices){
   if(a.kind==='note'||/^r\d+$/.test(a.id))notes.add(a.id)
   if(a.related)parallels++
   if(a.kind==='path'){
    const loaded=d.evaluate(a.preset).voices.find(x=>x.id===a.id)
    assert.ok(loaded.applies,d.id+' '+a.id)
    paths++
   }
  }
 }
 assert.equal(paths,39)
 assert.equal(notes.size,108)
 assert.equal(parallels,40)
 for(const part of ['oc','yd']){
  for(const layer of part==='oc'?['competition']:['competition','refinements']){
   const rows=read('../results/consistency/'+part+'/'+layer+'.jsonl').trim().split('\n').map(JSON.parse)
   for(const r of rows){
    const key=[r.siman,r.seif,...(r.kind==='gap'?['gap']:r.rows)].join('-')
    const d=studies.find(d=>d.id===part+'-'+key)
    if(key==='276-1-1-4')continue // checkLamp covers all states of this pilot
    assert.ok(d,key)
    for(const phase of ['original',part==='oc'?'retained':'scoped']){
     for(const [author,tests] of Object.entries(r[phase]?.witnesses||{})){
      for(const [name,fs] of Object.entries(tests)){
       const v=d.keys.map(k=>k==='זוזים'?fs[k]>=50:k==='זוזים≥200'?fs['זוזים']>=200:!!fs[k])
       const a=d.evaluate(v).voices.find(a=>a.id===author)
       assert.ok(a?.applies,key+' '+name+' '+author)
       if(name!=='withOther'){
        assert.equal(a.left,['leftOnly','both'].includes(name),key+' '+name+' '+author)
        assert.equal(a.right,['rightOnly','both'].includes(name),key+' '+name+' '+author)
       }
       if(part==='oc')oc++
       else yd++
      }
     }
    }
   }
  }
 }
 for(const r of records('external/studies')){
  if(r.siman===4&&r.seif===13)continue
  const d=studies.find(d=>d.id==='open-'+r.siman+'-'+r.seif)
  r.all.reachable.forEach((fs,i)=>{
   const input=d.keys.map(k=>k==='בעלי בתים=2'?fs['בעלי בתים']===2:!!fs[k])
   const a=d.evaluate(input).voices[i+1]
   assert.equal(a.authorKey,r.views[i].authority)
   assert.ok(a.applies,d.id+' '+i)
  })
 }
 console.log('Verified',oc,'OC and',yd,'YD commentary results,',paths,'follow-up cases,',parallels,'parallels and',notes.size,'passage notes and related disputes.')
}

for(const part of ['oc','yd','eh','cm'])vm.runInContext(read('dist/data/'+part+'.js'),ctx)
for(const lang of ['en','he']){
 setLanguage(lang)
 const studies=studyList()
 for(const d of studies){
  checkStudy(d,lang)
  const tr=library[d.part][d.s-1][d.k-1].translation
  assert.ok(tr?.text&&!tr.partial,d.id)
  if(d.review){
   const answers=[false,true].map(v=>d.evaluate([v]).voices.map(a=>a.action))
   assert.notDeepEqual(answers[0],answers[1],d.id)
   if(d.part==='eh'&&d.s===164)assert.equal(new Set(answers[1].slice(1)).size,3)
  }
 }
 const byId=Object.fromEntries(studies.map(d=>[d.id,d]))
 checkLamp(byId.lamp)
 checkSukkah(byId.sukkah)
 checkWash(byId.wash)
 checkCatalog(studies)
 console.log(lang+': 128 lamp configurations, 14 sukkah overlaps, 4 washing cases and 98 illustrations passed.')
}
