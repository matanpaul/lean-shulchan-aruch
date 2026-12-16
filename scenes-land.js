'use strict'
// Vignettes for OC 310:8 through 537:10. Indices refer to each pair's ordered facts.
function landScene(c,v){
 const line=(d,w=1.6,color=brass)=>traced(d,color,w)
 const edge=(d,fill='shade',color=brass)=>traced(d,color,1.8,`url(#${fill})`)
 const metal=d=>edge(d,'metal',pale)
 const fine=d=>line(d,1,patina)
 const oval=(x,y,a,b,fill=paper,stroke=brass)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" stroke="${stroke}" fill="${fill}" stroke-width="1.6"/>`
 const lit=(x,y,r=36)=>beam(x,y,r)+ring(x,y,4,pale,pale)
 const faint=(show,body)=>show?body:`<g opacity=".32">${body}</g>`
 const place=(i,x,y,w,h,body)=>hot(i,body+hitBox(x,y,w,h))
 const pair=f=>f(0)+`<g transform="translate(800 0) scale(-1 1)">${f(1)}</g>`
 const grass=(x,y,s)=>group(x,y,s,line('M0 0Q-3 -24 -18 -33Q-5 -31 1 -19Q-1 -37 7 -50L6 -14Q15 -28 24 -26L5 0',1.3,patina))
 const ripples=(x,y,n,w)=>repeat(n,i=>fine(`M${x+(i%2)*17} ${y+9*i}q12 -6 24 0${'t24 0'.repeat(w-1)}`))
 const stalk=(x,y,a,s=1)=>group(x,y,s,rotated(0,0,a,line('M0 5V-155')+
  repeat(6,j=>engrave(0,-61-j*14,edge('M0 0Q-21 -4 -20 -25Q-1 -21 0 0Q2 -21 20 -25Q21 -4 0 0Z','hatch')+
  line('M-20 -25l-5 -13M20 -25l5 -13',1)))))
 const windowpane=(x,y,s=1)=>group(x,y,s,edge('M-35 0V-65Q-35 -102 0 -114Q35 -102 35 -65V0Z')+
  edge('M-28 -7V-65Q-28 -93 0 -106Q28 -93 28 -65V-7Z','cross')+line('M0 -7V-105M-28 -65H28',3))
 const drop=(x,y,s)=>group(x,y,s,edge('M0 -25Q-19 3 -15 9A16 16 0 0 0 15 9Q19 3 0 -25Z')+lit(-4,7,20))
 switch(c.id){
 case '310-8-9-15':{
  const coals=repeat(7,i=>engrave(174+44*i,158-19*Math.sin(i/2),edge('M-29 12L-18 -18L9 -26L32 -5L17 16Z','hatch')+lit(8,0,33)))
  const brazier=line('M156 160Q54 105 83 174Q96 210 161 211M469 160Q590 106 547 184Q512 214 463 211',7)+
   metal('M184 257L166 327H211L221 267ZM414 268L426 327H469L448 251Z')+
   edge('M124 157Q133 302 316 302Q494 302 504 157Z')+
   edge('M142 211Q309 263 486 211L455 259Q316 296 175 259Z','cross')+
   oval(314,157,190,38)+coals+repeat(5,i=>flame(188+62*i,158,1.35+Math.sin(i*.85)*.8))+
   metal('M119 153Q309 227 509 153V174Q313 244 119 174Z')+rosette(314,253,32)
  const hearth=edge('M121 292H636L767 360H45Z')+edge('M153 310H620L706 349H91Z','hatch')
  const ashes=repeat(15,i=>engrave(533+(i*37)%151,309+(i*19)%34,edge('M-14 7L-5 -9L12 -6L15 5Z')+lit(0,0,21)))
  return hearth+place(6,89,59,411,226,turn(v[6]?10:0,brazier,312,243))+
   place(5,510,208,216,159,oval(614,329,108,26)+fine('M535 326H692M547 339H677')+
    (v[5]?ashes+repeat(4,i=>ring(537+i*23,205+i*26,7,brass,'url(#shade)')):rosette(612,294,25)))
 }
 case '316-2-1-2':{
  const hills=fine('M30 254Q232 108 415 215T770 209M36 274Q170 121 386 226T758 250')+
   repeat(15,i=>grass(65+i*47,350-14*Math.cos(i),.55+(i%4)*.2))
  const pose=v[3]&&!v[1]
  const legs=pose?'M334 219L232 301L116 342L113 330L209 285L279 202ZM443 197L556 225L680 179L683 190L558 253L438 237Z':
   'M315 224L286 291L296 347H277L261 283L282 210ZM428 220L469 262L449 347H428L443 271L399 232Z'
  const body=engrave(0,pose?-10:0,engrave(-36,-6,edge(legs,'hatch'))+edge(legs)+
   edge('M247 179Q200 169 187 121Q230 131 257 155Q284 123 365 144C456 173 455 133 518 93L571 139Q531 157 512 218Q476 257 372 227L331 229Q300 268 241 234Q223 206 247 179Z')+
   edge('M246 186Q305 146 376 199Q277 176 246 226Z','hatch')+
   repeat(12,i=>ring(295+14*i,167+(i%3)*11,2.3,brass,pale))+
   line('M391 216Q458 242 482 204L530 130',2,pale))
  const head=turn(v[1]?34:0,line('M550 103Q486 96 450 34M498 82Q445 84 408 51M469 70L469 30M508 89Q524 57 499 26M561 104Q569 65 547 34M566 72L590 42',4)+
   edge('M528 112Q465 115 459 82Q500 76 531 102L573 95L636 118L626 140L562 144L541 152Z')+
   line('M473 90L509 102M596 134L622 131')+oval(630,123,8,6)+
   (v[1]?line('M551 116q8 10 18 0',3):ring(563,116,7,pale,paper)+ring(565,114,2,pale,pale)),528,122)
  // A trail is still visible when the deer can escape but is currently asleep.
  const trail=v[1]&&v[3]?repeat(5,i=>rotated(591+i*38,302-i*16,48,
   edge('M-1 -11Q-15 5 -4 10ZM1 -11Q15 5 4 10Z','metal')+lit(0,0,23))):''
  return hills+trail+(pose?repeat(5,i=>line(`M${46+18*i} ${181+i*15}h92`,1.7,patina))+beam(205,202,86):'')+
   place(3,185,158,318,161,body)+place(1,483,33,202,132,head)
 }
 case '326-3-7-8':{
  const pool=edge('M38 200H547V346H38Z')+ripples(48,216,14,19)+repeat(11,i=>flame(72+44*i,348,.72))
  const pipe=metal('M21 103H167V238H523V103H713V175H679V135H555V272H135V135H21Z')+
   line('M23 119H151V255H540V118H696V172',14,paper)+
   (v[0]?line('M23 119H151V255H540V118H696V173',5,pale)+beam(341,252,70):'')
  const joint=engrave(354,254,metal('M-41 -25H41V25H-41Z')+repeat(5,i=>line(`M${i*16-32} -22v44`))+
    (v[3]?rosette(0,0,29):line('M-13 -29L7 -6L-1 6L15 28',10,paper)+drop(5,45,.65)))
  return pool+repeat(6,i=>fine(`M${204+i*49} 185q-26 -22 0 -46t0 -49t0 -49`))+
   edge('M603 285H768Q758 339 685 339Q612 339 603 285Z','cross')+metal('M589 278H774V288H589Z')+
   place(0,584,69,179,205,pipe+(v[0]?drop(693,209,.77)+drop(683,248,.46):''))+
   place(3,238,197,222,122,joint)
 }
 case '334-25-1-2':{
  const house=edge('M248 355V172L400 91L552 172V355Z')+edge('M207 171L400 59L593 171L578 189L400 90L222 189Z','hatch')+
   repeat(8,i=>fine(`M252 ${208+i*19}h296`))+windowpane(308,297,.91)+windowpane(491,297,.91)+
   metal('M237 337H563V354H237Z')+repeat(7,i=>flame(293+i*35,327,1.2+Math.sin(i*.53)*1.82))
  const pail=edge('M-61 -36H61L44 58H-44Z')+repeat(7,i=>line(`M${(i-3)*16} -33L${(i-3)*12} 53`,1,pale))+
   metal('M-57 -12H57L55 -4H-55ZM-48 32H48V41H-48Z')+
   oval(0,-36,61,12)+line('M-56 -29Q-28 -126 16 -96Q53 -76 56 -29',3)
  return house+place(1,320,20,160,168,rosette(400,128,56)+ring(400,128,40,pale,paper)+
   (v[1]?lettering(400,150,'?',68):line('M378 127l16 15 25-34',4,pale)))+
   place(0,53,175,190,185,faint(v[0],rotated(145,269,v[0]?31:0,pail))+(v[0]?drop(229,313,.72):''))+
   place(2,558,193,174,154,faint(v[2],group(637,285,.72,rotated(0,0,v[2]?-31:0,pail)))+(v[2]?drop(570,317,.54):''))
 }
 case '357-1-3-16':{
  const street=edge('M25 226L133 160L319 339L177 393Z','hatch')+line('M47 222L202 379M115 182L272 355',4)
  const court=edge('M204 143L409 71L618 143V251L410 335L204 251Z')+
    edge('M204 143L409 216L618 143L410 65Z','cross')+
    pair(()=>line('M204 152L400 224M204 244L400 318M204 165L400 236',1.4)+
      repeat(5,i=>fine(`M${224+i*39} ${173+i*14}v77`)))+windowpane(408,158,.99)
  const exit=i=>engrave(296,273,edge('M-45 4V-38Q-34 -97 5 -91Q45 -85 46 -47V36Z','metal')+
    traced('M-33 6V-38Q-29 -89 4 -78Q35 -76 35 -43V29Z',brass,1.5,paper)+
    (v[i]?beam(-10,-12,61)+repeat(5,j=>line(`M${21-j*9} ${-12-j*3}q-48 4 -56 39t-45 41`,2,pale))+oval(-87,76,56,10,'none'):
    edge('M-32 -47L35 -22V31L-32 6Z','cross')))
  return street+repeat(10,i=>grass(588+17*i,359-(i%3)*26,1.6))+
    court+place(5,166,185,183,184,exit(5))+
    place(7,451,185,183,184,'<g transform="translate(800 0) scale(-1 1)">'+exit(7)+'</g>')
 }
 case '358-9-1-2':{
  const olive=(x,y,s)=>group(x,y,s,edge('M-26 0Q8 -48 -45 -130L-5 -98L20 -151L15 -104L54 -147Q5 -81 22 0Z')+
   repeat(12,i=>rotated(1,-122,i*30,edge('M0 0Q-71 -50 0 -88Q63 -51 0 0Z','shade')+
    line('M0 0V-79M0 -28L15 -55M0 -41L-11 -61')))+
   repeat(7,i=>rotated(0,-122,i*51,ring(0,-57,6,pale,'url(#metal)')))+rosette(0,-122,24))
  const fence=repeat(25,i=>engrave(67+27*i,294,edge('M-7 53V-19L0 -29L7 -19V53Z','metal')))+line('M57 294H731M57 320H731',4)
  const crop=(n,x,y)=>repeat(n,i=>stalk(x+24*i,y,(-1)**i*9,.42))
  return faint(v[1],fence)+place(2,104,57,583,178,olive(388,283,1.19)+faint(v[2],olive(196,314,1.09)+olive(587,313,1.08)))+
    place(3,175,238,422,82,faint(v[3],crop(5,246,310)+crop(5,437,310)))+
    place(4,62,318,673,71,faint(v[4],crop(26,95,374)))
 }
 case '500-3-1-3':{
  const bar=metal('M61 51H738V76H61Z')+repeat(13,i=>rosette(79+i*53,63,11))
  const cut=edge('M-26 -89Q-76 -82 -91 -32C-115 22 -122 103 -42 126C59 159 130 86 91 23Q37 -12 32 -71Q16 -102 -26 -89Z')+
   repeat(7,i=>fine(`M${-24-i*8} ${-76+i*7}Q${-41-i*16} ${51+i*10} ${58-i*9} ${93+i*4}`))+
   edge('M-43 -24Q8 42 81 50Q97 82 50 100Q-43 74 -43 -24Z','hatch')
  const hook=line('M0 -169V-101Q1 -42 35 -63Q55 -81 37 -106',6,pale)
  const tag=rotated(-90,49,-19,edge('M-33 -36L0 -59L33 -36V49H-33Z','cross')+rosette(0,6,25))
  return bar+place(1,575,22,158,98,engrave(629,107,faint(v[1],repeat(3,i=>engrave(i*32,0,metal('M-9 -54H9V-12H-9Z')+rosette(0,0,17))))))+
    engrave(283,218,cut+place(0,-74,-138,142,116,v[0]?ring(0,-54,17,pale,paper)+hook:line('M0 -153V-99',5)))+
    engrave(532,203,cut+hook)+
    place(2,105,205,165,164,faint(v[2],line('M280 160L192 218')+engrave(283,218,tag)))+
    place(3,481,200,167,146,faint(v[3],rotated(543,260,14,edge('M-40 -42H40V42H-40Z','hatch')+rosette(0,0,31)+lit(0,0))))
 }
 case '537-8-1-2':{
  const fish=(x,y,s)=>group(x,y,s,edge('M-108 0Q-25 -73 71 -6L104 -32Q93 -2 104 31L72 9Q-15 76 -108 0Z')+
   edge('M-28 -35Q-15 -63 30 -54L9 -31Z','hatch')+line('M-63 -25Q-47 0 -66 24M-105 1L-88 5')+
   repeat(7,i=>line(`M${-49+i*13} ${-27+2*i}q21 ${27-2*i} 0 ${54-4*i}`))+lit(-79,-5,24))
  const channel=ripples(55,199,17,28)+line('M42 183H754M42 357H754',2)+
    repeat(3,i=>line(`M92 ${215+43*i}h91l-12-8m12 8-12 8`,2,patina))
  const grate=metal('M-15 -124H15V66H-15Z')+rosette(0,-115,24)+line('M-11 -74L11 -45M-11 -15L11 15',2,paper)
  const field=repeat(12,i=>stalk(237+i*29,172,(-1)**i*10,.8))
  return channel+place(0,199,35,365,140,faint(v[0],field)+(v[0]?drop(171,128,.92)+drop(619,128,.92):''))+
    place(3,641,110,102,245,pair(()=>engrave(96,v[3]?188:276,grate)))+
    place(1,199,194,401,153,faint(v[1],fish(343,267,1.16)+fish(541,304,.62)+fish(539,229,.54)))
 }
 case '537-9-1-2':{
  const ground=v[3]?'M58 326H744':'M58 326Q78 240 167 288T287 326H496Q532 309 600 289T744 326'
  const soil=edge(ground+'L720 360H87Z','hatch')+line(ground,3,pale)
  const furrows=repeat(9,i=>line(`M${238+i*40} 197L${97+i*73} 321`,2,patina))
  const wheel=ring(0,0,52,pale,paper)+repeat(10,i=>rotated(0,0,36*i,line('M0 0V-51',3)))+rosette(0,0,14)
  const plough=engrave(566,263,wheel+line('M-102 -89L112 16M73 -1L65 -98L92 -116',7)+edge('M74 -24H149L94 54H52Z','cross'))
  const sheaf=repeat(9,i=>stalk(263+i*12,300,(i-4)*4,1.27))+
   metal('M210 202H404L397 225H221Z')+rosette(305,214,26)
  return faint(v[0],furrows)+place(3,56,310,682,65,soil)+
   place(0,469,143,275,166,faint(v[0],plough))+
   place(2,125,53,309,232,faint(v[2],sheaf))+
   place(1,553,17,148,99,faint(v[1],ring(628,74,48,brass)+lit(628,74,73)+line('M628 38V74L660 64',4,pale)))
 }
 case '537-10-1-2':{
  const timber=(x,y,s)=>group(x,y,s,edge('M0 -28L192 -89Q245 -87 216 -46L12 26Z')+
    repeat(5,i=>line(`M29 ${-29+i*10}l174 -52`,1))+oval(0,0,33,28,'url(#shade)')+
    repeat(4,i=>oval(1,-1,6+i*7,4+i*6,'none'))+line('M-18 -21L-10 -6M7 4L29 12'))
  const pile=repeat(3,i=>timber(258+i*71,295,.99))+timber(295,246,1)+timber(366,246,1)+timber(333,194,1)
  const brush=repeat(10,i=>rotated(90+i*64,359+(i%2)*14,17-(i%3)*19,line('M-30 -9L35 -4M1 -7L18 -23M-15 -9L-27 9',3)))
  const bough=pair(()=>line('M44 305Q108 206 70 51M98 205L156 127L167 66M159 110L228 74M79 124L43 77',5)+
   repeat(6,i=>rotated(79+i*29,74+Math.sin(i)*26,19*i,edge('M0 0Q-38 -17 -9 -48Q14 -35 0 0Z','hatch'))))
  return bough+place(0,44,98,153,231,faint(v[0],repeat(6,i=>fine(`M${194+i*74} 180L${88+i*116} 334`))))+
    place(2,211,132,392,195,faint(v[2],pile))+
    place(3,65,329,664,70,faint(v[3],brush))
 }
 default: throw Error('No land scene for '+c.id)
 }
}
