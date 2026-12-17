'use strict'
// All engravings share brass, patina and a common light source. SVG hit areas
// select the same finite input values as the keyboard controls below them.
const brass='#d5b57d', pale='#ffe6b0', patina='#779c98', paper='#0e1c20'
const traced=(d,stroke=brass,w=1.25,fill='none')=>`<path d="${d}" stroke="${stroke}" stroke-width="${w}" fill="${fill}"/>`
const ring=(x,y,r,color=brass,fill='none',w=1)=>`<circle cx="${x}" cy="${y}" r="${r}" stroke="${color}" stroke-width="${w}" fill="${fill}"/>`
const turn=(angle,body,x=400,y=210)=>`<g transform="rotate(${angle} ${x} ${y})">${body}</g>`
const rotated=(x,y,a,body)=>group(x,y,1,turn(a,body,0,0))
const lettering=(x,y,text,size=32,fill=pale)=>`<text x="${x}" y="${y}" fill="${fill}" text-anchor="middle" font-size="${size}" font-family="Georgia,serif">${esc(text)}</text>`
const beam=(x,y,r=40)=>ring(x,y,r,'none','url(#halo)')
const target=(value,body,axis=0)=>`<g class="handle" data-set="${value}" data-which="${axis}">${body}</g>`
const hitBox=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="transparent"/>`
const cycle=v=>v===true?1:v===false?2:0
const engrave=(x,y,body)=>group(x,y,1,body)
const engravings={
 metal:`<linearGradient id="metal"><stop stop-color="#72532a"/><stop offset=".19" stop-color="#edc988"/><stop offset=".34" stop-color="#fff1c8"/><stop offset=".62" stop-color="#af884c"/><stop offset=".86" stop-color="#4a3b29"/><stop offset="1" stop-color="#dbbb81"/></linearGradient>`,
 halo:`<radialGradient id="halo"><stop stop-color="#fff6d5" stop-opacity=".98"/><stop offset=".16" stop-color="#ffdb88" stop-opacity=".62"/><stop offset=".44" stop-color="#ffb75f" stop-opacity=".17"/><stop offset="1" stop-color="#ffa444" stop-opacity="0"/></radialGradient>`,
 hatch:`<pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(34)"><path d="M0 0V6" stroke="#d8b680" stroke-width="1.3"/></pattern>`,
 shade:`<linearGradient id="shade" x2="0" y2="1"><stop stop-color="#5b5947"/><stop offset=".55" stop-color="#263333"/><stop offset="1" stop-color="#122224"/></linearGradient>`,
 cross:`<pattern id="cross" width="14" height="14" patternUnits="userSpaceOnUse"><path d="M7 0L14 7 7 14 0 7Z" stroke="#b99a6c" stroke-width=".9" fill="none"/><circle cx="7" cy="7" r="1.8" fill="#c7a36d"/></pattern>`
}
function drafting(){
 return `<g opacity=".48" stroke-width="1" fill="none" stroke="${patina}">
 <path d="M25 355H775M100 39V387M700 39V387M400 12V410M35 210H765" stroke-dasharray="2 9"/>
 ${[[100,355],[700,355],[100,69],[700,69],[400,35],[400,386]].map(([x,y])=>`<path d="M${x-8} ${y}h16m-8 -8v16"/>`).join('')}
 <ellipse cx="400" cy="354" rx="312" ry="31" opacity=".58"/></g>`
}
function rosette(x,y,r){
 return engrave(x,y,ring(0,0,r,brass,paper)+ring(0,0,r*.85,brass)+repeat(8,i=>turn(i*45,`<ellipse cy="-${r*.33}" rx="${r*.17}" ry="${r*.41}" stroke="${brass}" fill="none"/>`,0,0))+ring(0,0,r*.17,pale,brass))
}
function seal(x,y,v,r=41){
 return engrave(x,y,ring(0,0,r+7,patina,paper)+ring(0,0,r,brass,'url(#shade)',2)+
  (v===null?lettering(0,14,'?',46):v?traced('M-18 0l12 12L19 -15',pale,4):traced('M-14 -14L14 14M-14 14L14 -14',pale,3)))
}
function flame(x,y,s=1){
 return group(x,y,s,beam(0,-21,65)+traced('M0 0C-29 -9 5 -36 -4 -55C12 -40 24 -11 0 0Z',pale,1,'#ffbc56')+
  traced('M0 0Q-11 -8 1 -29Q11 -6 0 0Z','#fff9cd',1,'#fffbe6'))
}
function hanukkah(n){
 const filigree=repeat(8,i=>engrave(120+i*80,0,
  traced('M-39 288V167Q-39 126 0 99Q39 126 39 167V288Z',brass,1.5,'url(#shade)')+
  traced('M-32 285V168Q-32 130 0 110Q32 130 32 168V285Z',brass,1,paper)+
  traced('M-28 282V172Q-28 139 0 120Q28 139 28 172V282Z','#7c7559',1,'url(#cross)')+
  rosette(0,169,20)+traced('M-39 286V145M-46 284h14m-14-119h14',pale,2)))
 const stem=traced('M58 301H742L708 328H92ZM89 330H711L720 345H80Z',pale,1.7,'url(#shade)')+
  traced('M74 312H726M84 319H716M96 335H704',brass)+
  repeat(25,i=>traced(`M${112+i*24} 313l5-5 5 5-5 5Z`,brass,1,brass))
 const lamps=repeat(8,i=>{
  const lit=i<n
  return target(i,engrave(120+i*80,0,
   traced('M-13 349L-22 365H22L13 349M-5 298V279H5V298M-36 247Q-34 283 0 283T36 247Z',brass,2,'url(#metal)')+
   traced('M-36 254H36M-29 268H29M-20 277H20',paper,1)+
   `<ellipse cy="247" rx="36" ry="7" fill="#172022" stroke="${pale}" stroke-width="2"/>`+
   traced('M0 247v-12',lit?pale:brass,3)+(lit?flame(0,237):ring(0,218,3,patina))+
   hitBox(-38,85,76,221)))
 })
 return traced('M76 290V146Q76 90 136 90H296Q353 89 400 26Q447 89 504 90H664Q724 90 724 146V290Z',pale,2,'url(#hatch)')+
  rosette(400,88,34)+filigree+stem+lamps
}
function sukkah(n){
 const y=361-18*n
 // Rear wall and open front, with a movable palm-frond roof.
 const back=traced(`M130 295V${y-54}H447L538 ${y}V364L447 295Z`,brass,2,'url(#shade)')+
 repeat(26,i=>traced(`M${133+i*12} 294V${y-52}`,'#b19868',1))+
 repeat(9,i=>traced(`M${447+i*10} ${295+i*7.5}V${y-54+i*6}`,'#b19868',1))+
 traced('M130 295H447L538 364H220Z',brass,1.4,'url(#hatch)')+
 traced(`M130 295L220 364V${y}L130 ${y-54}Z`,brass,1.5,'url(#shade)')+
 repeat(10,i=>traced(`M${130+i*9} ${295+i*6.9}V${y-54+i*5.4}`,brass,.85))+
 repeat(2,i=>traced(`M${214+i*317} 365v${y-365}h13V365Z`,brass,1,'url(#metal)'))
 const roof=engrave(0,y,traced('M108 -58H462L564 5H209Z',pale,1.7,'#1d3430')+
 repeat(20,i=>engrave(119+i*17,-57,
  traced('M0 0Q74 11 104 66Q38 56 0 0Z',i%2?brass:patina,1.1,'#213b34')+
  traced('M1 1L104 66M37 24l-5 -13M56 36l-7 -18M76 48l-8 -14M44 30l-15 -1M68 44l-23 1',brass,.85)))+
 traced('M209 7H564v9H209ZM108 -58L209 7v9L108 -49Z',pale,1,'url(#shade)'))
 const scale=traced('M632 91V271M568 361H660',patina)+
  `<path d="M89 181H648" stroke="#d6b480" stroke-dasharray="5 8"/>`+
  repeat(11,i=>target(i,engrave(632,271-i*18,traced(`M-14 0h${i===5?39:23}`,brass,1.5)+
    (i%5===0?lettering(49,8,i+5,23,brass):'')+hitBox(-42,-9,140,18))))+
  '<g pointer-events="none">'+traced(`M562 ${y}H632`,pale,2)+beam(632,y,32)+ring(632,y,7,pale,pale)+'</g>'
 return back+roof+scale+`<rect data-scale="height" x="98" y="20" width="490" height="366" fill="transparent"/>`
}
function needle(v){
 const stitch=repeat(3,i=>traced(`M74 ${247+i*14}Q205 ${157+i*14} 347 ${230+i*14}T690 ${226+i*14}`,i===1?pale:brass,i===1?2:1))
 const cloth=traced('M64 227Q217 128 359 207T680 202L726 312Q545 414 335 324T110 336Z',brass,1.5,'url(#shade)')+
  traced('M64 227Q217 128 359 207T680 202L726 312Q545 414 335 324T110 336Z',brass,.9,'url(#cross)')+stitch+
  repeat(22,i=>traced(`M${114+i*7} ${333-i*3}l-1 16 -5 12`,brass,1))
 const pin=rotated(316,223,-23,traced('M-265 0L215 -10Q251 -11 247 1Q248 12 215 10Z',pale,1.6,'url(#metal)')+
  (v===true?`<ellipse cx="221" rx="17" ry="4" fill="${paper}" />`:v===null?lettering(221,7,'?',20,paper):''))
 const lens=engrave(600,135,ring(0,0,112,patina,paper)+ring(0,0,106,pale,'url(#shade)',2)+ring(0,0,99,brass,paper)+
  repeat(48,i=>turn(i*7.5,traced('M0 -98v6',patina),0,0))+
  (v===null?lettering(0,26,'?',88):turn(-23,traced('M-86 -15L42 -31Q89 -31 89 0Q89 31 42 31L-86 15Z',pale,1.6,'url(#metal)')+
    (v?`<ellipse cx="33" rx="37" ry="13" fill="${paper}" stroke="${pale}" stroke-width="2"/>`:'') ,0,0)))
 const thread=v===true?traced('M632 121C543 12 444 11 325 93S147 149 137 106S274 45 353 112',brass,3):''
 return target(cycle(v),cloth+pin+lens+thread+hitBox(48,20,690,335))
}
function omer(v){
 // Seven weekly arcs around one unresolved day, without assigning it a date.
 const edge=ring(400,210,178,brass,'url(#shade)')+ring(400,210,172,pale,paper)+ring(400,210,130,brass)+
 repeat(49,i=>turn(i*360/49,ring(400,60,6.5,brass,i===0?paper:'#ad8a51')+
   traced('M400 44v5',pale,1.4)+(i%7===0?turn(-180/49,traced('M400 33V83',pale,2)):'')))+
 repeat(7,i=>turn((i*7+3)*360/49,lettering(400,104,i+1,24)))
 const wheat=repeat(2,i=>`<g transform="translate(${i?800:0} 0) scale(${i?-1:1} 1)">`+
  traced('M278 398Q114 316 124 90M269 396Q135 309 120 107',brass,2)+repeat(12,j=>{
   const k=j/12
   return rotated(124+64*k*k,97+j*17,-24*k,
   traced('M0 14Q-23 13 -28 -23Q-7 -21 0 14Z M0 14Q23 13 28 -23Q7 -21 0 14Z',brass,1.2,'url(#hatch)')+
   traced('M-28 -23l-7 -15M28 -23l9 -17',brass))
  })+'</g>')
 const center=ring(400,210,78,brass)+ring(400,210,72,patina)+beam(400,210,91)+
 (v===true?traced('M366 210H434',paper,5):v===false?lettering(400,233,'?',79,paper):ring(400,210,23,paper,'none',3))
 return target(cycle(v),wheat+edge+center+hitBox(204,24,392,372))
}


