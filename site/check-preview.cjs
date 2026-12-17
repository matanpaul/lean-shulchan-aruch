// Exercise the preview's pointer handlers without requiring a touch device.
const assert=require('node:assert/strict')
const fs=require('node:fs')
const vm=require('node:vm')
const path=require('node:path')
function events(){
 const listeners=new Map()
 return {
  addEventListener:(type,fn)=>listeners.set(type,fn),
  removeEventListener:(type,fn)=>{if(listeners.get(type)===fn)listeners.delete(type)},
  fire:(type,e={})=>listeners.get(type)?.(e)
 }
}
const window={...events(),innerHeight:740}
let panel=null,chosen=[],lit
const figure={
 appendChild(node){panel=node},
 getBoundingClientRect:()=>({left:12,top:60,right:308,bottom:530})
}
const document={...events(),documentElement:{clientWidth:320},createElement(){
 return {
  classList:{add(){}},dataset:{},style:{setProperty(){}},setAttribute(){},
  getBoundingClientRect:()=>({width:260,height:145}),
  contains(el){return el===this||el===this.button},
  appendChild(button){this.button=button},remove(){panel=null}
 }
}}
function marker(key,x,y){
 return {key,closest(selector){return selector==='[data-hot]'?this:null},getBoundingClientRect:()=>({left:x-10,top:y-10,width:20,height:20})}
}
const a=marker('a',28,110),b=marker('b',298,465),c=marker('b',85,242)
const art={...events(),closest:()=>figure,contains:el=>[a,b,c].includes(el),querySelectorAll:()=>[a,b,c]}
const context=vm.createContext({window,document,displayCue(){},t:en=>en,icon:()=>''})
vm.runInContext(fs.readFileSync(path.join(__dirname,'dist/object-preview.js'),'utf8'),context)
context.bindObjectPreview(art,'[data-hot]',el=>({
 key:el.key,anchor:el,html:'Change '+el.key,apply:()=>chosen.push(el.key)
}),item=>{lit=item?.key})
function tap(target,pointerType='touch'){
 const e={target,pointerType}
 document.fire('pointerdown',e)
 art.fire('pointerdown',e)
 art.fire('pointerleave',e)
 // Include browsers that only supply the pointer type on pointerdown.
 art.fire('click',{target})
}
tap(a)
assert.deepEqual(chosen,[])
assert.equal(lit,'a')
assert.equal(panel.dataset.side,'below')
assert.equal(panel.style.left,'0px')
tap(b)
assert.deepEqual(chosen,[])
assert.equal(lit,'b')
assert.equal(panel.dataset.side,'above')
assert.equal(panel.style.left,'36px')
tap(c) // same operation on a different light still needs its own confirmation
assert.deepEqual(chosen,[])
tap(c)
assert.deepEqual(chosen,['b'])
assert.equal(panel,null)
tap(a)
document.fire('pointerdown',{target:panel.button})
panel.button.onclick()
assert.deepEqual(chosen,['b','a'])
assert.equal(panel,null)
for(const [host,type,e] of [[document,'pointerdown',{target:{}}],[document,'keydown',{key:'Escape'}],[window,'scroll'],[window,'resize'],[art,'pointercancel']]){
 tap(a)
 assert.ok(panel)
 host.fire(type,e)
 assert.equal(panel,null)
 assert.deepEqual(chosen,['b','a'])
}
art.fire('pointermove',{target:a,pointerType:'mouse'})
assert.ok(panel&&!panel.button)
art.fire('pointerleave')
assert.equal(panel,null)
tap(b,'mouse')
assert.deepEqual(chosen,['b','a','b'])
console.log('Pointer previews, apply, dismiss and edge placement passed')
