'use strict'
// Symbolic plates in the same 800 × 420 coordinate system as the study gallery.
// The scenes depict objects in the questions, not portraits or rulings.
function originArt(id,variant=''){
 const gold='#dbb778',light='#ffdfaa',ink='#0d1d21',jade='#32655d',mint='#84b8aa'
 const shade='url(#shade)',metal='url(#metal)',hatch='url(#hatch)'
 const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
 const g=(x,y,body,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`
 const p=(d,fill='none',stroke=gold,w=2)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`
 const oval=(x,y,a,b,fill='none',stroke=gold,w=2)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`
 const flip=body=>`<g transform="translate(800 0) scale(-1 1)">${body}</g>`
 const pair=body=>body+flip(body)
 const medallion=(x,y,r)=>g(x,y,oval(0,0,18,18,ink)+
  many(6,i=>`<g transform="rotate(${i*60})">${oval(0,-8,3,7,jade,light,1.2)}</g>`)+oval(0,0,3,3,gold),r/18)
 const sun=(x,y,r)=>g(x,y,oval(0,0,r,r,'#594a31',light)+oval(0,0,r-6,r-6,hatch)+
  many(24,i=>`<g transform="rotate(${i*15})">${p(`M0 ${r+6}v${i%2?6:13}`,'none',gold,1.4)}</g>`))
 const hills=()=>p('M55 248L193 143L257 181L323 135L425 211L552 128L745 247V283H55Z','#162f31',mint)+
  p('M193 143L159 202L222 173L244 193M323 135L309 178L348 165M552 128L494 194L553 169L579 190',hatch,mint,1.4)+
  p('M55 275Q183 171 373 235T745 224V294H55Z',shade,mint)+
  many(5,i=>g(0,i*10,p('M56 274Q177 183 355 243T744 233','none',mint,1.2)))
 const fields=()=>p('M55 295Q207 235 419 285T745 271L706 349L119 349Z','#163e3e',mint)+
  many(9,i=>p(`M${96+i*76} 347L${197+i*51} ${265+i*6}`,'none',mint,1.6))+
  many(4,i=>p(`M${79+12*i} ${299+13*i}Q273 ${258+17*i} 415 ${295+16*i}T${736-13*i} ${293+17*i}`,'none',mint,1.2))
 // Three vacant seats, each bearing seven studs, and a single open document.
 function bench(){
  const seat=g(0,0,p('M-91 250V95Q-85 44 0 23Q85 44 91 95V250Z',shade)+
   p('M-78 248V99Q-76 57 0 37Q76 57 78 99V248Z',ink)+
   p('M-70 216V101Q-70 63 0 45Q70 63 70 101V216Z',hatch,jade)+
   p('M-53 247V135Q0 93 53 135V247Z',jade,light,3)+
   p('M-43 238V141Q0 108 43 141V238Z',shade)+medallion(0,169,24)+
   many(7,i=>oval((i-3)*16,100+(i-3)**2*1.4,5,5,metal,light,1.3))+
   many(2,i=>g(i?63:-63,208,p('M-9 40V-20H9V40Z',metal)+oval(0,-21,12,12,shade)+oval(0,-21,6,6,gold)))+
   p('M-67 247L-54 212H54L67 247Z',shade)+p('M-61 228H61','none',light,3))
  return g(200,44,seat,.91)+g(600,44,seat,.91)+g(400,5,seat,1.08)+
   p('M132 237H668L747 294H53Z','#274a45',gold,3)+
   p('M53 294H747V312H53ZM73 312H727V359H73Z',shade,light,2.5)+
   p('M68 302H732M88 351H712','none',gold,1.6)+
   many(3,i=>g(186+i*214,332,p('M-94 0L-79 -11H79L94 0L79 11H-79Z',hatch)+medallion(0,0,18)))+
   p('M302 244H498L524 284H276Z','#dbc38f',light,2)+
   pair(p('M297 239L268 286Q272 294 286 289L310 241Z',metal,light)+oval(277,288,9,5,ink))+
   pair(many(4,i=>p(`M${313-i*3} ${253+i*7}H${383-i%2*12}`,'none','#664c33',2)))+
   medallion(400,263,12)
 }
 // Five figures seen from behind, looking out over the same land.
 function sisters(){
  function cloak(x,y,s,cloth,trim){
   return g(x,y,p('M-66 124L-58 -3Q-56 -27 -22 -35H22Q56 -27 58 -3L66 124Z',cloth,light,2.6)+
    p('M-54 116L-46 -8M54 116L46 -8M-32 116L-26 41M32 116L26 41M0 118V64','none',trim,2)+
    p('M-42 36L-32 -52Q-30 -88 0 -90Q30 -88 32 -52L42 36L0 65Z',shade,light,2.5)+
    p('M-38 22L0 47L38 22M-40 31L0 57L40 31M-32 -48Q0 -32 32 -48L31 -61Q0 -46 -31 -61Z',cloth,trim,2.5)+
    p('M-26 -37L-28 13L-16 22M26 -37L28 13L16 22M-13 -35L-12 20L0 29L12 20L13 -35','none',gold,1.4)+
    p('M-64 97H64V116H-64Z',hatch,trim,1.5)+medallion(0,45,12),s)
  }
  return sun(486,76,34)+hills()+fields()+
   p('M75 360Q400 323 725 360Q400 395 75 360Z',ink,mint)+
   cloak(160,237,.89,'#774d3d',gold)+cloak(640,237,.89,'#365e55',mint)+
   cloak(277,228,1.04,jade,mint)+cloak(523,228,1.04,'#77533f',gold)+
   cloak(400,220,1.19,'#4b4e47',light)
 }
 // Weighed silver, rather than anachronistic minted currency.
 function field(){
  const cave=p('M49 277L75 192L128 153L220 144L270 182L322 276Z',shade,mint)+
   p('M94 274Q106 180 169 187Q235 189 250 274Z',ink,gold,3)+
   p('M115 272Q124 201 171 203Q217 204 232 274M75 268L99 196L147 162M222 167L254 197L290 265','none',mint)+
   many(5,i=>p(`M${85+i*8} ${218-i*8}l-12 -8M${261+i*5} ${218+i*9}l12 -8`,'none',gold,1))
  const pan=(x,left)=>g(x,250,p('M-80 0L0 -155L80 0M0 -155V-4','none',light,2)+
   oval(0,0,82,13,ink)+
   (left?p('M-52 0L-43 -29L-19 -34L-4 -12L8 -39L36 -43L54 0Z','#8fa8a7','#dfefeb',2.5)+
    p('M-43 -29L-25 -17L-18 2M8 -39L28 -20L36 -43M28 -20V0','none','#dfefeb',2):
    p('M-41 3L-29 -39Q0 -59 29 -39L41 3Z',metal)+oval(0,-46,14,11,ink)+medallion(0,-16,11))+
   p('M-82 0Q0 23 82 0Q39 74 -39 39Q-67 27 -82 0Z',shade,light,2.5)+
   p('M-67 12Q0 35 67 12','none',gold)+medallion(0,30,10))
  return sun(198,80,32)+hills()+cave+fields()+
   g(482,0,p('M-12 317L-8 79H8L12 317ZM-53 325L-21 309H21L53 325L69 346H-69Z',metal,light,2.6)+
    p('M-74 346H74V358H-74ZM-60 324H60V333H-60Z',shade)+
    p('M-160 95L-10 73L0 53L10 73L160 95L155 103L0 94L-155 103Z',shade,light,3)+
    oval(0,51,14,16,ink,light,3)+medallion(0,86,22)+
    pan(-156,true)+pan(156,false)+oval(-156,96,7,7,metal)+oval(156,96,7,7,metal))
 }
 // Ten berries stand for the ten scouts counted by the derivation.
 function cluster(){
  const leaf=p('M320 107Q282 55 214 48L230 84L163 65L183 106L97 137L150 157L110 217L197 200L187 251L267 210L296 231Q332 175 320 107Z',jade,mint,2.8)+
   p('M317 108L132 205M242 148L183 116M278 129L231 86M195 172L146 151M260 139L201 233M279 132L292 219M219 161L152 188','none',light,2.2)+
   many(4,i=>p(`M${251+i*12} ${184-i*9}l-29 26`,'none',mint,1.5))
  const berry=g(0,0,oval(0,0,36,36,'url(#grape)',light,2.6)+
   p('M-22 -11Q-17 -23 -5 -25','none','#fff0c8',3)+p('M1 28Q20 27 28 4','none',mint,1.6))
  return pair(leaf)+pair(p('M415 70C346 27 342 96 287 98C226 99 239 34 267 46C289 53 269 78 258 65','none',gold,3))+
   p('M398 147Q415 90 371 43L389 28Q422 82 409 147Z',metal,light)+
   many(4,j=>many(4-j,i=>g(400+(i-(3-j)/2)*74,138+j*65,berry)))
 }
 // Nine stars and one crescent above an open prayer book.
 function siddur(){
  const emblem=(i,x)=>g(x,50+72*((i-4.5)/4.5)**2,
   oval(0,0,25,25,shade,gold,2.5)+oval(0,0,21,21,ink,mint,1.4)+
   (i===9?p('M6 -16A17 17 0 1 0 16 6A16 16 0 0 1 6 -16Z',metal,light,2):
    p('M0 -16L5 -5L16 0L5 5L0 16L-5 5L-16 0L-5 -5Z',jade,light,2.3)+oval(0,0,4,4,gold)))
  const page=p('M400 162Q303 113 163 150L91 318Q252 280 400 348Z',jade,light,3.2)+
   p('M400 156Q289 107 169 141L106 305Q263 274 400 340Z',metal)+
   many(3,i=>p(`M${119+i*3} ${299-i*6}Q263 ${268-i*5} 400 ${334-i*6}`,'none','#715133',1.8))+
   p('M400 142Q308 85 182 128L120 282Q273 250 400 315Z','#e6cc98',light,3)+
   p('M400 142Q386 130 356 124L353 296Q384 305 400 315Z','#b6996b','none')+
   p('M380 144Q291 102 193 137L142 270Q279 245 379 295Z','none','#775337',2.3)+
   p('M218 150Q271 137 317 149M217 155Q271 142 317 154','none','#825637',2)+
   many(8,i=>{
    const y=171+11*i
    return p(`M${202-4*i+(i===3||i===7?49:0)} ${y}Q281 ${y-17} 355 ${y+4+i*1.8}`,'none','#654330',3.3)
   })+medallion(290,144,13)
  return p('M94 142Q400 -39 706 142','none',mint,2)+many(10,i=>emblem(i,108+i*65))+
   pair(page)+p('M400 146V340','none','#85633d',3)+
   p('M309 264L342 272L327 372L312 353L293 363Z',jade,light,2.4)+
   p('M315 272L303 346L313 341L322 354L335 278','none',gold,2)+medallion(319,299,10)
 }
 // Wind loosens pieces of the roof over Rav Yosef’s meal.
 function shelter(){
  const beam=(x,y,h)=>g(x,y,p(`M0 0H19V${h}H0Z`,shade,light,2.5)+
   p(`M5 0V${h}M13 0V${h}`,'none',gold,1.4)+
   many(2,i=>g(0,i?h-22:20,p('M-3 0H22V10H-3Z',metal))))
  const frond=p('M-50 1Q-22 -9 42 2L-25 -26L-22 -12L-50 -19Z',jade,mint,1.6)+
   p('M-50 1L-9 22L-12 12L18 20L42 2Q-12 -7 -50 1Z','#214b45',mint,1.8)+
   p('M-54 2Q-7 -5 47 4M-24 0L-35 -13M-4 -1L-16 -16M-20 1L-7 11M3 1L17 12','none',gold,1.6)
  const roof=p('M152 93L277 43H676L614 93Z',jade,mint,3)+
   many(10,i=>p(`M${163+49*i} 93L${279+43*i} 43`,'none',gold,3))+
   p('M145 90H611L683 42V60L611 110H145Z',shade,light,3)+
   many(3,j=>many(7,i=>g(294+60*i-43*j,44+j*24,
    `<g transform="rotate(${i%2?9:-7})">${frond}</g>`)))
  const wind=p('M57 168C170 126 212 199 298 172C363 151 288 111 279 147','none',mint,4)+
   p('M36 193C146 145 236 255 388 174M96 211C199 201 252 253 319 224C356 208 379 220 370 244C364 259 337 253 348 239','none','#c2e4d9',3)
  const meal=p('M266 295H533L564 325H225ZM225 325H564V342H225Z',shade,light,2.5)+
   p('M257 342V361H277V342M512 342V361H532V342',metal)+
   oval(408,303,70,10,ink,gold)+p('M314 261Q407 298 502 261Q480 325 366 299Q332 293 314 261Z',jade,light,3)+
   oval(408,261,94,17,ink,light,2.5)+oval(408,265,78,11,'#b57845',gold,2)+
   p('M332 282Q408 309 484 282','none',gold,3)+medallion(408,292,13)
  const bits=[[351,124,-18],[391,152,20],[433,179,41],[405,205,76],[453,230,-23],[396,254,22],[429,263,-13],[374,266,8]]
  return p('M179 349L273 272H665L591 349Z','#193333',mint)+
   p('M274 67H666V272H274Z',hatch,jade,2)+
   p('M600 88L664 56V274L600 349Z',jade,mint,2)+
   many(10,i=>p(`M602 ${113+i*23}L670 ${69+i*22}`,'none',mint,1.6))+
   beam(259,58,214)+beam(656,42,235)+beam(171,89,270)+beam(584,91,268)+
   roof+wind+meal+bits.map(([x,y,a])=>g(x,y,`<g transform="rotate(${a})">${p('M-13 -4L16 -2L6 4L-15 2Z',metal,light,1.8)}</g>`)).join('')
 }
 // A chased copper jug pouring into a low basin.
 function basin(){
  const water='#b9e7dc'
  const jug=p('M37 -84C146 -131 187 -18 84 50L71 31C151 -37 114 -90 38 -60Z',metal,light,3)+
   p('M40 -71C134 -113 158 -15 79 41','none','#755239',2)+
   p('M-151 -111Q-128 -118 -102 -94Q-77 -76 -53 -88H47Q28 -41 67 -20C143 28 90 102 41 123H-46C-131 73 -115 3 -68 -27Q-51 -42 -63 -62C-111 -42 -114 -100 -151 -111Z',shade,light,3.2)+
   p('M-140 -108Q-101 -79 -106 -73Q-92 -60 -61 -76M-50 -71H36M-48 -55H36M-58 -34H48','none',gold,2)+
   p('M-60 -91H53V-79H-60ZM-53 -50H41V-40H-53ZM-45 118H42L61 132V141H-64V132Z',metal,light,2.4)+
   oval(-4,-92,56,9,ink,light)+
   p('M-80 -15Q-8 7 78 -13Q105 4 104 44Q-5 84 -104 44Q-104 10 -80 -15Z',jade,gold,2.4)+
   p('M-96 4Q-10 30 90 6M-100 33Q-8 72 101 33M-90 73Q-7 103 89 73M-79 88Q-8 113 72 88','none',light,2)+
   medallion(-72,25,15)+medallion(66,25,15)+medallion(-3,34,40)+
   p('M-72 5Q-32 27 -59 45M67 4Q32 26 52 46','none',gold,2.5)
  const stream=p('M338 151C286 157 306 224 279 279Q296 289 317 275C301 225 322 159 361 161Z','#579e98',water,2.4)+
   p('M341 154C299 159 309 234 290 275M346 159C297 195 317 245 303 278','none',water,3)+
   many(4,i=>g(i%2?337:274,203+16*i,p('M0 -8Q-10 6 0 8Q10 6 0 -8Z',mint,water,1.5)))
  return oval(310,357,205,16,ink,mint,1.5)+
   p('M95 277Q112 341 235 353V363H382V353Q508 344 522 277Z',shade,light,3)+
   p('M117 306Q310 361 499 306L471 329Q304 373 148 329Z',hatch,gold,2)+
   oval(309,277,213,33,metal,light,3)+oval(309,277,198,25,ink,light)+
   oval(309,281,185,20,jade,water,1.5)+oval(296,281,124,13,'none',mint,2)+oval(296,281,70,8,'none',water,2)+
   medallion(309,331,22)+medallion(189,320,13)+medallion(429,320,13)+
   stream+g(529,160,`<g transform="rotate(-34)">${jug}</g>`)+
   p('M256 281Q298 294 337 280M235 273Q208 279 226 284M364 274Q392 281 368 285','none',water,2.5)
 }
 // Midian. A stone well, wooden windlass, suspended bucket and trough.
 function well(){
  const course=(y,offset)=>g(400,y,p('M-159 0q159 52 318 0v28q-159 58 -318 0Z',shade,light,2)+
    many(6,j=>{const x=-147+j*53+offset;return p(`M${x} ${26-(x/159)**2*26}v28`,'none',gold,1.8)}))
  return sun(603,101,43)+hills()+p('M53 306Q356 245 748 300Q608 398 68 344Z',ink,mint)+
   pair(p('M264 239V72Q272 54 280 72V239Z',shade,light,3)+p('M270 90V239','none',gold))+
   p('M239 83H561V98H239Z',metal,light)+pair(oval(271,90,13,13,ink)+oval(271,90,6,6,gold))+
   many(9,j=>oval(379+5*j,91,5,16,shade,light))+
   course(298,17)+course(270,0)+course(242,17)+
   oval(400,239,172,35,metal,light,3)+oval(400,239,143,25,ink,light,2)+
   oval(400,245,122,16,jade,mint)+oval(400,245,70,8,'none',mint)+
   p('M400 101V138M370 182Q400 100 430 182','none',light,4)+
   p('M366 181H434L426 226Q400 237 374 226Z',shade,light,3)+
   oval(400,181,34,7,ink,light)+p('M371 202Q400 214 429 202M400 230v11','none',light,3)+
   p('M514 323L575 302L734 317L685 348L521 337Z',shade,light)+
   p('M514 323L685 337L734 317L725 353L681 373L523 358Z',jade,light,3)+
   p('M681 373L685 337M539 318L680 330L709 318Z',mint,light)
 }
 // An open scroll on two rollers. Bound volumes rest beside it.
 function scroll(){
  const roller=p('M207 78H233V342H207Z',metal,light,2.5)+p('M213 78V342','none','#775337',1.4)+
   p('M214 60V34M226 60V34M214 360V386M226 360V386','none',gold,3)+
   oval(220,69,25,11,shade,light,2.2)+oval(220,351,25,11,shade,light,2.2)+
   oval(220,29,10,10,metal,light,1.6)+oval(220,391,10,10,metal,light,1.6)
  const volume=(y,w,fill)=>p(`M${-w} ${y}H${w}V${y+19}H${-w}Z`,fill,light,2)+
   p(`M${-w+11} ${y}V${y+19}M${w-11} ${y}V${y+19}`,'none',gold,1.6)
  const sheet=p('M233 92Q400 74 567 92V328Q400 346 233 328Z','#e6cc98',light,3)+
   p('M254 109Q400 93 546 109V311Q400 327 254 311Z','none','#775337',2)+
   many(3,c=>many(9,i=>{
    const x=273+c*91,y=132+i*19
    return p(`M${x} ${y+(c-1)**2*5}h${i===8?44:(i+c)%4?72:63}`,'none','#654330',3.2)
   }))
  return p('M94 142Q400 -39 706 142','none',mint,2)+sheet+pair(roller)+
   g(662,301,volume(0,58,jade)+volume(-19,50,shade)+volume(-38,54,'#274a45')+medallion(0,-28,9))+
   g(128,320,volume(0,52,shade)+volume(-19,46,jade)+medallion(0,-9,9))
 }
 const draw={well,'cm-7-11':bench,'cm-276-2':sisters,'cm-190-7':field,'oc-55-1':cluster,
  'oc-55-6':siddur,'oc-640-4':shelter,'yd-381-3':basin,'oc-47-2':scroll}
 if(!Object.hasOwn(draw,id))return ''
 const defs=`<linearGradient id="metal"><stop stop-color="#795c31"/><stop offset=".37" stop-color="#ffe4ac"/><stop offset=".82" stop-color="#8d6a38"/><stop offset="1" stop-color="#deba7e"/></linearGradient>
 <linearGradient id="shade" x2="0" y2="1"><stop stop-color="#57533e"/><stop offset="1" stop-color="#17292a"/></linearGradient>
 <radialGradient id="grape" cx=".31" cy=".24" r=".81"><stop stop-color="#bd9286"/><stop offset=".49" stop-color="#775466"/><stop offset="1" stop-color="#251c32"/></radialGradient>
 <pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><path d="M0 0V7" stroke="#cda867" stroke-width="1.6"/></pattern>`
 const grid=`<g opacity=".38" stroke-dasharray="2 9">${p('M25 355H775M100 39V387M700 39V387M400 12V410M35 210H765','none',mint,1)}${oval(400,354,310,30,'none',mint,1)}</g>`
 const prefix='origin-'+variant+id+'-'
 return `<svg class="engraving" viewBox="0 0 800 420" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><defs>${defs}</defs>${grid}${draw[id]()}</svg>`
  .replaceAll('id="','id="'+prefix).replaceAll('url(#','url(#'+prefix)
}
