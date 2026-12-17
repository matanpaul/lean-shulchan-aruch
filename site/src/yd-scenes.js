'use strict'

// Engravings for the two rounds of Yoreh De'ah commentary research.
// Resolve named details against the actual fact list. Ordering differs between
// findings even in the same seif, especially in the nine questions of 246:14.
function ydArt(id,keys){
 const marks={},parts=[]
 const fixed=fn=>parts.push(fn)
 function object(prefix,x,y,fn){
  const matches=keys.map((k,i)=>k.startsWith(prefix)?i:-1).filter(i=>i>=0)
  if(matches.length!==1)throw Error(id+' expected one fact for '+prefix)
  const i=matches[0]
  marks[i]=[x,y]
  parts.push(v=>hot(i,fn(v[i])))
 }
 const art={marks,draw:v=>parts.map(f=>f(v)).join('')}
 const line=(d,w=1.6,c=brass)=>traced(d,c,w)
 const shadow=(d,w=2)=>traced(d,pale,w,'url(#shade)')
 const gold=d=>traced(d,pale,1.25,'url(#metal)')
 const hatch=d=>traced(d,brass,1.3,'url(#hatch)')
 const mesh=d=>traced(d,brass,1.3,'url(#cross)')
 const ink=d=>traced(d,brass,1.5,paper)
 const ocean=d=>traced(d,'#adbfa7',1.7,'#204347')
 const oval=(x,y,w,h,c=brass,fill='none')=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" stroke="${c}" stroke-width="1.6" fill="${fill}"/>`
 const cast=(x,y,w)=>oval(x,y,w,9,patina,'#112126')
 const dim=(on,body)=>on?body:`<g opacity=".43">${body}</g>`
 const flip=body=>`<g transform="scale(-1 1)">${body}</g>`
 const pair=body=>body+flip(body)
 const star=(x,y,r=1)=>group(x,y,r,beam(0,0,40)+traced('M0 -16L3 -3L16 0L3 3L0 16L-3 3L-16 0L-3 -3Z',pale,1,pale))
 const ticks=(r,n)=>repeat(n,i=>rotated(0,0,i*360/n,line(`M0 -${r}v${i%5?6:13}`,1.45,i%5?patina:pale)))
 const leaf=(x,y,s,a)=>group(x,y,s,rotated(0,0,a,shadow('M0 0Q-31 -44 0 -93Q31 -44 0 0Z')+line('M0 0V-81M0 -28L11 -46M0 -44L-10 -61M0 -53L9 -72')))
 const drop=(x,y,s=1)=>group(x,y,s,ocean('M0 -32Q-33 12 0 17Q33 12 0 -32Z')+line('M-8 0Q-11 8 -3 10',2,pale))
 const vapour=(x,y,n)=>repeat(n,i=>line(`M${x+i*19} ${y}q-12 -13 0 -28t0 -28`,1.6,i%2?brass:patina))
 const coin=(x,y,r,on=true)=>engrave(x,y,ring(0,0,r,pale,on?'url(#metal)':paper,2)+ring(0,0,r*.81,paper,'none',1.5)+rosette(0,0,r*.63))
 const money=(x,y,n)=>engrave(x,y,repeat(n,i=>engrave(0,-12*i,
  gold('M-44 0Q0 20 44 0V10Q0 30 -44 10Z')+oval(0,0,44,10,pale,'#5e4c2c')+oval(0,0,31,6))))
 const vessel=(x,y,s,a=0)=>group(x,y,s,rotated(0,0,a,
  line('M43 -52C121 -89 102 40 46 43',14)+line('M43 -52C121 -89 102 40 46 43',8,paper)+
  shadow('M-42 -75C-26 -35 -93 -13 -61 40Q-51 61 -33 71H33Q51 61 61 40C93 -13 26 -35 42 -75Z')+
  mesh('M-60 -17Q0 2 60 -17Q72 0 64 31Q0 51 -64 31Q-72 0 -60 -17Z')+
  gold('M-42 -84H42V-69H-42L-65 -84ZM-41 72H41V82H-41Z')+oval(-7,-84,48,8,pale,paper)+rosette(0,9,20)))
 const arch=(x,y,s,open)=>group(x,y,s,
  hatch('M-87 116V-44Q-87 -93 0 -143Q87 -93 87 -44V116Z')+
  ink('M-73 116V-44Q-73 -86 0 -126Q73 -86 73 -44V116Z')+
  (open?beam(0,29,76)+gold('M-73 116V-44Q-67 -97 -36 -101V96ZM73 116V-44Q67 -97 36 -101V96Z')+
   line('M-36 96L-11 51M36 96L11 51M0 53V116',1.2,patina):
   mesh('M-65 105V-43Q-62 -85 0 -114Q62 -85 65 -43V105Z')+line('M0 -106V106',5)+rosette(-14,25,11)+rosette(14,25,11))+
  gold('M-98 116H98V126H-98Z'))
 const desk=(x,y,s)=>group(x,y,s,
  shadow('M-171 0H171L161 15H-161Z')+line('M-148 23H148',3)+pair(gold('M120 15H148L142 44H126Z')+
   shadow('M125 46H143L139 128H129Z')+gold('M119 128H149V140H119Z')+rosette(134,44,11)))
 const dial=(x,y,s,on)=>group(x,y,s,ring(0,0,90,brass,'url(#metal)')+ring(0,0,81,pale,paper,2)+ticks(76,60)+
  ring(0,0,56,patina)+rotated(0,0,on?-15:-120,gold('M0 -66L4 -5L0 14L-4 -5Z'))+
  rotated(0,0,on?105:28,gold('M0 -49L6 -5L0 14L-6 -5Z'))+rosette(0,0,10))
 const tag=(x,y,s,on)=>group(x,y,s,ink('M-44 -62H44V36L0 61L-44 36Z')+
  line('M-33 -49H33M-33 -40H33M-33 -31H16')+(on?coin(0,9,26):ring(0,9,26,patina)))
 const scroll=(x,y,s,on)=>group(x,y,s,shadow('M-71 -95H71V95H-71Z')+
  gold('M-91 -108H82Q100 -98 82 -85H-91ZM-91 83H82Q100 93 82 106H-91Z')+
  repeat(2,i=>oval(-91,i?94:-96,7,11,brass,paper))+
  repeat(on?10:5,i=>line(`M56 ${-66+i*13}h-${i%3?102:66}`,1.7,i===4?pale:brass))+
  (on?rosette(0,45,21):''))
 const chapter=(x,y,s,on)=>group(x,y,s,pair(
  gold('M0 -42Q58 -76 138 -43L150 67Q69 44 0 80Z')+
  shadow('M0 -50Q65 -81 132 -51L136 56Q52 31 0 67Z')+
  repeat(9,i=>line(`M15 ${-38+10*i}q43 -15 102 -5`,1.6,i===4&&on?pale:brass)))+
  (on?gold('M-42 -60H-20V35L-31 23L-42 35Z')+star(72,-4):'')+line('M0 -48V69',2))
 const candles=(x,y,s,on)=>group(x,y,s,
  gold('M-45 73L-9 57V22H9V57L45 73ZM-36 16H36L19 28H-19Z')+
  shadow('M-14 14V-80H14V14Z')+line('M0 -80V-94',3)+rosette(0,46,12)+
  (on?flame(0,-92):vapour(-3,-97,1)))
 switch(id){
 case 'yd-37-3-gap':{
  // Two lobes enclosed in a magnifier. A passage and the contents are distinct tests.
  fixed(()=>engrave(386,202,line('M132 105L277 203',26)+line('M132 105L277 203',16,paper)+
   ring(0,0,176,pale,'url(#metal)',2)+ring(0,0,164,brass,paper,3)+ticks(156,80)+
   pair(shadow('M-4 -72C65 -153 146 -17 115 39Q76 117 -4 68Z'))))
  object('נתברר שהן',290,156,on=>engrave(317,195,on?
   [[0,-27,17],[-22,9,9],[6,44,18],[22,2,8]].map(([x,y,r])=>ring(x,y,r,pale,paper)+ring(x-4,y-4,3,pale,brass)).join(''):
   hatch('M-43 16Q-14 5 44 16Q26 108 -43 16Z')))
  object('ליחה סמיכה',491,166,on=>engrave(452,203,on?
   repeat(4,i=>line(`M-27 ${14*i-24}q12 -17 29 0t29 0`,5)):drop(0,6)))
  object('שופכות למקום',390,301,on=>engrave(386,202,on?
   ocean('M-38 -12H38V12H-38Z')+line('M-28 0H27L17 -7M27 0L17 7',2,pale):
   gold('M-6 -68H6V62H-6Z')+rosette(0,0,14)))
  break
 }
 case 'yd-98-2-gap':{
  fixed(()=>oval(390,335,255,35,patina,paper)+vessel(630,200,.94))
  object('נשפך',158,158,on=>vessel(212,on?176:245,1.23,on?-100:0)+
   (on?ocean('M116 224C84 281 187 304 314 319Q580 304 577 336C542 363 154 358 130 329Q92 310 149 309Q69 284 116 224Z')+
   oval(366,334,107,8)+drop(83,268,.6):''))
  object('אפשר לשער',485,102,on=>dim(on,rotated(429,175,13,gold('M-15 -130H15V130H-15Z')+
   repeat(31,i=>line(`M-15 ${-120+i*8}h${i%5?9:22}`,1.3,paper)))))
  object('ספק אם היה',668,298,on=>engrave(631,301,ring(0,0,47,pale,paper,2)+ticks(42,30)+lettering(0,12,on?'?':'60',34)))
  break
 }
 case 'yd-153-3-2-4':{
  const climb=on=>shadow('M-341 351L-46 47H0V351Z')+repeat(10,i=>engrave(-338+30*i,345-30*i,
   gold('M0 0H32V7H0Z')+line('M31 7V-29')+dim(on,rotated(-5,-37,43,
    oval(0,0,6,11,pale,paper)+ring(0,16,4,brass,paper)))))
  object('היו עולים',206,163,on=>engrave(400,0,climb(on)))
  object('או יורדים',598,163,on=>engrave(400,0,flip(climb(on))))
  fixed(()=>engrave(400,162,beam(0,0,116)+ring(0,0,46,pale,'url(#metal)')+ticks(66,30)+
   repeat(5,i=>line(`M-${60+i*18} ${91+i*16}h${120+i*36}`,1.5,patina))))
  break
 }
 case 'yd-201-72-1-4':{
  // A plan of two cisterns and the locus of the first uncertain pour.
  const well=(x,on)=>engrave(x,245,ring(0,0,131,brass,'url(#hatch)',2)+ring(0,0,113,pale,on?'#204347':paper,2)+
   repeat(18,i=>rotated(0,0,i*20,line('M0 114V130',4,paper)))+
   repeat(on?5:2,i=>oval(0,0,87-i*17,65-i*12,patina)))
  fixed(()=>well(575,true))
  object('אחד שאוב',128,192,on=>well(225,on))
  object('הראשונים נפלו',368,81,on=>vessel(400,80,.72,on?-65:65)+
   repeat(3,i=>drop(400+(on?-1:1)*(84+i*34),100+i*41,.64)))
  object('אפשר לברר',427,295,on=>dim(on,engrave(400,223,gold('M-11 -118H11V118H-11Z')+
   repeat(24,i=>line(`M-10 ${-111+i*9}h${i%4?7:17}`,1.5,paper)))))
  break
 }
 case 'yd-201-72-2-4':{
  const flood=on=>shadow('M-350 211H-321V325H-62V211H-30V355H-350Z')+
   ocean(`M-319 ${on?222:284}H-64V322H-319Z`)+
   repeat(on?6:2,i=>line(`M-302 ${309-i*14}q18 -7 37 0t37 0t37 0t37 0t37 0t37 0`,1.1,patina))
  object('שני המקוואות',397,349,on=>engrave(400,0,pair(flood(on))))
  object('פסול השאיבה',471,137,on=>dial(400,151,1.27,on))
  object('ובשניים נודע',688,122,on=>engrave(623,129,oval(0,65,62,9)+drop(0,46,.7)+
   (on?vessel(0,-33,.58,68):lettering(0,-10,'?',63))))
  fixed(()=>engrave(177,129,oval(0,65,62,9)+drop(0,46,.7)+lettering(0,-10,'?',63)))
  break
 }
 case 'yd-201-72-3-4':{
  const wall='M120 81H154V310H460L518 245H600V81H640V350H120Z'
  fixed(()=>shadow(wall)+hatch(wall)+repeat(6,i=>line(`M${460+10*i} ${308-i*12}h${139-10*i}`,2)))
  object('אחד יש בו',174,148,on=>ocean(`M155 ${on?110:220}H598V244H517L459 309H155Z`)+
   repeat(on?8:2,i=>line(`M170 ${229-i*15}h407`,1.15,patina))+
   repeat(12,i=>line(`M120 ${101+i*18}h${i%3?13:28}`,2,pale))+
   lettering(81,113,'40',30))
  object('ארבעים הסאה',354,195,on=>engrave(303,206,ring(0,0,62,brass,paper,2)+
   (on?drop(0,9,1.65):lettering(0,17,'?',56))))
  object('אחד שאוב',695,120,on=>dim(on,vessel(602,93,.8,-64)+repeat(3,i=>drop(510,128+i*37,.64))))
  break
 }
 case 'yd-218-1-2-4':{
  fixed(()=>gold('M362 76Q326 26 400 22Q464 29 404 68V93L559 155H241L393 93V67Q457 31 399 34Q352 38 362 76Z'))
  object('היה לבוש',491,149,on=>engrave(400,199,
   shadow('M-58 -101L-150 -66L-194 42L-134 72L-92 4L-107 165H107L92 4L134 72L194 42L150 -66L58 -101Q0 -22 -58 -101Z')+
   (on?mesh('M-84 -89L-150 -66L-194 42L-134 72L-92 4L-107 154H107L92 4L134 72L194 42L150 -66L84 -89Q0 31 -84 -89Z')+
    pair(vapour(139,-82,3)):pair(line('M57 -97L72 151M-104 140H104',2)))+
   line('M0 -53V165',4)+repeat(4,i=>rosette(0,30*i-25,8))))
  object('מוכח שהנדר מכוון למשא',671,295,on=>engrave(649,268,
   line('M-69 -100L0 -36')+tag(0,0,1.16,on)))
  object('כיצד היה טעון',105,328,on=>dim(on,engrave(133,276,pair(oval(0,0,71,66,brass,paper))+
   repeat(7,i=>rotated(0,0,i*17,oval(0,0,31,64)))+line('M0 64Q0 116 123 86',2))))
  break
 }
 case 'yd-218-1-3-5':{
  fixed(()=>cast(380,351,326)+desk(384,262,.94))
  object('כיצד היה טעון',287,133,on=>engrave(377,225,
   repeat(on?3:1,i=>engrave(0,-i*78,shadow('M-129 -35H127Q183 0 127 35H-129Q-177 0 -129 -35Z')+
    repeat(15,j=>line(`M${-119+17*j} -29l-12 56`,1.2))+pair(gold('M68 -37H94V37H68Z'))+
    oval(128,0,29,34,pale,paper)+oval(128,0,17,23)+oval(128,0,7,12)))))
  object('היה לבוש',649,152,on=>engrave(628,217,shadow('M-71 -120H62V113L32 98L-6 117L-71 108Z')+
   hatch('M-70 -120H62V-73H-70Z')+line('M-56 -64V98M19 -60V95M48 -71V97',3)+(on?vapour(-33,-129,3):'')))
  object('מוכח שהנדר מכוון ללבישה',143,235,on=>tag(106,216,1.36,on))
  break
 }
 case 'yd-227-1-5-6':{
  const pan=(x,y,body)=>engrave(x,y,body+gold('M-119 0Q0 85 119 0Z'))
  fixed(()=>gold('M332 366L391 323V86H409V323L468 366Z')+rosette(400,324,22))
  object('וזבינא חריפא',463,94,on=>rotated(400,106,on?-6:6,gold('M-206 -6H206V6H-206Z')+rosette(0,0,27)+
   pair(rosette(206,0,13)))+engrave(400,106,
    line(`M-324 168L-206 ${on?21:-21}L-88 168M88 168L206 ${on?-21:21}L324 168`)))
  object('הסחורה יין',158,214,on=>pan(194,274,on?vessel(-2,-65,.79):chapter(0,-48,.59,true)))
  object('אסר הנאתו',642,204,on=>pan(606,274,money(-26,-18,on?3:9)+coin(32,-42,42)))
  break
 }
 case 'yd-227-1-8-9':{
  fixed(()=>shadow('M153 117H646V333H153Z')+
   gold('M123 308H676V331H123ZM150 331H177V370H150ZM622 331H649V370H622Z'))
  object('וזבינא דרמי',423,81,on=>engrave(400,120,
   shadow('M-221 -83H221L298 0H-298Z')+
   repeat(11,i=>engrave((i-5)*54,0,(i%2?gold:hatch)('M-27 0H27V15Q0 66 -27 15Z')))+
   (on?repeat(6,i=>line(`M-236 ${55+i*20}H236`,4,patina)):'')))
  object('אסר את נכסיהם',203,270,on=>dim(!on,vessel(253,240,.76)+vessel(378,248,.65)))
  object('אסר הנאתו',598,241,on=>dim(!on,money(526,294,4)+coin(593,265,40)))
  break
 }
 // The order of questions (246:14). The marks refer to the lesson, the
 // method of interpretation, urgency, or a student's impending departure.
 case 'yd-246-14-1-2':{
  fixed(()=>desk(291,236,1.16)+cast(590,342,128))
  object('זיקה לנקודה',349,156,on=>chapter(290,152,1.12,on))
  object('צורך ביישום',682,173,on=>engrave(600,214,
   pair(gold('M51 79L71 127H96L75 55Z'))+dial(0,0,1.18,on)+
   pair(rotated(75,-99,35,gold('M-34 0Q0 -54 34 0Z')+line('M0 0V36',4)))+
   (on?pair(line('M92 -138L104 -160M106 -124L131 -146',3,pale)):'')))
  break
 }
 case 'yd-246-14-1-3':{
  fixed(()=>line('M425 361H718M447 374H734M490 387H769',2)+cast(245,353,169))
  object('בעל שאלת',660,133,on=>arch(565,211,1.16,on))
  object('המדרש הוא דרשת',317,166,on=>scroll(234,197,1.48,on))
  object('זיקה לנקודה',398,262,on=>rotated(381,196,23,
   weightPen(on)))
  break
 }
 case 'yd-246-14-1-4':{
  // Two branches out of the same page, one for a narrative, one for law.
  fixed(()=>engrave(395,280,pair(line('M0 0Q0 -82 68 -115Q143 -154 158 -203',9)+
   line('M0 0Q0 -82 68 -115Q143 -154 158 -203',5,paper))))
  object('המדרש הוא דרשת',279,130,on=>rotated(217,141,-22,scroll(0,0,.83,on)))
  object('לבירור האגדה',628,115,on=>engrave(551,106,
   repeat(5,i=>leaf(0,0,.85,55*i-91))+(on?coin(0,5,39):rosette(0,5,18))))
  object('זיקה לנקודה',473,277,on=>chapter(398,288,1.24,on))
  break
 }
 case 'yd-246-14-1-5':{
  // A light and a heavy weight above a narrative scroll.
  fixed(()=>engrave(382,80,gold('M-18 172L-8 0H8L18 172H53V185H-53V172Z')+
   gold('M-199 -7H199V7H-199Z')+rosette(0,0,24)))
  object('אגדה וקל וחומר',235,125,on=>engrave(382,80,pair(line('M-207 6L-267 133H-137L-192 6')+
   gold('M-267 133Q-202 195 -137 133Z'))+coin(-202,110,22)+coin(202,on?86:110,on?46:22)))
  object('לבירור האגדה',610,312,on=>engrave(373,323,shadow('M-228 -40H228V42H-228Z')+
   pair(gold('M-240 -55H-214V55H-240Z'))+repeat(4,i=>line(`M-178 ${-23+16*i}h296`,1.8))+
   (on?rosette(151,1,32):'')))
  break
 }
 case 'yd-246-14-1-6':{
  // The same expression repeated in two manuscripts.
  fixed(()=>engrave(400,200,pair(line('M0 -36Q-88 -160 -214 -100',3,patina)+
   line('M0 39Q-84 155 -214 100',3,patina))))
  object('זיקה לנקודה',248,162,on=>scroll(168,200,1.18,on))
  object('קל וחומר וגזרה שוה',530,212,on=>scroll(632,200,1.18,on)+engrave(400,200,
   pair(ring(49,0,77,brass,'none',8)+ring(49,0,77,paper,'none',4)+
    (on?rosette(74,0,37):ring(74,0,23,patina)))+(on?star(0,0):'')))
  break
 }
 case 'yd-246-14-2-3':{
  fixed(()=>cast(367,351,296)+engrave(519,256,
   repeat(3,i=>engrave(0,-i*50,shadow('M-114 0H114V44H-114Z')+
    line('M-84 9H94M-84 17H94M-84 25H94M-84 33H94')+gold('M-118 0H-97V44H-118Z')))))
  object('המדרש הוא דרשת',426,97,on=>chapter(530,104,.95,on))
  object('צורך ביישום',269,191,on=>engrave(198,202,
   pair(gold('M-88 -129H-78V139H-88Z'))+gold('M-101 -145H101V-125H-101ZM-101 125H101V145H-101Z')+
   shadow('M-70 -119Q-70 -42 0 0Q-70 42 -70 119H70Q70 42 0 0Q70 -42 70 -119Z')+
   gold(on?'M-59 112L0 53L59 112Z':'M-56 -75H56Q24 -23 0 -12Q-24 -23 -56 -75Z')+
   repeat(on?5:11,i=>ring(0,i*9,2,pale,brass))))
  break
 }
 case 'yd-246-14-2-4':{
  // A fig tree still bears fruit after nightfall.
  fixed(()=>engrave(478,347,shadow('M-76 13Q0 -16 -28 -119L-52 -225L0 -147L42 -234L24 -107Q1 -15 85 13Z')+
   pair(line('M8 -92Q94 -88 126 -181',9)+line('M8 -92Q94 -88 126 -181',5,paper)+
    repeat(5,i=>leaf(110,-132,.84,45*i-75))))+
   leaf(457,157,1.3,-33)+leaf(473,129,1.22,15)+leaf(495,160,1.1,36))
  object('צורך ביישום',174,131,on=>engrave(147,119,on?
   shadow('M15 -80A80 80 0 1 0 77 19Q-19 23 15 -80Z')+star(65,-39)+star(-67,61,.5):
   ring(0,0,57,brass,'url(#metal)')+ticks(83,40)))
  object('המדרש הוא דרשת',622,253,on=>engrave(479,220,pair(
   line('M116 -48V-15')+dim(on,gold('M116 -29C110 -5 66 5 103 34Q141 47 144 17Q145 7 116 -29Z')+rosette(120,19,14)))))
  object('שאלת המעשה היא',267,297,on=>chapter(169,309,.82,on))
  break
 }
 case 'yd-246-14-2-5':{
  // Announcing a practical need. Sound comes from the bell, while the
  // question grows from the lighter folios to the heavier volumes.
  fixed(()=>cast(393,355,303))
  object('השואל הודיע',254,215,on=>engrave(193,191,
   rotated(0,0,on?17:0,gold('M-22 -116Q0 -175 22 -116L12 -96H-12Z')+
    shadow('M-104 67C-54 6 -109 -83 0 -109C109 -83 54 6 104 67Z')+
    mesh('M-77 0Q0 27 77 0L100 59Q0 91 -100 59Z')+gold('M-108 58H108V74H-108Z')+rosette(0,-37,29)+
    coin(on?52:0,91,21))+(on?pair(line('M95 -69l27 -32M105 -47l39 -9',3,pale)):'')))
  object('אגדה וקל וחומר',568,114,on=>engrave(516,337,
   repeat(5,i=>engrave(0,-i*51,group(0,0,on?1-i*.145:.82,
    shadow('M-174 0Q-221 -25 -174 -50H168V0Z')+pair(gold('M-125 -49H-106V-1H-125Z'))+rosette(0,-25,17))))))
  break
 }
 case 'yd-246-14-2-6':{
  fixed(()=>cast(370,354,312)+line('M88 347H707',2))
  object('צורך ביישום',231,307,on=>candles(166,236,1.35,on))
  object('שתי השאלות',580,178,on=>engrave(496,184,
   ring(0,0,154,brass,paper,2)+ticks(149,60)+ring(0,0,117,patina)+
   repeat(6,i=>rotated(0,0,i*60,oval(0,-57,26,56)))+
   rotated(0,0,on?0:35,pair(gold('M0 -121L110 136L17 -121Z')+line('M109 135L118 156',4)))+
   rosette(0,-116,25)))
  break
 }
 case 'yd-246-21-20-25':{
  fixed(()=>desk(405,234,1.12)+chapter(405,163,1,true))
  object('זקן או חולה',129,112,on=>dim(on,rotated(159,213,12,
   line('M-46 -93C-57 -172 35 -167 13 -99L13 145',19)+
   line('M-46 -93C-57 -172 35 -167 13 -99L13 145',10,paper)+gold('M0 91H24V145H0Z'))))
  object('ממון המספיק',427,326,on=>dim(on,money(358,339,on?7:3)+coin(420,313,44)))
  object('תמיכה בדרך מתנה',693,234,on=>engrave(639,269,
   shadow('M-86 -57H86V72H-86Z')+mesh('M-86 -59H86V-15H-86Z')+
   (on?gold('M-13 -60H13V72H-13Z')+
    pair(line('M0 -60C-163 -131 -17 -155 0 -60',7))+rosette(0,-55,21):'')))
  break
 }
 case 'yd-246-22-1-5':{
  fixed(()=>shadow('M228 346V88L401 24L572 88V346Z')+gold('M207 97L400 20L593 97L593 111L400 36L207 111Z')+
   engrave(400,0,pair(shaft(-142,96)))+rosette(400,77,23))
  object('בית הכנסת משמש',458,121,on=>arch(400,230,.92,on))
  object('יגע בתלמודו',487,319,on=>chapter(400,312,.91,on))
  object('הקורא בלחש',159,231,on=>engrave(400,208,pair(repeat(on?1:4,i=>
   line(`M${219+i*22} ${-36-i*19}q${32+i*18} ${36+i*19} 0 ${72+i*38}`,3,pale)))))
  break
 }
 case 'yd-252-6-4-5':{
  // Redemption. Three suspended links record the number of captivities.
  fixed(()=>shadow('M257 337V146Q269 27 400 27Q531 27 543 146V337Z')+arch(400,211,1.2,false))
  object('בקשו להרגו',609,98,on=>engrave(616,200,dim(on,candles(0,61,1.4,on))))
  object('ושלישית',184,294,on=>engrave(181,0,line('M0 31V62',7)+
   repeat(on?3:2,i=>engrave(0,107+i*93,
    oval(0,0,35,58,brass,'url(#metal)')+oval(0,0,20,46,pale,paper)+
    (i?line('M0 -70V-20',10)+line('M0 -70V-20',4,paper):'')))))
  object('ושבוי שהמיר',300,296,on=>rotated(386,285,on?-17:15,
   gold('M-55 -9H111V24H92V6H75V24H55V9H-55Z')+
   ring(-74,0,42,pale,'url(#metal)')+ring(-74,0,24,brass,paper)))
  break
 }
 case 'yd-253-1-4-10':{
  fixed(()=>shadow('M300 91H676V349H300Z')+shelves())
  object('נושא ונותן',205,251,on=>engrave(189,327,
   money(10,-11,on?13:3)+money(-66,0,on?7:3)+coin(46,-13,47)))
  object('כלי תשמיש רגילים',611,165,on=>engrave(484,169,
   pair(vessel(86,-3,.67,on?0:17))+(on?'':pair(star(118,-37)))))
  object('הקרן מספיקה',516,290,on=>engrave(482,293,dim(on,
   shadow('M-120 6C-124 -79 125 -84 123 6Q101 62 -101 31Z')+
   repeat(6,i=>rotated(-71+i*27,-11,28,line('M0 14V-31',4))))))
  break
 }
 case 'yd-267-80-10-11':{
  fixed(()=>cast(393,359,301))
  object('מכרו לעבד המלך',172,111,on=>dim(on,engrave(181,165,
   gold('M-79 69L-111 -62L-44 -3L0 -93L44 -3L111 -62L79 69Z')+
   mesh('M-81 28H81V63H-81Z')+rosette(0,14,23)+pair(coin(108,-62,10))+coin(0,-93,14))))
  object('מכרו על תנאי',462,122,on=>scroll(403,214,1.32,on))
  object('מכירה לשלושים',712,222,on=>engrave(625,208,
   shadow('M-93 -97H93V94H-93Z')+gold('M-93 -97H93V-65H-93Z')+
   pair(line('M61 -116V-72',8))+(on?repeat(30,i=>ring((i%6)*26-65,Math.floor(i/6)*26-31,5,pale,brass)):lettering(0,32,'?',62))))
  object('יכול לפייס',257,304,on=>dim(on,money(164,344,6)+coin(224,320,43)))
  break
 }
 case 'yd-268-10-1-3':{
  fixed(()=>arch(389,142,.82,true)+line('M72 250H728',2))
  object('נבחנת טבילה',456,294,on=>engrave(395,257,
   shadow('M-79 0H79L207 111H-207Z')+
   (on?ocean('M-101 24H101L188 104H-188Z')+repeat(5,i=>line(`M-${72+i*15} ${38+i*13}h${139+i*30}`,1.3,pale)):
    repeat(7,i=>line(`M-${92+i*16} ${14+i*15}h${184+i*32}`,2)))))
  object('כותי או כותית',219,138,on=>scroll(156,157,.93,on))
  object('ראינום נוהגין',687,107,on=>engrave(626,156,
   pair(gold('M33 22H52L52 71H33Z')+ring(42,0,40,pale,paper)+(on?rosette(42,0,31):lettering(42,11,'?',34)))))
  break
 }
 case 'yd-354-1-4-6':{
  fixed(()=>engrave(400,0,pair(line('M12 360Q200 319 164 136',4,patina)+
   repeat(7,i=>leaf(138-i*i*2,276+i*11,.69,40+i*7))))+
   gold('M265 350H535V364H265Z'))
  object('האשה זקנה',137,181,on=>memorial(159,286,.96,on))
  object('האיש חכם גדול',643,141,on=>memorial(641,286,1.16,on))
  object('האיש הוא החכם',419,233,on=>chapter(on?461:340,297,.65,true))
  break
 }
 case 'yd-354-1-5-6':{
  fixed(()=>engrave(400,0,pair(shaft(-306,94)+line('M-318 78Q-180 123 0 45',4)))+rosette(400,44,27))
  object('האשה זקנה',209,153,on=>cypress(196,337,on?1.11:.71))
  object('האיש הוא תלמיד',528,183,on=>engrave(488,194,
   shadow('M-119 45L-86 5H92L121 45V142H-119Z')+mesh('M-119 67H121V130H-119Z')+
   (on?chapter(0,-26,.77,true):line('M-87 9H94',5))))
  object('האיש חכם גדול',603,297,on=>dim(on,coin(564,292,38)))
  break
 }
 case 'yd-367-4-3-8':{
  fixed(()=>shadow('M55 341L245 280H536L726 341V372H55Z')+
   line('M55 345H726M70 358H713',2)+cypress(636,298,.91))
  object('טלית קטן',229,116,on=>engrave(331,74,
   shadow(on?'M-93 -28H93V151H-93ZM-35 -28Q0 59 35 -28Z':'M-174 -28H172V151H-174Z')+
   repeat(3,i=>line(`M-${on?93:174} ${102+i*13}h${on?186:346}`,i===1?9:3))))
  object('נגרר',461,314,on=>engrave(414,220,
   repeat(5,i=>line(on?`M${i*4} 0q-21 122 30 108t${86+i*11} 0`:`M${i*4} 0q-7 43 ${13*i-29} 58`,2,pale))+
   repeat(4,i=>rosette(1,10+i*14,6))))
  object('כשהציציות מגולים',377,236,on=>engrave(406,189,on?
   shadow('M-38 3L26 -38H73V37Z'):
   shadow('M-52 -16L57 -4L46 124L-18 116Z')+line('M-20 -3L-3 103M41 8L32 110',5)))
  break
 }
 case 'yd-381-2-1-2':{
  fixed(()=>cast(400,345,263)+vessel(416,237,1.26)+
   gold('M360 135H470L440 91H390Z')+rosette(414,77,31))
  object('מכוין לתענוג',161,132,on=>engrave(170,215,
   line('M30 121L0 0',4)+leaf(21,93,.9,-69)+leaf(19,91,.85,42)+
   repeat(8,i=>rotated(0,0,i*45,oval(0,on?-43:-23,on?22:10,on?46:23,pale,'url(#shade)')))+
   rosette(0,0,28)+(on?star(62,-54):'')))
  object('הוא להעביר',657,279,on=>engrave(622,288,
   shadow('M-110 -12Q0 159 110 -12Z')+oval(0,-12,110,18,brass,on?'#234848':paper)+
   (on?drop(0,-73)+drop(35,-41,.53)+drop(-49,-28,.41):'')))
  object('מסיר ריח רע',625,127,on=>dim(!on,vapour(564,150,6)))
  break
 }
 default:throw Error('Missing Yoreh De’ah engraving '+id)
 }
 return art

 function shaft(x,y){
  return engrave(x,y,shadow('M-17 0H17V249H-17Z')+
   repeat(5,i=>line(`M${-12+i*6} 7v235`,1.25))+
   gold('M-27 0H27V16H-27ZM-30 246H30V259H-30Z')+rosette(0,14,16))
 }
 function weightPen(on){
  return shadow('M0 114Q-72 30 -2 -115Q81 12 0 114Z')+
   repeat(9,i=>line(`M-20 ${9*i-40}l22 27 21 -27`,1.5))+
   line('M0 -82V146',4)+(on?star(0,130):'')
 }
 function shelves(){
  return gold('M284 72H692V92H284ZM288 220H688V232H288ZM285 343H696V357H285Z')
 }
 function memorial(x,y,s,on){
  return group(x,y,s,candles(0,-22,1.11,true)+
   (on?engrave(0,-76,ring(0,0,75,brass)+ticks(84,36)):''))
 }
 function cypress(x,y,s){
  return group(x,y,s,shadow('M-11 0V-59Q-119 -46 0 -247Q119 -46 11 -59V0Z')+
   line('M0 -16V-227',2)+pair(repeat(8,i=>line(`M0 -${52+i*17}l${34-i*2} -26`,1.5))))
 }
}