function houseKey(v){
 const door=engrave(400,299,traced('M-116 0V-131Q-116 -218 0 -278Q116 -218 116 -131V0Z',pale,2,'url(#hatch)')+
  traced('M-99 0V-131Q-99 -208 0 -259Q99 -208 99 -131V0Z',brass,2,'url(#shade)')+
  repeat(2,i=>'<g transform="scale('+(i?1:-1)+' 1)">'+engrave(4,0,traced('M0 -12H86V-136Q86 -201 0 -235Z',brass,1.4,'url(#cross)')+
    traced('M11 -24H74V-71H11ZM11 -84H74V-137H11Z',brass,1.5,'url(#shade)')+
    rosette(43,-109,18)+rosette(43,-47,16))+'</g>')+
  traced('M-143 2H143L161 15H-161ZM-160 16H160L175 26H-175Z',brass,1.2,'url(#shade)')+
  repeat(2,i=>engrave(i?126:-126,0,traced('M-6 0V-158H6V0Z',brass,1.1,'url(#metal)')+rosette(0,-165,12))))
 const key=rotated(v===null?400:v?182:618,206,-34,
  beam(0,0,101)+ring(-55,0,38,pale,'url(#metal)',1.7)+ring(-55,0,29,paper,paper)+
  repeat(4,i=>turn(i*90,ring(-55,-13,12,brass,'none',3),-55,0))+
  traced('M-18 -7H108V32H94V17H82V26H70V7H-18Z',pale,2,'url(#metal)')+
  traced('M-12 -12V12M-5 -12V12M60 -10V10',brass,4))
 const positions=[182,618,400]
 return door+
  traced('M115 362H685',patina)+positions.map((x,i)=>target(i,
    ring(x,362,11,brass,[true,false,null][i]===v?pale:paper,2)+
    (i===2?lettering(x,400,'14',25):'')+hitBox(x-100,48,200,344))).join('')+target(cycle(v),key+(v===null?seal(400,206,null,26):''))
}
function spilled(v){
 const pool=repeat(5,i=>`<ellipse cx="456" cy="341" rx="${110+i*32}" ry="${13+i*8}" stroke="${i%2?patina:brass}" fill="none"/>`)
 const pot=rotated(270,174,110,
   traced('M36 -86Q178 -155 111 -2Q97 33 72 46',brass,18)+traced('M36 -86Q178 -155 111 -2Q97 33 72 46',paper,11)+
   traced('M-36 -108H36Q18 -65 57 -51C150 -15 87 62 39 95L42 108H-42L-39 95C-87 62 -150 -15 -57 -51Q-18 -65 -36 -108Z',pale,2,'url(#shade)')+
   traced('M-86 -32Q0 -13 86 -32Q119 12 68 65Q0 84 -68 65Q-119 12 -86 -32Z',brass,1.4,'url(#cross)')+
   repeat(5,i=>traced(`M${-32-i} ${-81+i*5}h${64+i*2}`,brass,2))+
   traced('M-41 -109H41M-47 109H47',pale,6)+rosette(0,25,36))
 const flow=repeat(10,i=>traced(`M${358+i*3} ${236-i*4}Q${430+i*4} ${251-i*4} ${445+4*i} 341`,i%3?brass:pale,i%3?1.4:2.7))
 return target(cycle(v),pool+pot+flow+beam(461,339,70)+
  ring(616,147,83,patina)+ring(616,147,74,brass)+seal(616,147,v,57)+hitBox(103,44,612,332))
}
function ratio(n){
 const plate=ring(400,208,192,brass,'url(#shade)')+ring(400,208,185,brass,paper)+ring(400,208,143,patina)+
 repeat(60,i=>turn(i*6,ring(400,46,6.5,brass,i<n?pale:paper,1.5)+
   (i%5===0?traced('M400 25V34M400 58V70',brass,2):''),400,208))+
 repeat(5,i=>ring(336+i*32,286,9,brass,i<n-60?pale:paper))+
 ring(400,128,14,'#f4ac77','#b7643e',2)+lettering(400,230,n+' : 1',68)+
 traced('M342 250H458',brass)
 const adjust=repeat(2,i=>engrave(i?668:132,208,
   (i?n<65:n>55)?target(n-55+(i?1:-1),ring(0,0,43,brass,'url(#shade)')+
    traced(i?'M-16 0H16M0 -16V16':'M-16 0H16',pale,2.5)+hitBox(-60,-100,120,200)):
    ring(0,0,43,'#415452')))
 return plate+adjust
}
function matzah(v){
 const loaf=engrave(336,215,ring(0,0,167,brass,'url(#shade)',3)+ring(0,0,157,pale,'url(#hatch)')+
  repeat(17,j=>{
   const y=(j-8)*17,k=Math.floor(Math.sqrt(148*148-y*y)/17)
   return repeat(2*k+1,i=>ring((i-k)*17,y,2.7,brass,paper))
  }))
 const herbs=repeat(5,i=>rotated(496,326,i*19-26,
   traced('M0 0 C-19 -54 -69 -78 -47 -103 Q-80 -162 -42 -163 Q-62 -207 -30 -203 Q-18 -240 0 -242 Q21 -230 30 -202 Q67 -202 44 -163 Q78 -151 47 -108 Q66 -62 0 0Z',brass,1.6,i%2?'#173e36':'#264239')+
   repeat(12,j=>traced(`M-${Math.min(42,15+4*j)} ${-55-j*14}L0 ${-29-j*14}L${Math.min(42,15+4*j)} ${-55-j*14}`,patina))+
   traced('M0 40V-227',pale,1.7)))
 const wrap=repeat(9,i=>traced(`M175 ${194+i*7} Q361 ${144+i*13} 650 ${183+i*5}`,i%2?pale:'#8c6946',4))+
  traced('M390 212Q281 116 302 190Q315 222 394 211Q500 108 472 191Q470 207 390 212L322 307M390 212L435 311',pale,6)+rosette(390,212,14)
 return target(cycle(v),loaf+herbs+(v?wrap:v===null?seal(394,212,null):'')+hitBox(140,32,575,365))
}
function synagogue(n,custom){
 const arch=(x,y,scale)=>group(x,y,scale,traced('M-93 0V-164A93 93 0 0 1 93 -164V0Z',brass,2,'url(#hatch)')+
  traced('M-75 0V-164A75 75 0 0 1 75 -164V0Z',pale,1.8,paper)+
  repeat(2,i=>engrave(i?85:-85,0,traced('M-7 0V-163H7V0Z',brass,1,'url(#metal)')+traced('M-14 -163H14M-17 -4H17',brass,6))))
 const nave=traced('M55 351L193 205H607L745 351Z',patina,1,'url(#shade)')+
 repeat(15,i=>traced(`M${193+i*29} 205L${55+i*49} 351`,patina,.8))+
 repeat(5,i=>arch(168+i*116,220,.62))+arch(400,233,.87)+
 traced('M334 218H466L501 244H299Z',brass,1.8,'url(#shade)')
 const places=repeat(10,i=>{
   const col=i%5, row=i>=5, x=400+(col-2)*(row?127:91),y=row?349:273
   const occupied=i<10-n
   const change=occupied?n:n-2
   const lamp=`<ellipse rx="33" ry="11" fill="${paper}" stroke="${occupied?brass:patina}" stroke-width="2" ${occupied?'':'stroke-dasharray="4 4"'}/>`+
   (occupied?beam(0,-24,53)+traced('M0 0V-50',pale,2)+ring(0,-50,5,pale,pale)+beam(0,-50,25):traced('M-9 0H9M0 -7V7',patina,2))
   return engrave(x,y,change<0||change>4?lamp:target(change,lamp+hitBox(-42,-60,84,77)))
 })
 return nave+places+target(cycle(custom),seal(400,145,custom,39)+hitBox(337,78,126,132),1)
}
function shofar(listener,blower){
 // The listener faces the bell. Reverse the physical arrangement with the controls in Hebrew.
 const horn=traced('M184 34C266 89 265 243 456 225C538 217 539 108 685 115L687 136C554 142 595 272 443 295C291 318 163 239 149 184Z',pale,2,'url(#shade)')+
 repeat(12,i=>{
  const f=i/12
  return traced(`M${181-32*f} ${39+143*f}C${251-73*f} ${90+144*f} ${269-1*f} ${242+80*f} ${456-13*f} ${226+68*f}C${539+55*f} ${218+52*f} ${540+11*f} ${110+32*f} 685 ${116+19*f}`,i===3?pale:'#aa9063',i===3?2:1)
 })+
 ['M206 53Q228 135 168 219','M225 75Q252 156 187 236','M245 103Q267 181 212 253','M268 137Q285 208 246 271','M296 171Q308 231 282 284','M331 200Q343 253 325 294','M373 219Q387 258 378 299','M417 227Q432 258 429 296','M461 225Q483 250 479 286','M500 208Q527 222 521 265','M533 177Q562 185 560 225','M566 147Q593 151 590 185','M603 126Q623 133 622 154','M646 116Q654 126 653 141'].map((d,i)=>traced(d,paper,6-i*.22)+traced(d,brass,2)).join('')+
 rotated(165,110,13,`<ellipse rx="39" ry="81" fill="url(#metal)" stroke="${pale}" stroke-width="2"/><ellipse rx="31" ry="75" fill="${paper}" stroke="${brass}" stroke-width="2"/><ellipse rx="23" ry="67" stroke="${brass}" fill="url(#hatch)"/>`)+
 traced('M672 113l2 27 18-1-2-27Z',pale,1.7,'url(#metal)')+
 repeat(3,i=>traced(`M${98-i*21} ${60-i*10}q${-44-i*7} ${43+i*10} -21 ${86+i*20}`,listener?pale:patina,1.7))
 const frame=horn+traced('M161 223V335H639V162',patina)+rosette(400,335,12)
 const marks=[listener,blower].map((v,i)=>{
  const x=(i===0)===(lang==='en')?161:639
  return target(cycle(v),engrave(x,335,(v?beam(0,0,89):'')+seal(0,0,v,42)+hitBox(-89,-72,178,144)),i)
 }).join('')
 return (lang==='he'?`<g transform="translate(800 0) scale(-1 1)">${frame}</g>`:frame)+marks
}
function vessels(n){
 const water=repeat(7,i=>traced(`M${68+i*15} ${320+i*10}q38 -9 76 0t76 0t76 0t76 0t76 0t76 0t76 0t76 0`,patina))
 return water+repeat(5,i=>{
  const lit=i<n, x=120+i*140, y=83+Math.abs(2-i)*31
  const cup=traced('M-59 0Q-56 118 0 122Q56 118 59 0Z',pale,2,'url(#shade)')+
   traced('M-56 25Q0 47 56 25L51 57Q0 76 -51 57Z',brass,1.4,'url(#cross)')+
   repeat(7,j=>traced(`M${(j-3)*16} ${65+9-Math.abs(3-j)*4} Q${(j-3)*11} 112 0 120`,brass,1.5))+
   traced('M-59 0Q0 26 59 0M-56 18Q0 40 56 18',pale,2)+
   `<ellipse rx="60" ry="12" fill="${paper}" stroke="${pale}" stroke-width="2"/>`+
   traced('M-8 120H8L6 166L43 183H-43L-6 166Z',brass,2,'url(#metal)')+rosette(0,139,13)
  return target(n===i+1?i:i+1,engrave(x,y,
   (lit?beam(0,8,88)+beam(0,168,60):'')+`<g opacity="${lit?1:.36}">${cup}</g>`+
   (lit?ring(0,0,5,pale,pale):traced('M-9 0H9M0 -9V9',patina,2))+
   hitBox(-69,-24,138,230)))
 })
}
function scene(id,choices){
 const [v]=choices
 if(id==='courts')return courtyardEngraving(v)
 const renderPlate={scroll:scrollPlate,coin:claimPlate,scribe:scribePlate,dusk:duskPlate,shofar,vessels,lights:hanukkah,sukkah,needle,omer,key:houseKey,mixture:spilled,ratio,matzah,minyan:synagogue}[id]
 return `<svg class="engraving" viewBox="0 0 800 420" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><defs>${Object.values(engravings).join('')}</defs>${drafting()}${renderPlate(...choices)}</svg>`
}


