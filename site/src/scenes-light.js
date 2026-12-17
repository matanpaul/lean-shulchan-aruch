'use strict'
// Small object studies. A hot region always controls a single fact, so that
// the user can keep two intentions or two dates active at the same time.
function lightScene(c,v){
 const line=(d,w=1.6,color=brass)=>traced(d,color,w)
 const fill=(d,texture='shade',w=1.9)=>traced(d,pale,w,'url(#'+texture+')')
 const gold=d=>fill(d,'metal',1.3)
 const hatch=d=>fill(d,'hatch',1.1)
 const dark=d=>traced(d,brass,1.5,paper)
 const dim=(lit,d)=>lit?d:`<g opacity=".37">${d}</g>`
 const mirror=d=>`<g transform="scale(-1 1)">${d}</g>`
 const oval=(x,y,rx,ry,color=brass,bg='none')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" stroke="${color}" stroke-width="1.6" fill="${bg}"/>`
 const spark=(x,y,r=1)=>group(x,y,r,beam(0,0,36)+traced('M0 -16L3 -3L16 0L3 3L0 16L-3 3L-16 0L-3 -3Z',pale,1,pale))
 const gust=(x,y,n)=>repeat(n,i=>line(`M${x+i*36} ${y}q-13 -20 0 -35t0 -41`,2,patina))
 const rays=(x,y,n,r,a=360)=>repeat(n,i=>rotated(x,y,a*(i-(n-1)/2)/n,line(`M0 -${r}v-${i%3?8:22}`,1.4)))
 const moon=(x,y,i)=>hot(i,engrave(x,y,dim(v[i],
  fill('M16 -53A57 57 0 1 0 56 19Q-34 32 16 -53Z','hatch')+
  line('M-1 -38Q-42 27 36 34',2)+spark(31,-17)+spark(66,-51,.57)+spark(-58,35,.45))+
  hitBox(-68,-64,136,132)))
 const stars=(x,y,i)=>hot(i,engrave(x,y,dim(v[i],line('M-64 -7L-15 -41L40 17',1,patina)+
  spark(-64,-7,1.3)+spark(-15,-41,1.65)+spark(40,17,1.4)+spark(-16,35,.4)+spark(54,-55,.5))+
  hitBox(-86,-72,162,132)))
 const loaf=(x,y,s,seeded)=>group(x,y,s,
  fill('M-201 4C-187 -65 186 -63 201 -5Q202 30 171 37C101 56 -189 70 -201 4Z')+
  repeat(8,i=>group(-145+i*42,0,1-.024*(i-3.5)**2,rotated(0,0,i%2?-36:36,
   fill('M-20 -49C-50 -26 -29 27 11 55Q50 23 28 -19Q12 -58 -20 -49Z',seeded?'shade':'hatch')+
   line('M-23 -39Q-37 0 8 44M-18 -41Q-29 -1 10 40',1.2)+
   (seeded?repeat(9,j=>oval((j%3-1)*9+Math.floor(j/3)*5,Math.floor(j/3)*14-21+4*(j%2),1.5,3,pale,brass)):'')))))
 const lantern=(x,y,s,lit)=>group(x,y,s,line('M0 -109V-80',3)+rosette(0,-91,12)+
  gold('M-52 -45Q-8 -62 -9 -81H9Q12 -66 52 -45V-37H-52Z')+
  dark('M-43 -36H43L34 50H-34Z')+line('M-24 -36L-19 48M24 -36L19 48',2)+
  (lit?flame(0,29,1.11)+beam(0,0,108):line('M0 32V18',3))+
  gold('M-44 50H44L30 66L5 81H-5L-30 66Z')+line('M-39 -27H39M-32 39H32')+rosette(0,75,12))
 const wax=(x,y,s,lit)=>group(x,y,s,
  gold('M-42 90L-13 78L-7 59V26H7V59L13 78L42 90ZM-32 21H32L26 31H-26Z')+
  fill('M-17 20V-105Q1 -98 17 -105V20Z')+
  repeat(6,j=>line(`M-16 ${j*17-85}l33 13m-33 -8l33 13`,1.2))+
  rosette(0,57,13)+line('M0 -101v-14',3)+(lit?flame(0,-114,1.2):''))
 switch(c.id){
 case '257-1-4-6':{
  // The level exposed inside the pot records reduction, separate from the heat source.
  const y=v[2]?229:171
  const handle=line('M-145 169C-307 99 -207 255 -150 240',13)+line('M-145 169C-307 99 -207 255 -150 240',8,paper)
  const body=engrave(385,0,handle+mirror(handle)+fill('M-161 149Q-193 280 -106 327H106Q191 279 161 149Z')+
   gold('M-182 138Q0 113 182 138V156Q0 185 -182 156Z')+
   line('M-131 170Q-147 234 -101 296M-119 172Q-131 236 -92 302',1))
  const gauge=engrave(659,226,fill('M-17 -110Q0 -136 17 -110V42A39 39 0 1 1-17 42Z')+
   ring(0,77,28,pale,'url(#hatch)')+line('M0 73V-96',5,patina)+
   repeat(11,i=>line(`M22 ${24-i*13}h${i%5?10:24}`))+
   (v[3]?line('M-32 -39H45',3,pale)+spark(-1,-39):line('M-36 -15l19 -34 24 36 25 -50',3,pale)))
  return body+hot(2,dark('M301 163H510Q510 255 465 303H328Q297 250 301 163Z')+
   fill(`M312 ${y}q44 -12 91 0t94 0L464 293H332Z`,'hatch')+
   repeat(5,i=>line(`M322 ${183+i*20}h${i%2?9:19}`,2))+
   (v[2]?gust(365,213,3):'')+hitBox(294,160,218,137))+
   hot(0,(v[0]?fill('M170 180L290 191L318 308H473L526 188L590 172L566 318L520 352H237L195 324Z','cross')+
   gold('M187 289Q218 341 384 329Q555 342 583 274L559 330Q410 396 221 335Z'):
   line('M169 342Q375 360 587 342',4))+hitBox(171,195,112,147)+hitBox(523,181,62,156)+hitBox(272,307,230,51))+
   hot(1,engrave(380,v[1]?109:82,gold('M-177 0Q0 -78 177 0L173 11H-173Z')+rosette(0,-45,19)+
    line('M-110 -5Q0 -42 110 -5'))+(v[1]?gust(221,128,2)+gust(527,128,2):'')+hitBox(202,29,355,101))+
   hot(3,gauge+hitBox(618,98,99,249))
 }
 case '264-2-3-4':{
  // An oil lamp in profile, with a separate wick and luminous fan.
  const head=v[2]?[554,145]:[617,204],s=v[1]?2.07:.9
  const wickPath=v[2]?'M491 259Q551 226 554 145':'M491 259Q522 186 617 204'
  return hot(0,line('M235 257C123 118 2 321 218 318',22)+line('M235 257C123 118 2 321 218 318',15,paper)+
   rosette(138,245,25)+fill('M165 217C344 242 379 319 560 211Q447 365 309 347Q172 343 165 217Z')+
   fill('M177 264Q313 321 483 270L435 311Q300 348 202 299Z','cross')+
   gold('M165 217Q345 276 560 211L526 241Q317 304 168 233ZM258 344H383L403 361H233Z')+
   rosette(308,302,33)+(v[0]?repeat(10,i=>line(`M${389+i*12} ${254-i*2}l7 -15`,5,pale)):'')+hitBox(120,240,348,125))+
   hot(2,line(wickPath,v[0]?22:9,pale)+line(wickPath,5,paper)+hitBox(484,181,158,70))+
   hot(1,flame(...head,s)+rays(head[0],head[1]-33*s,29,40*s,260)+hitBox(head[0]-98,20,195,154))
 }
 case '264-2-1-4':{
  // A bobbin feeds a twisting cord. Without the brace the upper length bends.
  const curl=v[2]?0:96
  const tip=502+curl
  return hot(0,rotated(198,223,-18,gold('M-110 -91H110V-67H-110ZM-110 78H110V102H-110Z')+
   fill('M-88 -66H88V78H-88Z')+
   repeat(21,i=>line(`M-87 ${i*6-66}q90 28 174 7`,i%4?1:2,pale))+
   gold('M-20 -113H20V-93H-20ZM-20 103H20V123H-20Z'))+
   line(v[0]?'M283 240Q325 359 496 257':'M283 240Q332 370 430 323',5)+hitBox(85,102,232,241))+
   hot(2,repeat(22,i=>{
    const x=502+curl*(i/21)**3
    return engrave(x,327-i*10,rotated(0,0,i%2?32:-32,fill('M-26 -9C-22 -22 25 -14 26 0Q27 15 -26 9Z',v[0]?'metal':'shade')))
   })+fill('M348 305H686L648 364H383Z','cross')+gold('M358 310H673L666 322H366Z')+hitBox(450,146,189,192))+
   hot(1,flame(tip,102,v[1]?1.6:.75)+rays(tip,67,16,v[1]?65:34,230)+hitBox(tip-81,14,162,119))
 }
 case '274-1-4-5':{
  const top=v[3]
  return hot(0,wax(114,246,.8,v[0])+hitBox(57,90,112,226))+
   hot(1,dim(v[1],ring(400,66,28,pale,'url(#hatch)')+rays(400,66,24,34)+beam(400,66,68))+hitBox(326,12,147,103))+
   moon(669,102,2)+hot(3,fill('M185 236H615L706 332L644 378H156L94 332Z')+
   fill('M101 328Q390 349 698 328L667 351Q412 375 130 351Z','cross')+
   rotated(400,274,-5,loaf(0,0,1,!top))+rotated(400,181,6,loaf(0,0,.97,top))+
   line('M648 205q65 42 0 86m1 -18 -1 18 20 -3M153 235q-41 -33 8 -72m-20 1 20 -1 -1 17',2,pale)+hitBox(182,116,423,233))
 }
 case '276-1-1-4':{
  // Two desks share a single suspended lamp.
  const volume=(x,i,a)=>hot(i,rotated(x,292,a,
   dim(v[i],gold('M-145 -36L0 -54L145 -36L149 70L0 83L-149 70Z')+
   repeat(2,j=>`<g transform="scale(${j?-1:1} 1)">`+
    fill('M0 -34Q42 -78 126 -43L137 58Q49 34 0 75Z')+
    repeat(9,n=>line(`M13 ${n*10-31}q27 -21 ${n%4?102:76} -8`,1.6,v[5]?pale:patina))+'</g>')+
    line('M-3 -33V77M3 -33V77',2)+rosette(0,7,16))+
    hitBox(-137,-59,272,137)))
  return line('M400 16V98',3)+
   (v[5]?traced('M389 153L60 326H740L411 153Z','#f9de9966',1.7,'#f9de9912')+
    repeat(12,i=>line(`M400 166L${108+53*i} 282`,1,'#f9de9966')):beam(400,208,84))+
   volume(220,6,6)+volume(580,1,-6)+
   hot(5,lantern(400,133,1.2,true)+hitBox(304,25,190,181))
 }
 case '276-1-1-7':{
  // A cutaway of adjacent interiors. The shutter between them controls the light.
  const room=(x,i)=>hot(i,engrave(x,338,
   fill('M-163 0V-122Q-163 -185 0 -238Q163 -185 163 -122V0Z')+
   dark('M-140 0V-120Q-140 -180 0 -216Q140 -180 140 -120V0Z')+
   repeat(2,j=>engrave(j?148:-148,0,gold('M-9 -127H9V0H-9ZM-18 -127H18V-115H-18Z')+rosette(0,-131,16)))+
   dim(v[i],rosette(0,-167,33)+fill('M-107 -55H95L116 -25H-120Z','cross')+
    line('M-95 -22V0M88 -22V0',6)+gold('M-49 -80H49Q43 -53 0 -52Q-32 -52 -49 -80Z')+beam(0,-87,66))+
   hitBox(-117,-184,226,181)))
  return fill('M38 338H762L781 363H19Z','cross')+
   room(216,6)+room(584,1)+
   hot(5,line('M400 38Q320 58 205 42L55 119M400 38Q480 58 595 42L745 119',4)+
   rosette(400,42,23)+
   (v[5]?traced('M394 155L197 271L290 307L400 204L510 307L603 271L406 155Z','#fad29399',1,'#ffd99826')+
    beam(400,184,142):fill('M360 75H440V337H360Z','cross'))+wax(400,250,.92,true)+hitBox(344,53,112,283))
 }
 case '298-6-1-3':{
  // Touch either flame to trace the corresponding direction of transfer.
  const arc=(a,from,to,y,bend)=>dim(v[a],line(`M${from} ${y}Q411 ${bend} ${to} ${y}`,2,pale)+
   rotated(to,y,a===2?25:204,gold('M0 0L-28 -10L-18 0L-28 10Z'))+spark(411,(y+bend)/2))
  return stars(198,92,0)+moon(626,103,4)+
   fill('M133 338H662L690 356H106Z','cross')+
   hot(2,arc(2,308,508,158,36)+rotated(265,237,-8,wax(0,0,1.03,v[2]))+hitBox(196,143,135,193)+hitBox(327,62,158,87))+
   hot(1,arc(1,505,319,217,322)+rotated(558,242,9,wax(0,0,1.01,v[1]))+hitBox(512,162,118,168)+hitBox(340,225,140,83))+
   rosette(409,177,21)
 }
 case '298-8-1-2':{
  const rock=fill('M-205 48L-193 -34L-72 -87L18 -36L27 31L-36 75L-131 68Z')+
   hatch('M-194 -34L-107 5L-68 70L-139 66L-205 48Z')+line('M-107 5L-75 -16L-72 -87M-75 -16L27 31M-72 -87L-1 5L18 -36M-1 5L-36 75')
  return line('M28 319L123 211L277 315L557 304L655 185L772 312M655 185L693 281L772 312M123 211L103 274L58 295',1,patina)+
   moon(162,104,2)+stars(610,119,1)+
   hot(0,engrave(v[0]?364:305,277,rock)+engrave(v[0]?436:517,288,mirror(rock))+
    (v[0]?engrave(400,232,beam(0,-48,144)+repeat(35,i=>rotated(0,0,(i-17)*4,
     line(`M0 -${44+i%5*9}v-${23+i*13%77}`,i%4?1:2,pale)+(i%3?'':spark(0,-133-i%5*16,.55))))+
     flame(0,0,1.55)):line('M308 284Q395 263 486 284',1.6,patina))+
    hitBox(276,118,264,233))
 }
 case '298-11-2-5':{
  const arch=(x,y,s)=>group(x,y,s,
   fill('M-139 156V-5Q-139 -118 0 -160Q139 -118 139 -5V156Z')+
   dark('M-113 156V-5Q-113 -104 0 -134Q113 -104 113 -5V156Z')+
   line('M-128 156V-5Q-128 -111 0 -147Q128 -111 128 -5V156',1)+
   repeat(2,i=>engrave(i?124:-124,0,gold('M-10 151V-1H10V151ZM-16 151V139H16V151ZM-16 -6H16V13H-16Z')+rosette(0,-12,14))))
  return arch(400,192,1.04)+arch(146,240,.72)+arch(654,240,.72)+line('M33 356H767',4)+
   hot(1,dim(v[1],fill('M89 296V235Q146 182 203 235V296Z','cross')+
    rosette(146,244,25)+gold('M82 296H210V312H82ZM93 312V347H108V312ZM184 312V347H199V312Z'))+hitBox(80,196,133,152))+
   moon(647,227,3)+
   hot(4,line('M400 48V127',2)+
    (v[4]?traced('M400 181L262 308H538Z','#ffdfac91',1,'#ffcc7726')+beam(400,280,106):'')+
    lantern(400,159,.85,v[0])+hitBox(309,91,181,143))+
   hot(2,fill('M262 286H538L581 324H219Z','cross')+
    gold('M246 322V358H266V322ZM535 322V358H555V322ZM219 322H581V332H219Z')+
    dim(v[2],loaf(387,280,.41,true)+oval(389,305,104,10)+gold('M484 248H517Q518 272 505 275V293H497V275Q483 270 484 248Z'))+
    hitBox(240,241,326,117))
 }
 case '624-5-1-6':{
  // The resting light stands beside the bed. The second halo isolates the
  // increase in the flame after transfer.
  const canopy=fill('M60 107Q169 9 312 78L396 115Z','cross')+
   gold('M61 109H75V335H61ZM320 107H333V323H320Z')+
   fill('M75 111H194Q177 170 106 209L162 275H79Z','hatch')+
   line('M100 115Q104 161 93 216L130 268M154 115Q141 181 94 212',3)+rosette(105,211,17)
  return hot(4,dim(v[4],canopy+fill('M68 286L330 257L405 312L68 335Z')+
    gold('M58 322H410V339H58ZM64 338V364H83V338ZM371 338V364H390V338Z')+
    oval(162,278,64,19,pale,'url(#shade)')+line('M216 287L246 319M225 287L256 319',2))+
    hitBox(60,78,261,266))+
   hot(2,fill('M386 287H516L536 308H366Z','cross')+line('M385 309V355M511 309V355',7)+
    wax(451,224,.72,v[2])+hitBox(384,85,115,223))+
   hot(0,dim(v[0],line('M495 130Q555 57 617 128M596 126L617 128L614 109',2,pale)+
    spark(557,95,.8))+hitBox(497,49,107,130))+
   hot(1,gold('M568 309Q644 381 720 309L679 292H609Z')+
    fill('M574 306Q648 338 714 306L694 348H595Z','cross')+
    line('M644 307V241',6)+flame(644,253,v[1]?2.05:.8)+
    (v[1]?rays(644,199,24,75,235)+beam(644,199,116):'')+hitBox(571,147,149,207))
 }
 default:throw Error('Unknown light scene '+c.id)
 }
}
