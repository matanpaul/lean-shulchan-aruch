'use strict'
// Each target is a fact in its own pair. The other facts stay independently editable.
function earlyScene(c,v){
 const edge=(d,w=1.6,col=brass)=>traced(d,col,w)
 const fill=(d,texture='shade',weight=2)=>traced(d,pale,weight,'url(#'+texture+')')
 const gold=d=>fill(d,'metal')
 const dark=d=>traced(d,brass,1.6,paper)
 const grain=d=>fill(d,'hatch',1)
 const trim=d=>fill(d,'cross',1.4)
 const ghost=(on,art)=>on?art:`<g opacity=".36">${art}</g>`
 const shine=(x,y,r=57)=>beam(x,y,r)+ring(x,y,4,pale,pale)
 const oval=(x,y,a,b,inner='none',stroke=brass,w=1.5)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${inner}" stroke="${stroke}" stroke-width="${w}"/>`
 const tassel=(x,y,scale)=>group(x,y,scale,
  ring(0,0,11,pale,paper,3)+edge('M0 0q-15 17 0 35q10 -6 1 -35M0 20V93',4)+
  repeat(6,j=>gold(`M-7 ${30+j*10}l14 -3v6l-14 3Z`))+
  repeat(8,j=>edge(`M0 87q${j*4-13} 23 ${j*8-32} ${43+(j%3)*6}`,2,pale)))
 const pageLines=(x,y,width,n)=>engrave(x,y,repeat(n,j=>edge(`M0 ${j*13}h${width-(j%3)*10}`,2)))
 const drop=(x,y,scale=1)=>group(x,y,scale,
  traced('M0 -41C-6 -15 -24 -7 -24 10A24 24 0 0 0 24 10C24 -7 5 -16 0 -41Z',pale,2,'#28494b')+
  edge('M-12 18Q-20 7 -8 -9',3,pale)+shine(7,8,30))
 const pen=(x,y,ang,scale=1)=>group(x,y,scale,rotated(0,0,ang,
  fill('M-3 -19Q-62 -120 -36 -177L-21 -160L-32 -187Q-22 -211 23 -245Q56 -139 28 -88L11 -71L25 -78Q17 -47 2 -20Z','hatch')+
  edge('M-2 0Q2 -141 23 -245',4,pale)+repeat(7,i=>edge(`M${2+i*1.5} ${-75-i*18}l${-26-i*1.3} -27`))))
 const nib=gold('M-26 -6L-16 -44H16L26 -6Z')+fill('M-50 -12H50L67 31L55 85H-55L-67 31Z')+
  gold('M-43 -46H43V-30H-43ZM-71 79H71V94H-71Z')+trim('M-63 18H63L60 63H-60Z')+rosette(0,38,21)
 const roll=(x,y,a,scale=1)=>group(x,y,scale,rotated(0,0,a,
  fill('M-84 -85H84V85H-84Z')+pageLines(-57,-58,48,10)+pageLines(11,-58,48,10)+
  repeat(2,i=>engrave(i?83:-83,0,gold('M-11 -98H11V98H-11ZM-18 -99H18V-84H-18ZM-18 85H18V99H-18Z')+
   rosette(0,-108,11)+rosette(0,108,11)))))
 switch(c.id){
 case '15-5-2-4':{
  // Torn diagonal selvage, stitched across the cut. An intact band can survive at the top.
  const field='M111 63H584V110L544 124L540 145L483 159L476 183L414 201L412 220L340 237L331 257L272 270L262 300L202 314L198 346H111Z'
  const piece='M605 126V361H226V329L277 310L288 283L346 274L355 249L428 234L430 216L488 198L498 174L553 161L561 139Z'
  const stitches=repeat(6,j=>rotated(268+j*57,299-32*j,-28,
   ring(0,-23,4,brass,paper)+ring(0,24,4,brass,paper)+
   (v[1]?edge('M0 -23Q-10 -4 0 24',4,pale)+edge('M5 -23Q-5 -4 5 24',2):'')))
  return turn(-5,fill(field)+ghost(v[3],grain(field))+fill(piece)+trim('M247 315H563V152L581 144V336H247Z')+
   edge('M127 289V78H566M591 135V349H241',3)+rosette(188,136,42)+
   hot(1,stitches+edge('M557 137Q520 -14 347 96T73 161Q17 143 85 89',2)+
    rotated(202,92,-15,gold('M-126 0L111 -7Q160 0 111 7Z')+oval(112,0,11,2,paper,paper))+
    traced('M253 312L563 132','transparent',62))+
   hot(0,(v[0]?gold('M566 97H605V137L567 153Z')+shine(585,124):edge('M573 113l13 6M581 129l9 7'))+
    hitBox(551,53,110,116))+
   hot(2,rotated(559,307,v[2]?-52:-84,ghost(v[2],tassel(0,0,.90)))+hitBox(520,265,190,117)))
 }
 case '17-2-1-10':{
  const cloth=fill('M89 55H711L734 265Q399 298 66 265Z')+
   repeat(21,i=>edge(`M${100+i*30} 57l${(i-10)*1.6} 179`,.9,'#8b8269'))+
   trim('M83 87H717L721 112H79ZM71 227Q400 249 729 227L732 254Q400 275 68 254Z')+
   gold('M59 43H741V58H59Z')+rosette(57,50,20)+rosette(743,50,20)
  return cloth+hot(4,ghost(v[4],roll(400,147,0,.9))+(v[4]?shine(400,145,90):'')+hitBox(280,25,240,224))+
   repeat(4,i=>hot(i,engrave(103+198*i,i===0||i===3?248:262,ghost(v[i],tassel(0,0,.93))+
    (v[i]?shine(0,48):'')+hitBox(-55,-35,110,170))))
 }
 case '53-19-6-7':{
  const arch=fill('M234 344V168Q234 61 400 24Q566 61 566 168V344Z')+
   trim('M259 336V169Q259 86 400 44Q541 86 541 169V336Z')+
   dark('M278 341V170Q278 95 400 58Q522 95 522 170V341Z')+
   repeat(2,j=>engrave(241+j*318,0,gold('M-13 335V151H13V335ZM-22 134H22V151H-22ZM-21 334H21V356H-21Z')))
  const stand=fill('M287 225H513L471 264V347H329V264Z')+gold('M277 214H523V228H277ZM303 340H497V358H303Z')+
   rosette(400,292,40)+roll(400,161,0,.46)
  const light=(x,y)=>engrave(x,y,oval(0,0,32,11,paper)+edge('M0 -2V-66',3,pale)+shine(0,-66))
  return arch+stand+
   hot(1,fill('M44 260H224V338H44Z')+trim('M56 270H212V324H56Z')+
    repeat(3,i=>light(79+i*55,253))+seal(129,296,v[1],32)+hitBox(39,156,182,194))+
   hot(0,ghost(v[0],light(659,310))+hitBox(603,214,115,135))+
   hot(4,rotated(633,114,8,fill('M-59 -51H59V55H-59Z')+pageLines(-41,-34,76,4)+rosette(1,36,24)+
    (v[4]?shine(1,36)+edge('M-39 -34L43 1M-39 1L43 -34',3,pale):'')+hitBox(-72,-61,144,128)))
 }
 case '90-12-1-3':{
  const shul=fill('M58 157H276V327H58Z')+gold('M43 146H291V163H43ZM70 143Q75 81 167 45Q259 81 264 143Z')+
   edge('M166 42V22M116 142Q120 72 167 45Q214 72 218 142M167 45V142')+rosette(167,43,15)+
   repeat(2,i=>engrave(89+156*i,198,trim('M-16 84V0Q0 -39 16 0V84Z')))
  return shul+hot(2,dark('M125 326V232Q167 152 209 232V326Z')+
   (v[2]?shine(167,270,87)+gold('M192 227L221 209V306L192 326Z'):fill('M130 327V230Q167 174 204 230V327Z','cross'))+
   hitBox(116,186,110,160))+
   hot(3,ghost(v[3],fill('M528 135L639 64L754 135V321H528Z')+gold('M495 144L638 48L778 144H759L638 71L520 144Z')+
    repeat(9,j=>engrave(548+j*23,152,fill('M0 0H16V136H0Z')))+roll(638,220,0,.76))+
    (v[3]?shine(640,219):'')+hitBox(509,62,255,264))+
   hot(1,ghost(v[1],repeat(12,i=>engrave(180+i*39,320+46*Math.sin(i*.26)+6*(i%2),
    rotated(0,0,-72-i*3,oval(0,0,5,10,'url(#metal)')+ring(0,16,4,pale,brass)))))+
   hitBox(180,318,455,79))
 }
 case '111-1-7-8':{
  const leaf=fill('M0 0Q-95 -63 -211 -20V243Q-95 203 0 261Z')+
   repeat(4,i=>edge(`M-211 ${246+i*4}q116 -40 211 17`))+
   repeat(14,i=>edge(`M-184 ${49+i*12}q72 -18 156 10`,1.4))+
   rosette(-109,12,25)
  const lights=repeat(2,i=>engrave(101+57*i,323,gold('M-29 0Q0 -14 -9 -69H9Q0 -14 29 0ZM-15 -69V-184H15V-69Z')+
    rosette(0,-57,11)+(v[2]?flame(0,-184,1.3):edge('M0 -184v-16',3))))
  return hot(0,engrave(406,98,fill('M-228 -28H-10L0 -16L10 -28H228V268H20Q0 281 -20 268H-228Z')+
    leaf+'<g transform="scale(-1 1)">'+leaf+'</g>'+
    ghost(v[0],gold('M17 -5L40 -9V294L26 282L17 299Z'))))+
   hot(2,lights+hitBox(58,60,119,285))+
   hot(1,engrave(654,94,ghost(v[1],gold('M15 -64A71 71 0 1 0 59 43Q-47 58 15 -64Z')+
    rosette(23,0,24)+shine(23,0,58))+hitBox(-68,-77,161,161)))
 }
 case '161-2-3-6':{
  // Four extended fingers and an opposed thumb, viewed from above.
  const palm=fill('M223 379Q243 322 178 246L103 168Q88 136 120 142Q142 148 191 195L148 87Q145 53 174 60L240 169L221 56Q219 26 248 34L288 158L290 53Q298 29 319 45L339 176L367 101Q384 77 399 101Q397 124 379 189Q365 224 361 276L362 379Z')+
   edge('M239 316Q277 231 193 196M321 198Q274 183 222 202M244 346Q302 326 349 339M156 111L179 100M228 106L252 101M295 97L316 95M360 151L381 155')+
   trim('M213 335Q276 350 372 331V382H213Z')
  const ink=group(294,251,v[1] ? .69 : 1.45,ghost(v[2],dark('M-43 -7Q-8 -28 -17 -61L6 -26Q25 -47 42 -27Q34 -4 55 13Q2 11 12 51L-9 25Q-63 58 -36 20Z')+
   repeat(8,i=>rotated(0,0,i*45,ring(0,-54,3,brass,paper)))))
  return palm+hot(1,ink+hitBox(209,172,152,162))+
   hot(2,rotated(510,237,-16,ghost(v[2],nib)+hitBox(-70,-58,140,166)))+
   hot(5,(v[5]?pen(504,215,42,1.04):pen(475,138,93,1.06))+
    hitBox(536,43,189,175))+
   hot(3,ghost(v[3],drop(671,308,1.32))+hitBox(611,236,116,145))
 }
 case '161-2-1-6':{
  const cloth=fill('M89 84L561 52L565 313L147 354Z','cross')+edge('M102 96L544 68M151 337L548 296',4)
  const lens=rotated(339,182,-45,gold('M-14 138H14V357H-14ZM-23 172H23V209H-23Z')+
   repeat(11,i=>edge(`M-13 ${223+i*11}h26`,2,paper))+rosette(0,344,25))+
   ring(339,182,154,pale,'url(#metal)',3)+ring(339,182,144,pale,paper,3)+ring(339,182,134,brass,'url(#shade)')+
   repeat(22,i=>edge(`M${255+i*4} ${112+i*2}q101 -48 128 44q19 68 -40 96`,1.1,'#839791'))
  const mark=group(340,184,v[1] ? .6 : 1.32,ghost(v[2],dark('M-82 12Q-57 -31 -48 -4Q-4 -76 43 -71Q13 -34 75 -13Q44 -10 57 51Q-4 27 -41 72Q-39 15 -82 12Z')+
   repeat(8,i=>rotated(0,0,i*45,edge('M0 0Q7 18 4 33',1,patina)))))
  return cloth+lens+hot(5,ghost(v[5],roll(659,155,11,.8))+hitBox(579,54,150,205))+
   hot(1,mark+hitBox(230,69,220,221))+
   hot(2,ghost(v[2],repeat(3,i=>engrave(657,322,turn(i*48,grain('M0 0Q3 -67 56 -64Q53 -24 0 0Z'),0,0))))+hitBox(591,258,156,123))
 }
 case '161-2-2-7':{
  const basin=fill('M84 252Q112 372 299 375Q481 377 526 252Z')+
   trim('M109 293Q295 348 500 293L471 326Q290 374 141 326Z')+
   oval(305,252,222,48,paper,pale,3)+repeat(5,i=>oval(305,252,44+i*38,7+i*7,'none',patina))+
   rosette(304,338,30)
  const cloth=fill('M580 168L722 216L653 372L512 339Z')+trim('M529 298L671 338L659 361L519 325Z')+
   repeat(12,j=>edge(`M${514+j*12} ${340+j*3}l-14 24`))
  return basin+pen(306,161,69,1.5)+hot(2,ghost(v[2],drop(305,210,.92)+shine(305,252,45))+
   hitBox(217,141,166,166))+
   hot(0,ghost(v[0],cloth)+hitBox(560,177,146,169))
 }
 case '204-7-1-3':{
  const pitcher=rotated(254,144,32,
   edge('M-56 -61Q-174 -113 -133 13Q-116 75 -87 65',14)+
   fill('M-74 -88H55L129 -43Q72 -47 68 -10C217 118 11 215 -80 138Q-169 64 -60 -10Z')+
   trim('M-106 37Q8 95 118 43L116 106Q3 155 -110 96Z')+rosette(9,88,36)+
   gold('M-75 -86H61L124 -54L51 -74H-78ZM-57 -4H65V9H-57Z'))
  const goblet=engrave(494,277,fill('M-83 -39Q-77 37 0 48Q78 40 83 -39Z')+oval(0,-39,83,16,paper)+
   gold('M-76 -21Q0 7 76 -21L66 -5Q0 18 -66 -5ZM-9 42H9V75L45 85H-45L-9 75Z')+rosette(0,22,19))
  return hot(0,ghost(v[0],pitcher)+hitBox(122,41,241,280))+
   hot(3,ghost(v[3],traced('M379 176Q450 168 483 235','#8dc6c5',9)+edge('M379 173Q450 166 481 236',2,pale))+
    hitBox(359,116,166,110))+
   hot(1,goblet+(v[1]?shine(493,238,83)+repeat(5,i=>rotated(492,235,28*i-43,edge('M0 -31v-13',2,pale))):'')+
    hitBox(414,224,166,153))
 }
 case '204-7-2-4':{
  const glass=rotated(244,254,-66,fill('M-80 -122H80L57 119H-57Z')+
   trim('M-72 -84H72L68 -41H-68Z')+oval(0,-121,80,19,paper,pale,2)+
   gold('M-57 105H57V124H-57Z')+edge('M-49 -34L-35 97M-42 -34L-27 97'))
  const bread=rotated(536,182,-16,fill('M-137 8Q-132 -65 0 -65Q132 -65 137 8Q115 78 0 78Q-115 78 -137 8Z')+
   repeat(5,i=>rotated(48*i-96,-9,i%2?35:-28,grain('M-17 -31Q-37 -3 0 49Q30 11 17 -31Q0 -47 -17 -31Z'))))
  const ripple=repeat(6,i=>oval(486,327,39+i*40,6+i*7,'none',v[1]?pale:patina))
  return hot(2,ghost(v[2],bread)+hitBox(402,88,280,158))+
   hot(0,ghost(v[0],glass)+hitBox(102,138,252,161))+
   hot(1,ripple+(v[1]?shine(480,329,94)+drop(480,299,.78):'')+hitBox(389,265,283,110))
 }
 case '204-12-3-4':{
  const wheat=(x,y,angle)=>rotated(x,y,angle,edge('M0 126V-114',3)+
   repeat(7,j=>engrave(0,42-j*20,
    grain('M0 0Q-25 0 -31 -31Q-9 -31 0 0Q8 -31 31 -31Q28 0 0 0Z')+
    edge('M-31 -31l-5 -20M31 -31l5 -20'))))
  const bowl=fill('M272 213Q294 352 505 359Q693 354 725 213Z')+
   trim('M294 268Q498 325 701 268L675 302Q483 351 319 302Z')+
   oval(498,210,226,51,paper,pale,3)+rosette(496,307,37)
  const mixture=repeat(3,j=>repeat(9,i=>rotated(356+36*i,188+j*19,i*23+j*12,
   oval(0,0,16,6,v[0]?'url(#metal)':'url(#shade)'))))
  return hot(4,ghost(v[4],wheat(143,197,-22)+wheat(206,185,5)+wheat(252,201,23))+
    gold('M161 249H230L221 276H181Z')+hitBox(56,38,221,309))+
   hot(3,ghost(v[3],rotated(506,194,37,gold('M-11 0V-195Q0 -222 11 -195V0Z')+rosette(0,-193,20)))+
   hitBox(469,24,228,150))+
   hot(0,bowl+mixture+(v[0]?shine(500,307):'')+hitBox(305,183,395,159))
 }
 default:throw Error('Unknown early comparison '+c.id)
 }
}