// The two purposes can be selected independently of one another.
function scrollPlate(study,marriage){
 const parchment=traced('M305 94Q400 114 495 94V312Q400 292 305 312Z',brass,2,'url(#shade)')+
  repeat(2,i=>engrave(305+190*i,0,
   traced('M-4 49h8v307h-8Z M-13 83h26v239h-26Z',brass,1,'url(#metal)')+
   repeat(2,j=>engrave(0,90+j*224,traced('M-23 -8H23V8H-23Z',pale,1,'url(#metal)')+rosette(0,j?36:-36,10)))+
   repeat(19,j=>traced(`M${i?-86:23} ${128+j*8}h${j%6===5?42:63}`,j%6===0?pale:brass,2))))
 const book=engrave(173,187,traced('M-78 -52Q-41 -68 0 -45Q41 -68 78 -52V55Q41 42 0 65Q-41 42 -78 55Z',brass,3,'url(#shade)')+
  traced('M0 -45V65M-82 -46V62Q-40 49 0 72Q40 49 82 62V-46',pale)+
  repeat(10,i=>traced(`M-66 ${-38+i*8}q27 -6 56 6m20 0q29 -12 56 -6`,brass,1.8)))
 const wedding=ring(627,188,65,pale,'none',3)+ring(627,188,57,'url(#metal)','none',12)+
  repeat(32,i=>turn(i*11.25,ring(627,130,2,brass,paper),627,188))+rosette(627,125,13)
 return parchment+target(cycle(study),book+seal(173,291,study,32)+hitBox(82,107,182,220))+
  target(cycle(marriage),wedding+seal(627,291,marriage,32)+hitBox(542,107,170,220),1)
}
function claimPlate(v){
 const support=traced('M320 344L380 322L394 64H406L420 322L480 344Z',brass,2,'url(#hatch)')
 const y=v===null?0:v?25:-25
 const scales=traced(`M190 ${105+y}L400 92L610 ${105-y}L400 110Z`,pale,1,'url(#metal)')+rosette(400,99,18)+
  repeat(2,i=>engrave(i?610:190,105+(i?-y:y),ring(0,0,7,pale,paper)+
   traced('M0 7L-85 147H85L0 7V147M-85 147Q0 240 85 147Z',brass,2,'url(#shade)')+
   traced('M-71 156Q0 216 71 156',pale)+
   (!i&&v===null?lettering(0,125,'?',53):repeat(i||!v?1:3,j=>engrave((j===1?-28:j===2?28:0),j?117:98,
    ring(0,0,29,pale,'url(#metal)')+ring(0,0,24,paper)+lettering(0,9,'פ',29,paper))))))
 return target(cycle(v),support+scales+seal(400,273,v)+hitBox(94,58,612,280))
}
function scribePlate(v){
 const sheet=traced('M215 71H542Q525 230 554 338H227Q205 225 215 71Z',brass,2,'url(#shade)')+
  traced('M219 85H533M232 327H539',patina)+repeat(12,i=>traced(`M${251+i%3*11} ${111+i*16}h${244-i%3*11}`,brass,2))+
  repeat(2,i=>traced(`M${266+100*i} 312q40 -19 60 0t20 -11l-39 17`,pale))
 const feather=traced('M516 242Q494 133 661 38Q660 98 611 139L628 136Q611 172 578 181L596 178Q555 226 516 242Z',pale,2,'url(#hatch)')+
  traced('M490 285Q562 136 645 59',pale,4)
 return target(cycle(v),sheet+feather+seal(525,267,v,47)+hitBox(210,46,450,292))
}
function duskPlate(v){
 const sky=v===null?lettering(550,143,'?',79):v?
  traced('M560 60A55 55 0 1 0 600 151Q522 150 560 60Z',pale,2,'url(#hatch)')+
  repeat(6,i=>rosette(395+i*54,85+(i%3)*29,4)):
  beam(550,117,123)+ring(550,117,43,pale,'url(#hatch)')+repeat(24,i=>turn(i*15,traced('M550 65V49',pale,2),550,117))
 const shoe=traced('M231 102H371Q353 232 497 249Q601 270 571 322H221Q204 280 226 227Z',brass,2,'url(#shade)')+
  traced('M222 305H577L571 325H220Z M232 106H369V129H232Z',pale,1,'url(#cross)')+
  traced('M281 135Q292 279 441 303M290 135Q301 277 458 303',patina,2)+
  repeat(4,i=>engrave(329+i*i*4,149+i*26,ring(-14,0,6,pale,paper)+traced('M-14 0l48 -12m-48 12l56 13',brass,4)))
 return target(cycle(v),sky+shoe+hitBox(205,42,475,295))
}
