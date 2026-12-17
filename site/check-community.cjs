// Run after site/build.py. The VM has only a mocked GitHub reader, never network access.
const assert=require('node:assert/strict')
const fs=require('node:fs')
const vm=require('node:vm')
const projectRepo='https://github.com/matanpaul/lean-shulchan-aruch'
const endpoint='https://api.github.com/repos/matanpaul/lean-shulchan-aruch/issues'
const script=fs.readFileSync(__dirname+'/src/community.js','utf8')
const library={}
vm.runInNewContext(fs.readFileSync(__dirname+'/dist/data/meta.js','utf8'),{window:{library}})
assert.equal(library.meta.beyond.length,213)

const time=n=>new Date(Date.UTC(2025,0,1,0,n)).toISOString()
const seed={asOf:time(2),items:[{
 id:'oc-55-16',number:1,url:projectRepo+'/issues/1',author:'reader',comments:1,
 updated:time(1),status:'open',closed:false
}]}
function issue(number,id,labels=[],extra={}){
 return {
  number,title:id?'[BTE-'+id.toUpperCase()+'] Source review':'Courtyards',
  html_url:projectRepo+'/issues/'+number,state:'open',user:{login:'reader-'+number},
  comments:2,created_at:time(0),updated_at:time(number),labels:labels.map(name=>({name})),...extra
 }
}
function response(rows,link=''){
 return new Response(JSON.stringify(rows),{headers:{'Content-Type':'application/json',Link:link}})
}
function setup(reply,cache=new Map()){
 const requests=[]
 const ctx=vm.createContext({
  library:{meta:library.meta,community:structuredClone(seed)},projectRepo,
  URL,URLSearchParams,AbortController,setTimeout,clearTimeout,console,
  esc:value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'),
  t:(en,he)=>ctx.lang==='he'?he:en,lang:'en',
  localStorage:{
   getItem:key=>cache.get(key)??null,setItem:(key,value)=>cache.set(key,value),
   removeItem:key=>cache.delete(key)
  },
  async fetch(input,options={}){
   const url=new URL(input)
   requests.push({url,options})
   return reply(url)
  }
 })
 ctx.window=ctx
 vm.runInContext(script,ctx,{filename:'community.js'})
 return {community:vm.runInContext('community',ctx),ctx,requests}
}
function checkRequests(requests){
 assert.ok(requests.length,'No request was made')
 for(const {url,options} of requests){
  assert.ok([endpoint,endpoint+'/comments'].includes(url.origin+url.pathname))
  if(!url.pathname.endsWith('/comments'))assert.equal(url.searchParams.get('state'),'all')
  assert.equal(options.method??'GET','GET')
  assert.equal(options.body,undefined)
  assert.ok(!new Headers(options.headers).has('Authorization'))
  assert.equal(options.credentials,'omit')
  assert.equal(options.referrerPolicy,'no-referrer')
 }
}
async function run(){
 const poison='<img src=x onerror=alert(1)>'
 const rows=[
  issue(1,null),
  issue(2,'yd-87-3',['bte: source proposed'],{title:'[BTE-YD-87-3] '+poison,body:poison}),
  issue(3,'oc-8-4',['bte: disputed']),
  issue(4,'oc-114-9',['bte: reviewed'],{state:'closed'}),
  issue(5,'yd-83-4',['bte: open'],{html_url:'https://invalid.example/',user:{login:poison}}),
  issue(6,'oc-12-1',['question'],{state:'closed'}),
  issue(7,'oc-25-1',['bte: reviewed'],{pull_request:{url:'pull/7'}}),
  issue(8,'yd-9999-1',['bte: reviewed']),
  issue(9,null,['bte: reviewed'],{title:'Unrelated issue',body:'[BTE-OC-25-1]'}),
 ]
 const cache=new Map()
 const reply={id:782,issue_url:endpoint+'/2',user:{login:'source-reader'},body:poison,updated_at:time(9)}
 let serve=url=>url.pathname.endsWith('/comments')?response([reply,{...reply,issue_url:endpoint+'/9'},{...reply,user:{login:poison}}]):response(rows)
 const {community:c,ctx,requests}=setup(url=>serve(url),cache)
 assert.deepEqual([...c.keys],['open','proposed','disputed','reviewed'])
 assert.equal(c.snapshot().state,'offline')
 assert.equal(c.issue('oc-55-16').number,1)
 assert.equal(c.status('oc-55-16'),'open')
 assert.equal(c.status('yd-87-3'),null)
 assert.deepEqual({...c.snapshot().counts},{open:1,proposed:0,disputed:0,reviewed:0})
 for(const language of ['en','he']){
  ctx.lang=language
  assert.deepEqual(Array.from(c.keys,c.label),language==='en'?
   ['Open','Source proposed','Disputed','Reviewed']:['פתוח','הוצע מקור','במחלוקת','נבדק'])
  const words=language==='en'?/[A-Za-z]/:/[א-ת]/
  for(const key of c.keys){
   assert.match(c.label(key),words)
   assert.match(c.description(key),words)
   assert.ok(c.badge(key).includes(c.label(key)))
  }
 }
 const expanded=setup(url=>url.pathname.endsWith('/comments')?response([]):
  response([issue(25,'eh-12-2',['bte: source proposed']),issue(26,'cm-308-4',['bte: disputed']),issue(27,'cm-999-4')]))
 await expanded.community.refresh(true)
 assert.equal(expanded.community.status('eh-12-2'),'proposed')
 assert.equal(expanded.community.status('cm-308-4'),'disputed')
 assert.equal(expanded.community.snapshot().items.length,2)
 const activity=[]
 c.onChange(()=>activity.push(c.snapshot().busy))
 await Promise.all([c.refresh(true),c.refresh(true)])
 await c.refresh()
 assert.equal(requests.length,2,'Concurrent refreshes and immediate polling should share the result')
 assert.deepEqual(activity,[true,false])
 checkRequests(requests)
 const first=c.snapshot()
 assert.equal(first.state,'live')
 assert.equal(first.busy,false)
 assert.ok(Number.isFinite(Date.parse(first.asOf)))
 assert.deepEqual({...first.counts},{open:3,proposed:1,disputed:1,reviewed:1})
 assert.deepEqual(Array.from(first.items,item=>item.number),[6,5,4,3,2,1])
 assert.equal(c.issue('oc-55-16').number,1)
 assert.equal(c.issue('yd-87-3').url,projectRepo+'/issues/2')
 assert.equal(c.issue('yd-87-3').author,'reader-2')
 assert.equal(c.issue('yd-87-3').comments,2)
 assert.equal(c.issue('yd-87-3').replies[0].author,'source-reader')
 assert.equal(first.items.flatMap(i=>i.replies).length,1)
 const partialComments=setup(url=>url.pathname.endsWith('/comments')?new Response(null,{status:503}):response(rows))
 await partialComments.community.refresh(true)
 assert.equal(partialComments.community.status('yd-87-3'),'proposed')
 assert.equal(partialComments.community.issue('yd-87-3').replies.length,0)
 assert.equal(c.status('yd-87-3'),'proposed')
 assert.equal(c.status('oc-8-4'),'disputed')
 assert.equal(c.status('oc-114-9'),'reviewed')
 assert.equal(c.status('yd-83-4'),'open')
 assert.equal(c.issue('yd-83-4').url,projectRepo+'/issues/5')
 assert.equal(c.issue('oc-12-1').closed,true)
 assert.equal(c.status('oc-12-1'),'open','Closing an issue cannot approve a reading')
 assert.equal(c.issue('oc-25-1'),null)
 assert.equal(c.status('oc-25-1'),null)
 for(const id of library.meta.beyond)assert.equal(c.status(id),c.issue(id)?.status??null)
 assert.ok(!JSON.stringify(first).includes(poison))
 assert.ok(![...cache.values()].join('').includes(poison))

 // Reloading restores the last complete response as stale, never as live.
 const restored=setup(()=>response([]),cache)
 assert.equal(restored.community.snapshot().state,'stale')
 assert.equal(restored.community.status('oc-114-9'),'reviewed')
 assert.equal(restored.community.snapshot().asOf,first.asOf)
 assert.equal(restored.requests.length,0)
 // A successful empty refresh removes outdated links, including the offline seed.
 await restored.community.refresh(true)
 assert.equal(restored.community.snapshot().state,'live')
 assert.deepEqual({...restored.community.snapshot().counts},{open:0,proposed:0,disputed:0,reviewed:0})
 assert.ok(library.meta.beyond.every(id=>restored.community.status(id)===null))
 const broken=new Map(Array.from(cache.keys(),key=>[key,'bad JSON']))
 const fresh=setup(()=>response([]),broken).community
 assert.equal(fresh.snapshot().state,'offline')
 assert.equal(fresh.issue('oc-55-16').number,1)

 // A failed refresh must not silently clear status counts or lose existing threads.
 serve=()=>new Response(null,{status:403})
 await c.refresh(true)
 assert.equal(c.snapshot().state,'stale')
 assert.equal(c.snapshot().busy,false)
 assert.equal(c.snapshot().asOf,first.asOf)
 assert.equal(c.status('yd-87-3'),'proposed')
 const offline=setup(()=>{throw new Error('Network unavailable')}).community
 await offline.refresh(true)
 assert.equal(offline.snapshot().state,'offline')
 assert.equal(offline.issue('oc-55-16').number,1)
 assert.equal(offline.snapshot().counts.open,1)

 // Thread activity is per issue. Status totals are per question.
 const extra=[
  issue(10,'oc-55-16',['bte: reviewed']),          // #1 remains canonical
  issue(11,'yd-87-3'),                             // cannot displace a labeled thread
  issue(12,'oc-8-4',['bte: reviewed']),            // newer labeled thread
  issue(13,'oc-32-23',['bte: reviewed','bte: open'])
 ]
 const paged=setup(url=>url.searchParams.get('page')==='2'?response(rows):
  response(extra,'<https://invalid.example/issues?page=2>; rel="next"'))
 const feed=paged.community
 await feed.refresh(true)
 checkRequests(paged.requests)
 assert.equal(paged.requests.length,3)
 assert.equal(feed.snapshot().state,'live')
 assert.deepEqual(Array.from(feed.snapshot().items,item=>item.number),[13,12,11,10,6,5,4,3,2,1])
 assert.deepEqual({...feed.snapshot().counts},{open:3,proposed:1,disputed:1,reviewed:2})
 assert.equal(Object.values(feed.snapshot().counts).reduce((a,b)=>a+b,0),new Set(feed.snapshot().items.map(i=>i.id)).size)
 assert.equal(feed.issue('oc-55-16').number,1)
 assert.equal(feed.issue('yd-87-3').number,2)
 assert.equal(feed.issue('oc-8-4').number,12)
 assert.equal(feed.status('oc-32-23'),'disputed')

 // A partial response cannot be advertised as a complete refresh.
 const partial=setup(url=>url.searchParams.get('page')==='2'?new Response(null,{status:502}):
  response(extra,'<'+endpoint+'?page=2>; rel="next"'))
 await partial.community.refresh(true)
 assert.equal(partial.requests.length,2)
 assert.notEqual(partial.community.snapshot().state,'live')
 assert.equal(partial.community.snapshot().counts.open,1)
 console.log('Verified bilingual community statuses for linked questions, GitHub activity, pagination and offline fallback.')
}
run().catch(error=>{console.error(error);process.exitCode=1})
