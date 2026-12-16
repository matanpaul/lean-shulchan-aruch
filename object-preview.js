'use strict'
// Shared by guided and comparison engravings. Only an explicit activation
// commits a change. Moving, scrolling and dismissing never edit the model.
function previewPlacement(anchor,box,figure,viewport,others=[]){
 const clamp=(v,a,b)=>Math.max(a,Math.min(v,b))
 const {x,y}=anchor,{width:w,height:h}=box
 const gap=22
 const lo=Math.max(8,figure.left),hi=Math.min(viewport.width-8,figure.right)-w
 const left=clamp(x-w/2,lo,Math.max(lo,hi))
 const bounds=[{side:'above',top:y-gap-h},{side:'below',top:y+gap}]
 for(const p of bounds){
  const bottom=p.top+h
  const clipped=Math.max(0,8-p.top)+Math.max(0,bottom-viewport.height+8)
  const overlap=others.filter(pt=>pt.x>=left-10&&pt.x<=left+w+10&&pt.y>=p.top-10&&pt.y<=bottom+10).length
  const outside=Math.max(0,figure.top-p.top)+Math.max(0,bottom-figure.bottom)
  p.cost=clipped*100+overlap*25+outside*.2
 }
 const p=bounds[0].cost<=bounds[1].cost?bounds[0]:bounds[1]
 return {left:left-figure.left,top:p.top-figure.top,arrow:clamp(x-left,11,w-11),side:p.side}
}
function previewActivation(touch,current,key){
 if(key==null)return 'dismiss'
 return touch&&current!==key?'preview':'apply'
}

let closeObjectPreview=()=>{}
function bindObjectPreview(art,selector,read,highlight){
 const figure=art.closest('figure')
 let active=null,pointer='',panel=null,hovered=null
 const center=node=>{
  const rect=node.getBoundingClientRect()
  return {x:rect.left+rect.width/2,y:rect.top+rect.height/2}
 }
 function hide(){
  hovered=null
  if(!active)return
  active.trigger?.removeAttribute('aria-describedby')
  active=null
  if(panel)panel.remove()
  else displayCue()
  panel=null
  highlight(null)
  document.removeEventListener('pointerdown',outside,true)
  document.removeEventListener('keydown',onKey,true)
  window.removeEventListener('resize',hide)
  window.removeEventListener('scroll',hide)
  window.removeEventListener('blur',hide)
  closeObjectPreview=()=>{}
 }
 function outside(e){
  if(!panel?.contains(e.target)&&(!art.contains(e.target)||!e.target.closest(selector)))hide()
 }
 function onKey(e){
  if(e.key==='Escape')hide()
 }
 function apply(item){
  hide()
  item.apply()
 }
 function show(item,touch=false,trigger=null){
  if(!item?.html){hide();return}
  if(active?.key===item.key&&active.anchor===item.anchor&&active.touch===touch)return
  closeObjectPreview()
  const {anchor,key,html}=item
  active={key,anchor,touch,trigger}
  closeObjectPreview=hide
  highlight(item)
  displayCue()
  if(!anchor){displayCue(html);return}
  const origin=center(anchor)
  if(origin.y<0||origin.y>window.innerHeight){
   // A linked field may have keyboard focus well below its illustration.
   if(!trigger){displayCue(html);return}
   Object.assign(origin,center(trigger))
  }
  panel=document.createElement('div')
  panel.className='object-preview'
  panel.id='object-preview'
  panel.setAttribute('role',touch?'group':'tooltip')
  panel.innerHTML=html
  if(touch){
   panel.classList.add('pinned')
   const button=document.createElement('button')
   button.type='button'
   button.innerHTML=icon('check',16)+t('Apply change','החלת השינוי')
   button.onclick=()=>apply(item)
   panel.appendChild(button)
  }
  figure.appendChild(panel)
  if(trigger)trigger.setAttribute('aria-describedby',panel.id)
  const others=Array.from(art.querySelectorAll('.brass-mark'),center)
  const place=previewPlacement(origin,panel.getBoundingClientRect(),figure.getBoundingClientRect(),
   {width:document.documentElement.clientWidth,height:window.innerHeight},others)
  panel.dataset.side=place.side
  panel.style.left=place.left+'px'
  panel.style.top=place.top+'px'
  panel.style.setProperty('--tip',place.arrow+'px')
  document.addEventListener('pointerdown',outside,true)
  document.addEventListener('keydown',onKey,true)
  window.addEventListener('resize',hide)
  window.addEventListener('scroll',hide)
  window.addEventListener('blur',hide)
 }
 const itemAt=e=>{
  const hit=e.target.closest(selector)
  return hit?read(hit):null
 }
 art.addEventListener('pointerdown',e=>{
  pointer=e.pointerType
  if(e.target.closest('[data-scale]'))hide()
 })
 art.addEventListener('pointercancel',()=>{pointer='';hide()})
 art.addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse'||e.buttons)return
  pointer='mouse'
  const hit=e.target.closest(selector)
  if(hit===hovered&&!active?.touch)return
  show(hit?read(hit):null)
  hovered=hit
 })
 art.addEventListener('pointerleave',()=>{if(!active?.touch)hide()})
 art.addEventListener('focusin',e=>{
  if(pointer!=='touch'&&pointer!=='pen'&&e.target.matches(':focus-visible')&&e.target.closest(selector))show(itemAt(e),false,e.target)
 })
 art.addEventListener('focusout',()=>{if(!active?.touch)hide()})
 art.addEventListener('click',e=>{
  const item=itemAt(e)
  const type=e.pointerType||pointer
  pointer=''
  if(item?.drag)return
  const touch=type==='touch'||type==='pen'||e.sourceCapabilities?.firesTouchEvents
  switch(previewActivation(touch,active?.touch&&active.anchor===item?.anchor?active.key:null,item?.key)){
   case 'dismiss':hide();break
   case 'preview':show(item,true);break
   case 'apply':apply(item);break
  }
 })
 return {hide,show}
}
