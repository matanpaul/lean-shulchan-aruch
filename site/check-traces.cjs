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
 'cm-363-7':'11 10 11 01 00'
}
assert.deepEqual(Array.from(library.meta.traces),Object.keys(expected))
assert.deepEqual(Array.from(studies,d=>d.id),Object.keys(expected))
for(const d of studies){
 const {id,results,lean,...editorial}=JSON.parse(JSON.stringify(d))
 assert.deepEqual({id,...editorial},JSON.parse(read('traces/'+id+'.json')))
 assert.equal(lean,read('traces/'+id+'.lean'))
 assert.ok(library.meta.beyond.includes(id))
 const q=library.beyond.find(x=>x.id===id)
 assert.ok(q.review)
 assert.equal(results.map(pair=>pair.map(Number).join('')).join(' '),expected[id],id)
 for(const pair of [...d.scenarios,...d.models,d.title,d.question,d.discovery,d.limit,d.predicate,
                    ...d.sources.flatMap(source=>[source.ref,source.note])]){
  assert.match(pair[0],/[a-z]/i)
  assert.match(pair[1],/[א-ת]/)
 }
}
const [before,after,meal]=comparison.choices
assert.equal(before.filter(k=>meal.includes(k)).join(','),'7')
assert.equal(after.some(k=>meal.includes(k)),false)
assert.ok(comparison.lean.endsWith(read('traces/thresholds.lean')))
console.log('Verified ten bilingual source chains, all 48 result pairs and both shared-threshold tests.')
