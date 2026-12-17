'use strict'
// Community labels never modify the source, a commentator's position or a Lean result.
const community=(()=>{
 const keys=['open','proposed','disputed','reviewed']
 const names={
  open:['Open','פתוח'],proposed:['Source proposed','הוצע מקור'],
  disputed:['Disputed','במחלוקת'],reviewed:['Reviewed','נבדק']
 }
 const descriptions={
  open:['Suggest a source or correction','אפשר להציע מקור או תיקון'],
  proposed:['A source awaits verification','מקור ממתין לאימות'],
  disputed:['Competing readings need review','דעות חלוקות ממתינות לבירור'],
  reviewed:['Findings incorporated and credited','הממצאים שולבו וניתן קרדיט']
 }
 const label=key=>t(...names[key])
 const description=key=>t(...descriptions[key])
 const badge=key=>`<span class="community-badge" data-status="${key}">${label(key)}</span>`
 const ids=new Set(library.meta.beyond)
 const endpoint='https://api.github.com/repos/matanpaul/lean-shulchan-aruch/issues'
 const storageKey='shulchan-aruch:bte:issues:v2'
 const labels=new Map(keys.map(k=>['bte: '+names[k][0].toLowerCase(),k]))
 const validDate=value=>typeof value==='string'&&Number.isFinite(Date.parse(value))
 const login=value=>typeof value==='string'&&/^[A-Za-z0-9-]{1,64}(\[bot\])?$/.test(value)?value:''
 const number=n=>Number.isSafeInteger(n)&&n>0
 // Construct links locally. Never display issue titles, bodies, arbitrary URLs or label text.
 function clean(item){
  if(!item||!ids.has(item.id)||!number(item.number)||!validDate(item.updated)||
     !keys.includes(item.status)||typeof item.closed!=='boolean')return null
  const replies=(Array.isArray(item.replies)?item.replies:[])
   .filter(r=>r&&number(r.id)&&validDate(r.updated)&&login(r.author))
   .map(r=>({id:r.id,author:r.author,updated:new Date(r.updated).toISOString(),edited:r.edited===true}))
   .sort((a,b)=>Date.parse(b.updated)-Date.parse(a.updated)).slice(0,3)
  return {id:item.id,number:item.number,url:projectRepo+'/issues/'+item.number,author:login(item.author),replies,
   comments:number(item.comments)?item.comments:0,updated:new Date(item.updated).toISOString(),closed:item.closed,
   status:item.status,tagged:item.tagged===true}
 }
 function parse(row){
  if(!row||row.pull_request||!number(row.number))return null
  const match=typeof row.title==='string'&&row.title.match(/^\[BTE-((?:OC|YD|EH|CM)-[1-9]\d*-[1-9]\d*)\](?=\s|$)/i)
  const id=row.number===1?'oc-55-16':match?.[1]?.toLowerCase()
  if(!ids.has(id))return null
  const states=new Set()
  for(const tag of Array.isArray(row.labels)?row.labels:[]){
   const name=typeof tag==='string'?tag:tag?.name
   const status=typeof name==='string'&&labels.get(name.trim().toLowerCase())
   if(status)states.add(status)
  }
  const status=states.size>1?'disputed':states.values().next().value||'open'
  return clean({id,number:row.number,author:row.user?.login,comments:row.comments,
   updated:row.updated_at,closed:row.state==='closed',status,tagged:states.size>0})
 }
 const emptyCounts=()=>Object.fromEntries(keys.map(key=>[key,0]))
 let state='offline',asOf=null,items=[],byId=new Map(),counts=emptyCounts(),inFlight=null
 let nextCheck=0,hasResponse=false,notify=()=>{}
 function install(snapshot){
  if(!snapshot||!validDate(snapshot.asOf)||!Array.isArray(snapshot.items))return false
  const entries=snapshot.items.map(clean)
  if(entries.some(i=>!i))return false
  asOf=new Date(snapshot.asOf).toISOString()
  items=entries.sort((a,b)=>Date.parse(b.updated)-Date.parse(a.updated)||b.number-a.number)
  byId=new Map()
  // Prefer the original courtyard thread, then labeled threads, newest first.
  for(const item of items){
   const prior=byId.get(item.id)
   if(!prior||item.number===1||(prior.number!==1&&!prior.tagged&&item.tagged))byId.set(item.id,item)
  }
  // Only questions with a linked discussion have a community status.
  counts=emptyCounts()
  for(const item of byId.values())counts[item.status]++
  return true
 }
 install(library.community)
 try{
  const cache=JSON.parse(localStorage.getItem(storageKey))
  if(cache&&(!asOf||Date.parse(cache.asOf)>=Date.parse(asOf))&&Date.parse(cache.asOf)<=Date.now()&&install(cache)){
   hasResponse=true
   state='stale'
  }
 }catch{} // Storage is optional on file previews and in privacy modes.
 const snapshot=()=>({state,asOf,items,counts,busy:!!inFlight})
 const issue=id=>byId.get(id)||null
 const status=id=>issue(id)?.status??null
 async function getPage(path){
  const control=new AbortController()
  const timer=setTimeout(()=>control.abort(),10000)
  try{
   const response=await fetch(endpoint+path,{
    method:'GET',headers:{Accept:'application/vnd.github+json'},credentials:'omit',
    referrerPolicy:'no-referrer',cache:'no-store',signal:control.signal
   })
   if(!response.ok)throw new Error('GitHub unavailable')
   const rows=await response.json()
   if(!Array.isArray(rows))throw new Error('Invalid GitHub response')
   return {rows,more:/rel="next"/i.test(response.headers?.get('link')||'')}
  }finally{clearTimeout(timer)}
 }
 async function readAll(){
  const results=new Map()
  for(let page=1;page<=10;page++){
   const {rows,more}=await getPage('?state=all&sort=updated&direction=desc&per_page=100&page='+page)
   for(const row of rows){
    const item=parse(row)
    if(item&&!results.has(item.number))results.set(item.number,item)
   }
   if(!more)return [...results.values()]
  }
  // Never substitute a partial response for the last complete one.
  throw new Error('Incomplete issue list')
 }
 async function readActivity(){
  const records=await readAll()
  // One repository-wide request for recent replies, regardless of thread count.
  const linked=new Map(records.filter(i=>i.comments).map(i=>[endpoint+'/'+i.number,i]))
  if(linked.size){
   try{
    const {rows}=await getPage('/comments?sort=updated&direction=desc&per_page=100')
    for(const row of rows){
     const item=linked.get(row?.issue_url)
     if(item)item.replies.push({id:row.id,author:row.user?.login,updated:row.updated_at,
      edited:!!row.created_at&&row.updated_at!==row.created_at})
    }
   }catch{} // Comment counts and thread links are usable without reply details.
  }
  return records
 }
 function refresh(force=false){
  if(inFlight)return inFlight
  if(!force&&Date.now()<nextCheck)return Promise.resolve(snapshot())
  if(state==='offline')state='loading'
  inFlight=readActivity().then(rows=>{
   install({asOf:new Date().toISOString(),items:rows})
   hasResponse=true
   state='live'
   try{localStorage.setItem(storageKey,JSON.stringify({asOf,items}))}catch{}
  }).catch(()=>{state=hasResponse?'stale':'offline'}).then(()=>{
   nextCheck=Date.now()+240000
   inFlight=null
   notify()
   return snapshot()
  })
  notify()
  return inFlight
 }
 return {keys,label,description,badge,snapshot,issue,status,refresh,onChange(fn){notify=fn}}
})()
