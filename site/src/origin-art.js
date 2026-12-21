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
 const draw={'cm-7-11':bench,'cm-276-2':sisters,'cm-190-7':field,'oc-55-1':cluster}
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
