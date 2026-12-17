// Run after the site build. --lean also runs the generated queries in Lean.
const assert=require('node:assert/strict')
const fs=require('node:fs')
const path=require('node:path')
const vm=require('node:vm')
const {execFileSync}=require('node:child_process')
const root=path.resolve(__dirname,'..')
const library={}
for(const key of ['meta','oc','yd','eh','cm','get','halitzah']){
 const file=process.env.RULE_DATA_DIR||path.join(__dirname,'dist/data')
 vm.runInNewContext(fs.readFileSync(path.join(file,key+'.js'),'utf8'),{window:{library}})
}
const source=file=>fs.readFileSync(path.join(__dirname,'src',file),'utf8')
const engine=vm.runInThisContext('(function(library){'+source('editions.js')+'\n'+source('rule-engine.js')+'\nreturn ruleEngine})')(library)
const {compile,example,evaluate,matches,encode,decode,exclusions,lean}=engine

// Boolean alternatives, exclusion of an entire group, natural numbers,
// incorrect value types and precedence of a failed test over an unknown.
assert.equal(matches('',{}),true)
for(const [facts,support] of [
 [{},null],[{a:false},null],[{a:true},true],[{a:0,b:0},null],
 [{a:false,b:1},false],[{a:false,b:2},true],[{a:false,b:true},null]
]){
 assert.equal(matches('a~b≥2',facts),support)
 assert.equal(matches('!a~b≥2',facts),support===null?null:!support)
}
assert.equal(matches('a+b',{a:false}),false)
assert.equal(matches('!a',{a:0}),null)
assert.equal(matches('!a=2',{a:-1}),null)
assert.equal(matches('!a=2',{a:2.5}),null)
assert.equal(matches('a≤2+a≥2+a<3+a=2',{a:2}),true)
const testModel=compile({rows:['a~b+!a','b+c=0','!d≥3+d≥1','a+!a'].map(when=>({role:'rule',when}))})
assert.deepEqual(example(testModel,0),{a:false,b:true})
assert.equal(example(testModel,3),null)
assert.equal(example(testModel,9),null)
for(const bad of ['bad','./','y..n','n.n.y','y.n.01','y.y.2.0.1','y.y.9007199254740992','__proto__'])assert.deepEqual(decode(testModel,bad),{})
const numbers={a:false,b:true,c:0,d:1}
assert.deepEqual(decode(testModel,encode(testModel,numbers)),numbers)
assert.equal(encode(testModel,{}),'')
assert.deepEqual(compile({}).fields,[])

let total=0,examples=0,conflicts=0,comparisons=0
const queryTests=[],queries=[],expected=[]
for(const code of Object.keys(library.meta.rules)){
 const catalog=[]
 for(const [s,chapter] of library[code].entries())for(const [k,page] of chapter.entries()){
  const model=compile(page)
  for(const field of model.fields)if(field.numeric)assert.ok(engine.gloss(field.label),field.label)
  if(model.rules.length)catalog.push([s+1,k+1,model.fields.length,model.rules.length])
  assert.ok(evaluate(model,{}).every(x=>x.status==='unknown'))
  for(const {row,index} of model.rules){
   assert.ok(row.issue&&row.result)
   assert.equal(row,page.rows[index])
   const facts=example(model,index)
   const name=code+' '+(s+1)+':'+(k+1)+' #'+index
   assert.ok(facts,name)
   assert.ok(matches(row.when,facts),name)
   assert.equal(exclusions(page,facts).length,0,name)
   assert.deepEqual(decode(model,encode(model,facts)),facts,name)
   if(process.argv.includes('--lean')){
    const args=Object.entries(facts).map(([name,v])=>name+'='+(v===true?'y':v===false?'n':v))
    queries.push([code,s+1,k+1,...args].join('\t'))
    expected.push(evaluate(model,facts).map(x=>x.status[0]).join(''))
   }
   examples++
  }
  for(const [when,reason] of page.avoid||[]){
   const check=compile({rows:[{role:'rule',when}]})
   const facts=example(check,0)
   assert.ok(facts&&exclusions(page,facts).includes(reason))
   conflicts++
  }
  if([[1,2],[1,5],[1,11],[6,1],[10,7],[345,10],[89,1],[98,7],[489,1]].some(([x,y])=>x===s+1&&y===k+1)){
   const facts=example(model,model.rules[0]?.index)
   if(facts)queryTests.push([lean(code,s+1,k+1,facts),evaluate(model,facts).filter(r=>r.status==='supported').map(r=>r.row.outcome)])
  }
 }
 assert.deepEqual(catalog,JSON.parse(JSON.stringify(library.meta.rules[code])))
 total+=catalog.length
}
assert.equal(total,10515)
assert.equal(examples,30138)
assert.equal(conflicts,650)
for(const [key,c] of Object.entries(library.meta.cases)){
 const model=compile(c.page)
 for(const field of model.fields)assert.ok(engine.gloss(field.label),field.label)
 for(const state of c.states){
  const hits=evaluate(model,state.facts).filter(r=>r.status==='supported'&&(key!=='courts'||r.row.role!=='classification'))
  assert.deepEqual(hits.map(r=>r.index),Array.from(state.matches),key)
  comparisons++
 }
}
for(const page of [library.yd[88][0],library.yd[248][0],library.oc[363][1]]){
 for(const field of compile(page).fields)assert.ok(engine.gloss(field.label),field.label)
}
if(process.argv.includes('--lean')){
 const codes=execFileSync('lake',['env','lean','--run','site/check-rules.lean'],{
  cwd:root,input:queries.join('\n')+'\n',encoding:'utf8',maxBuffer:16*1024*1024
 }).trim().split('\n')
 assert.equal(codes.length,expected.length)
 codes.forEach((line,i)=>assert.equal(line,expected[i],queries[i]))
 console.log(codes.length,'generated examples agree with Lean for every conditional row in their passage')
 const source=[...Object.values(library.meta.books).map(b=>'import ShulchanAruch.'+b.module+'.Details'),
  ...queryTests.map(([program])=>program.slice(program.indexOf('\n')))].join('\n')+'\n'
 const output=execFileSync('lake',['env','lean','--stdin'],{cwd:root,input:source,encoding:'utf8'})
 assert.deepEqual(output.trim().split('\n').map(x=>JSON.parse(x)),queryTests.map(([,outcomes])=>outcomes))
 console.log(queryTests.length,'generated Lean queries verified')
}
console.log({total,examples,conflicts,comparisons})
