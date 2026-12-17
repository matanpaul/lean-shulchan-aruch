'use strict'
// Positions are in the same viewBox as the artwork. Place the mark just off
// the detail it describes, so a stitch, flame or inscription stays readable.
function comparisonPins(c,v){
 switch(c.id){
 case '15-5-2-4':return {0:[614,82],1:[381,223],2:[612,314]}
 case '17-2-1-10':return {0:[103,309],1:[301,324],2:[499,324],3:[697,309],4:[492,112]}
 case '53-19-6-7':return {0:[687,266],1:[184,288],4:[692,85]}
 case '90-12-1-3':return {1:[398,343],2:[142,236],3:[718,160]}
 case '111-1-7-8':return {0:[440,263],1:[637,70],2:[129,163]}
 case '161-2-3-6':return {1:[330,224],2:[474,282],3:[711,293],5:v[5]?[615,100]:[610,151]}
 case '161-2-1-6':return {1:[383,188],2:[701,303],5:[695,111]}
 case '161-2-2-7':return {0:[655,244],2:[339,204]}
 case '204-7-1-3':return {0:[205,136],1:[546,283],3:[425,178]}
 case '204-7-2-4':return {0:[200,222],1:[535,332],2:[544,138]}
 case '204-12-3-4':return {0:[578,245],3:[591,84],4:[168,174]}
 case '240-5-1-2':return {0:[182,v[0]?120:168],1:[500,350],2:[v[2]?654:583,149]}
 case '248-1-1-12':{
  const x=v[1]?378:249
  return {0:[x+56,39],1:[x+35,303],2:[x+57,167],3:[646,88],4:[688,295]}
 }
 case '257-1-4-6':return {0:[220,v[0]?260:339],1:[467,v[1]?89:62],2:[423,242],3:[661,249]}
 case '264-2-3-4':return {0:[379,297],1:v[2]?[592,98]:[655,159],2:[533,222]}
 case '264-2-1-4':return {0:[221,195],1:[v[2]?546:642,73],2:[v[2]?505:519,212]}
 case '274-1-4-5':return {0:[146,204],1:[453,65],2:[630,121],3:[529,240]}
 case '276-1-1-4':return {1:[600,267],5:[470,132],6:[200,267]}
 case '276-1-1-7':return {1:[583,220],5:[400,101],6:[216,220]}
 case '298-6-1-3':return {0:[149,114],1:[558,237],2:[266,236],4:[589,103]}
 case '298-8-1-2':return {0:[389,251],1:[610,148],2:[120,112]}
 case '298-11-2-5':return {1:[187,264],2:[451,305],3:[602,226],4:[449,158]}
 case '301-13-2-4':return {0:[324,118],1:[540,280],2:[447,239]}
 case '301-31-1-2':return {0:[223,222],3:[323,105],6:[239,317],7:[444,176]}
 case '310-8-9-15':return {5:[609,304],6:[313,182]}
 case '316-2-1-2':return {1:[537,90],3:[358,216]}
 case '326-3-7-8':return {0:[679,121],3:[349,250]}
 case '334-25-1-2':return {0:[148,278],1:[451,119],2:[634,288]}
 case '357-1-3-16':return {5:[281,219],7:[519,219]}
 case '358-9-1-2':return {2:[429,110],3:[307,275],4:[488,363]}
 case '500-3-1-3':return {0:[284,126],1:[664,90],2:[176,241],3:[580,273]}
 case '537-8-1-2':return {0:[392,121],1:[352,253],3:[705,v[3]?151:212]}
 case '537-9-1-2':return {0:[612,248],1:[668,52],2:[312,155],3:[392,338]}
 case '537-10-1-2':return {0:[157,258],2:[431,191],3:[316,359]}
 case '554-25-1-2':return {0:[164,239],1:[636,239],2:[403,150]}
 case '570-1-6-9':return {0:[196,158],1:[585,139],5:[v[5]?160:291,302],6:[584,314]}
 case '574-5-1-2':return {0:v[0]?[699,256]:[510,311],1:[303,270],2:[177,218]}
 case '624-5-1-6':return {0:[557,128],1:[688,235],2:[448,209],4:[184,271]}
 case '640-1-1-2':return {2:[308,280],3:[411,77],4:[555,221]}
 case '640-1-2-3':return {0:[197,248],1:[356,82],2:[602,246]}
 case '640-1-1-3':return {2:[446,352],3:[414,66],4:[221,209]}
 case '671-5-3-4':return {0:[664,337],1:[329,284],2:[525,252],3:[361,104],4:[212,278]}
 case '689-3-1-3':return {1:[687,189],2:[245,173],4:[327,273]}
 }
}
function brassMark([x,y],attrs,dense=false){
 const radius=dense?8:12
 return `<g class="brass-mark${dense?' close-set':''}" transform="translate(${x} ${y})" ${attrs} aria-hidden="true">
  <circle r="${dense?18:30}" fill="transparent"/>
  <circle class="rim" r="${radius}" stroke-width="1.25" vector-effect="non-scaling-stroke"/>
  <path d="M0 -6L5 0L0 6L-5 0Z" fill="currentColor" transform="scale(${dense ? .72 : 1})"/>
 </g>`
}
function compareMarks(c,v){
 return Object.entries(comparisonPins(c,v)).map(([i,xy])=>brassMark(xy,`data-hot="${i}"`)).join('')
}
function guidedMarks(id,choices,svg){
 const [v]=choices
 const mark=(x,y,n,axis=0,dense=false)=>brassMark([x,y],`data-set="${n}" data-which="${axis}"`,dense)
 const set=(x,y)=>mark(x,y,cycle(v))
 switch(id){
 case 'lights':return repeat(8,j=>j+1===v?'':mark(120+80*j,277,j,0,true))
 case 'vessels':return repeat(5,i=>mark(120+i*140,83+Math.abs(2-i)*31+85,v===i+1?i:i+1,0,true))
 case 'courts':return [...svg.matchAll(/class="witness" data-n="(\d+)" transform="translate\(([^ ]+) ([^)]+)\)"/g)].map(([,n,x,y])=>brassMark([+x,+y-38],`data-n="${n}"`,true)).join('')
 case 'minyan':return repeat(10,i=>{
  const target=i<10-v?v:v-2
  return target<0||target>4?'':mark(400+(i%5-2)*(i>=5?127:91),i>=5?350:274,target,0,true)
 })+mark(445,142,cycle(choices[1]),1)
 case 'sukkah':return engrave(366,341-18*v,brassMark([0,0],'data-scale="height"')+
  traced('M-7 -20L0 -27L7 -20M-7 20L0 27L7 20',pale,2.8))
 case 'ratio':return (v>55?mark(132,163,v-56):'')+(v<65?mark(668,163,v-54):'')
 case 'scroll':return mark(173,340,cycle(v))+mark(627,340,cycle(choices[1]),1)
 case 'coin':return set(400,343)
 case 'scribe':return set(525,333)
 case 'dusk':return set(550,195)
 case 'needle':return set(692,183)
 case 'omer':return set(475,210)
 case 'key':return [182,618,400].map((x,i)=>[true,false,null][i]===v?set(x+30,188):mark(x,362,i)).join('')
 case 'mixture':return set(677,109)
 case 'matzah':return set(234,255)
 case 'shofar':return repeat(2,i=>mark((i===0)===(lang==='en')?216:584,335,cycle(choices[i]),i))
 default:throw Error('Missing engraving markers for '+id)
 }
}
function guidedDrawing(id,choices){
 const svg=scene(id,choices)
 return svg.replace('</svg>',guidedMarks(id,choices,svg)+'</svg>')
}

