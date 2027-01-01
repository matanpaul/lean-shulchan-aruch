// After site/build.py, verify the labels, branch order and downloaded Lean files.
const assert=require('node:assert/strict'), fs=require('node:fs'), vm=require('node:vm')
const read=name=>fs.readFileSync(__dirname+'/'+name,'utf8')
const library={}
const ctx=vm.createContext({window:{library}})
for(const name of ['meta','traces','beyond'])vm.runInContext(read('dist/data/'+name+'.js'),ctx)
const {studies,comparison}=library.traces
const expected={
 'oc-55-16':'11 10 10 10 00 00',
 'oc-197-2':'11 11 11 10 00',
 'oc-671-2':'00 11 01 11',
 'oc-630-9':'11 10 10 00 00',
 'yd-110-3':'01 01 01 00 00',
 'yd-286-6':'11 01 00 10 00',
 'eh-31-3':'11 01 11 00',
 'cm-232-1':'11 11 10 10 00',
 'cm-227-12':'11 11 01 01',
 'cm-363-7':'11 10 11 01 00',
 'cm-7-11':'11 10 11 00',
 'oc-55-1':'11 10 00 10 11',
 'cm-276-2':'11 00 10 10 10',
 'cm-190-7':'11 10 10 11 00',
 'oc-55-6':'11 11 10 11 10 11 10 11 00 00',
 'oc-640-4':'11 01 00 00 00 00 00',
 'yd-381-3':'11 10 10 10 10 00',
 'oc-47-2':'11 01 00 00'
}
assert.deepEqual(Array.from(library.meta.traces),Object.keys(expected))
assert.deepEqual(Array.from(studies,d=>d.id),Object.keys(expected))
// Only a study with a ledger carries credits. Each excerpt outside the local
// Shulchan Aruch edition must show the edition and license of its ledger row.
const ledgers={'oc-47-2':5}
const ledger=id=>read('../rules/research/'+id+'.tsv').trim().split('\n').map(line=>line.split('\t'))
for(const d of studies){
 const {id,results,lean,origin,choices,variants,trials,credits,...editorial}=JSON.parse(JSON.stringify(d))
 assert.equal(Boolean(credits),id in ledgers,id)
 if(credits){
  const [head,...rows]=ledger(id)
  const pinned=new Map(rows.map(r=>[r[0],Object.fromEntries(head.map((k,i)=>[k,r[i]]))]))
  const shown=[['trace','sources',d.sources],['origin','origin',origin.sources]].flatMap(([label,group,list])=>{
   assert.equal(credits[group].length,list.length)
   return list.map((s,i)=>[label+(i+1),s,credits[group][i]])
  })
  assert.deepEqual(shown.filter(([,s])=>s.kind!=='code').map(([name])=>name),[...pinned.keys()])
  for(const [name,s,credit] of shown){
   assert.ok(['www.sefaria.org','he.wikisource.org'].includes(new URL(s.url).hostname),name)
   if(s.kind==='code'){assert.equal(credit,null);continue}
   const row=pinned.get(name)
   assert.equal(s.ref[0],row.cited)
   assert.deepEqual(credit.slice(1),[row.edition,row.license])
   assert.equal(decodeURIComponent(new URL(credit[0]).pathname.slice(1)).replace(/[_.]/g,' '),row.ref.replace(/[:.]/g,' '))
  }
  assert.equal(shown.filter(([,,c])=>c?.[2]==='CC-BY-NC').length,ledgers[id])
 }
 assert.deepEqual({id,...editorial},JSON.parse(read('traces/'+id+'.json')))
 assert.equal(lean,read('traces/'+id+'.lean'))
 assert.deepEqual(origin,JSON.parse(read('origins/'+id+'.json')))
 assert.ok(origin.sources.some(s=>s.kind==='torah'))
 const q=library.beyond.find(x=>x.id===id)
 if(studies.indexOf(d)<10)assert.ok(q.review)
 assert.equal(results.map(pair=>pair.map(Number).join('')).join(' '),expected[id],id)
 for(const pair of [...d.scenarios,...d.models,d.title,d.question,d.discovery,d.limit,d.predicate,...(d.addendum?[d.addendum.title,d.addendum.text]:[]),
                    origin.summary,...origin.sources.flatMap(s=>[s.ref,s.note]),...d.sources.flatMap(source=>[source.ref,source.note])]){
  assert.match(pair[0],/[a-z]/i)
  assert.match(pair[1],/[א-ת]/)
 }
}
const judicial=JSON.parse(JSON.stringify(studies.find(d=>d.id==='cm-7-11')))
const {choices,variants,trials}=judicial
for(const [rows,n] of [[choices,8],[variants,2],[trials,4]]){
 assert.equal(new Set(rows.map(r=>r.slice(0,n).join())).size,2**n)
}
for(const r of choices){
 const [g,l,s,b,a,p,k,f]=r
 assert.deepEqual(r.slice(8),[g&&l,s&&b,a,s&&b&&a,k||f,k||f&&!p,a&&!(s&&b)])
}
for(const [d,p,x,y] of variants)assert.deepEqual([x,y],[d&&p,p])
for(const [d,p,k,f,x,y,z] of trials)assert.deepEqual([x,y,z],[k||f,k||f&&!(d&&p),k||f&&!p])
assert.deepEqual(trials.filter(r=>new Set(r.slice(4)).size>1).map(r=>r.map(Number).join('')),['0101110','1101100'])
assert.equal(judicial.sources.length,12)
console.log('Verified all 256 profiles, four defect classifications and 16 trials, including both separating cases.')
const [before,after,meal]=comparison.choices
assert.equal(before.filter(k=>meal.includes(k)).join(','),'7')
assert.equal(after.some(k=>meal.includes(k)),false)
assert.ok(comparison.lean.endsWith(read('traces/thresholds.lean')))
console.log('Verified 18 bilingual source chains, all 94 result pairs and both shared-threshold tests.')