// Keep the illustration steady while its instruction becomes a preview or receipt.
function idleCue(hint){
 return `<div class="move-hint"><span class="cue-default">${esc(hint)}<span class="touch-cue">${t('Tap an object to preview, then tap again to apply.','נגיעה להצגת השינוי, נגיעה נוספת להחלה.')}</span></span><span class="cue-message" hidden></span></div>`
}
function displayCue(text='',committed=false){
 const box=$('.model-figure .move-hint')
 if(!box)return
 const message=box.querySelector('.cue-message')
 clearTimeout(box.expiry)
 message.hidden=!text
 message.innerHTML=text
 box.classList.toggle('previewing',!!text)
 box.classList.toggle('confirmed',committed)
 if(committed)box.expiry=setTimeout(()=>{
  if(box.isConnected)displayCue()
 },3600)
}
function transitionText(label,from,to,done,detail=''){
 const verb=done?t('Changed','השתנה'):t('Select','בחירה')
 return `<span class="cue-label">${esc(label)}</span> <span class="cue-values"><span class="sr-only">${verb}</span><bdi>${esc(from)}</bdi> <span>${t('→','←')}</span> <strong><bdi>${esc(to)}</bdi></strong></span>${detail?`<small>${esc(detail)}</small>`:''}`
}
function guidedTransition(id,c,index,axis,j,done=false){
 const d=desc[id],choices=c.states[index].choices,values=c.axes[axis]
 const old=choices[axis],next=values[j]
 if(old===next)return ''
 const format=n=>id==='courts'?n+' / '+(10-n):typeof n==='number'?n:d.options[values.indexOf(n)]
 const title=id==='courts'?t('Large / small','גדולה / קטנה'):axis?d.second:d.label
 const detail=id==='courts'&&$('.court-experiment')?courtPreview(c.states[j]):''
 return transitionText(title,format(old),format(next),done,detail)
}
function confirmCue(message,selector){
 if(!message)return
 closeObjectPreview()
 displayCue(message,true)
 const status=$('#cmp-status')||$('#status')
 const result=$('#cmp-status')?$('.model-figure figcaption')?.innerText:$('.prediction h1')?.innerText
 status.textContent=$('.cue-message').innerText+' · '+result
 const affected=$(selector)
 if(affected)affected.classList.add('just-changed')
 $('.model-figure figcaption').classList.add('just-changed')
}
function bindGuidedCues(id,c,index,change){
 const drawing=$('#drawing')
 const parts='[data-set],[data-n],[data-scale]'
 const targetInfo=el=>el.hasAttribute('data-n')?[0,+el.dataset.n-1]:[+el.dataset.which,+el.dataset.set]
 function highlight(item){
  for(const el of drawing.querySelectorAll(parts)){
   const [a,k]=targetInfo(el)
   el.classList.toggle('lit',!!item&&(item.drag?el.hasAttribute('data-scale'):a===item.axis&&k===item.j))
  }
  for(const el of app.querySelectorAll('[data-axis]')){
   el.classList.toggle('lit',!!item&&+el.dataset.axis===item.axis&&+el.dataset.val===item.j)
  }
 }
 function describe(axis,j,hit){
  const html=guidedTransition(id,c,index,axis,j)
  if(!html)return null
  // Several lights can have the same effect. Anchor to the one being used.
  const marks=Array.from(drawing.querySelectorAll('.brass-mark')).filter(el=>{
   const [a,k]=targetInfo(el)
   return a===axis&&k===j
  })
  let anchor=marks[0]||hit
  if(hit?.matches('.brass-mark'))anchor=hit
  else if(hit&&marks.length>1){
   const [a,k]=targetInfo(hit)
   const siblings=Array.from(drawing.querySelectorAll(parts)).filter(el=>{
    const [x,y]=targetInfo(el)
    return !el.matches('.brass-mark')&&x===a&&y===k
   })
   anchor=marks[siblings.indexOf(hit)]||anchor
  }
  if(!anchor&&id==='sukkah')anchor=drawing.querySelector('[data-set="'+j+'"]')
  return {axis,j,html,anchor,key:axis+'/'+j,apply:()=>change(axis,j)}
 }
 const preview=bindObjectPreview(drawing,parts,hit=>{
  if(hit.hasAttribute('data-scale'))return {drag:true,key:'roof',anchor:drawing.querySelector('.brass-mark[data-scale]'),
   html:t('Drag up or down to change the height.','גררו למעלה או למטה לשינוי הגובה.')}
  return describe(...targetInfo(hit),hit)
 },highlight)
 for(const b of app.querySelectorAll('[data-axis]')){
  const item=()=>describe(+b.dataset.axis,+b.dataset.val)
  b.onfocus=()=>{if(b.matches(':focus-visible'))preview.show(item(),false,b)}
  b.onpointerenter=e=>{if(e.pointerType==='mouse')preview.show(item())}
  b.onblur=b.onpointerleave=preview.hide
 }
}