// Check each stop against its citation and each shared hub against the studies.
ctx.library=library
vm.runInContext(read('dist/trace-origins.js'),ctx)
const timeline=vm.runInContext(read('dist/trace-time.js')+'\ntraceTime',ctx)
const graph=timeline.network(studies)
for(const d of studies){
 const prompts=timeline.changes[d.id]
 assert.equal(prompts.length,d.sources.length)
 for(const [i,pair] of prompts.entries()){
  assert.match(pair[0],/[a-z]/i)
  assert.match(pair[1],/[א-ת]/)
  const source=d.sources[i]
  assert.ok(graph.columns.flat().some(n=>n.studies.includes(d)&&
    (source.kind==='gemara'?d.id===n.k:source.ref[0].startsWith(n.k))))
 }
}
assert.equal(graph.bible.length,9)
assert.equal(studies.flatMap(d=>d.origin.sources).length,81)
for(const d of studies){
 const refs=d.origin.sources.filter(s=>s.kind==='torah'||s.kind==='tanakh')
 for(const s of refs)assert.ok(graph.bible.find(b=>b.book===s.book)?.paths.includes(d))
}
assert.deepEqual(Array.from(graph.columns,c=>c.length),[18,6,2,2,9])
const references={
 'cm-7-11':['סמע'],
 'oc-640-4':['טור'],
 'oc-47-2':['הגרז'],
 'oc-671-2':['רמבם'],'cm-363-7':['רשבא'],'eh-31-3':['רמבם'],'cm-227-12':['רבחסדא','רבא']
}
const letters=text=>text.replace(/[^א-ת]/g,'')
assert.deepEqual(Object.keys(timeline.citations).sort(),Object.keys(references).sort())
for(const [id,{later,targets}] of Object.entries(timeline.citations)){
 const chain=studies.find(d=>d.id===id).sources
 assert.equal(targets.length,references[id].length)
 for(const [i,k] of targets.entries()){
  assert.ok(k>=0&&k<later)
  assert.ok(letters(chain[k].ref[1]).includes(references[id][i]))
  assert.ok(letters(chain[later].quote).includes(references[id][i]))
 }
}
assert.equal(graph.columns[1].find(n=>n.k==='Rambam').studies.length,10)
assert.equal(graph.columns[3].find(n=>n.k==='Shulchan Aruch').studies.length,18)
console.log('Verified 109 later timeline stops, 18 paths and shared source groupings.')

ctx.library=library
const models=vm.runInContext(read('dist/trace-principles.js')+'\ntracePrinciples',ctx)
const {principles,directions}=library.traces
const cases={
 silence:['1111','1010','1010','1010','0000'],
 distress:['111','110','011','010','001','000'],
 overlap:['11','10','11','10','11','10'],
 priority:['10','10','10','10','11','11'],
 majority:['0000','1100','1110','1110'],
 context:['10','10','00','00'],
 remedy:['11','11','10','10','00'],
 information:['10','10','10']
}
function checkModule(name,data,ids){
 for(const id of ids){
  const code=read('traces/'+id+'.lean').split('#eval results')[0]
  assert.ok(data.lean.includes(code),name+' reuses '+id)
 }
 assert.ok(data.lean.endsWith(read('traces/principles/'+name+'.lean')))
}
assert.deepEqual(Object.keys(principles).sort(),Object.keys(cases).sort())
for(const [name,data] of Object.entries(principles)){
 checkModule(name,data,data.ids)
 const c=models.copy[name]
 assert.deepEqual(Array.from(data.rows,r=>r.map(Number).join('')),cases[name])
 assert.equal(data.rows.length,c.cases.length)
 for(const row of data.rows)assert.equal(row.length+1,c.columns.length)
 for(const pair of [c.title,c.result,c.scope,c.question,...c.columns]){
  assert.match(pair[0],/[a-z]/i)
  assert.match(pair[1],/[א-ת]/)
 }
 for(const id of data.ids)assert.ok(models.groups(id).includes(name))
}
checkModule('directions',directions,Object.keys(expected))
for(const [i,d] of studies.entries()){
 // OC 47:2 stands outside the shared comparisons. Every other study joins one.
 assert.equal(Boolean(models.group(d.id)),d.id!=='oc-47-2')
 assert.deepEqual(Array.from(directions.rows[i]),[expected[d.id].includes('10'),expected[d.id].includes('01')])
}
assert.deepEqual(Array.from(studies).filter((d,i)=>directions.rows[i].every(Boolean)).map(d=>d.id),['yd-286-6','cm-363-7'])
console.log('Verified 8 named references, 8 shared comparisons and the all-study disagreement table.')

assert.equal(graph.columns[2].find(n=>n.k==='Beit Yosef').studies.length,4)
assert.equal(principles.silence.choices.length,9)
for(const [i,r] of principles.silence.choices.entries()){
 const n=i+1
 assert.deepEqual(Array.from(r),[n<=4,n===1,n<=4,n===1])
}
const evidence=principles.distress.choices
assert.equal(new Set(evidence.map(row=>row.slice(0,8).join())).size,256)
for(const row of evidence){
 const [ordinary,sensitive,peers,relief,known,clean,severe,harm]=row
 assert.deepEqual(Array.from(row.slice(8)),[ordinary&&relief,(ordinary||sensitive&&peers)&&relief,known&&clean&&severe&&harm])
}
assert.equal(new Set(evidence.map(row=>row.slice(8).join())).size,6)
console.log('Verified all nine counts and 256 evidence combinations from Lean.')
