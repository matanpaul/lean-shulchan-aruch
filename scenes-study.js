'use strict'
// Architectural plates and object studies. All coordinates use the 800 × 420 plate.
function studyScene(c,v){
 const line=(d,w=1.6,color=brass)=>traced(d,color,w)
 const shaded=(d,fill='shade',w=1.8)=>traced(d,brass,w,'url(#'+fill+')')
 const gold=d=>shaded(d,'metal'),hatch=d=>shaded(d,'hatch',1.2)
 const dim=(on,body)=>on?body:`<g opacity=".34">${body}</g>`
 const mirror=body=>`<g transform="translate(800 0) scale(-1 1)">${body}</g>`
 const glint=(x,y)=>beam(x,y,60)+ring(x,y,5,pale,pale)+traced(`M${x-19} ${y}h38m-19 -19v38`,pale,1)
 const fringe=(x,y)=>engrave(x,y,gold('M-7 0Q-16 13 0 27Q16 13 7 0Z')+
  repeat(6,j=>line(`M0 26Q${(j-2.5)*8} 40 ${(j-2.5)*5} 64`,1.7)))
 const sun=(x,y)=>engrave(x,y,beam(0,0,90)+ring(0,0,30,pale,'url(#hatch)')+ring(0,0,34,brass)+
  repeat(24,j=>rotated(0,0,j*15,line('M0 -39v-'+(j%2?8:16)))))
 const moon=(x,y)=>engrave(x,y,beam(0,0,59)+gold('M9 -38A40 40 0 1 0 39 12Q-19 20 9 -38Z')+glint(27,-16))
 const lamp=(x,y,size=1)=>group(x,y,size,gold('M-33 0H33L10 -11L6 -77H-6L-10 -11ZM-25 -77H25V-84H-25Z')+
  shaded('M-13 -84V-138Q0 -132 13 -138V-84Z')+line('M0 -134V-145M-13 -120Q-1 -130 0 -114L13 -122')+flame(0,-144)+rosette(0,-44,10))
 const arch=(x,y,z=1)=>group(x,y,z,shaded('M-55 0V-91Q-55 -138 0 -158Q55 -138 55 -91V0Z')+
  traced('M-44 0V-88Q-44 -128 0 -145Q44 -128 44 -88V0Z',brass,1.6,paper)+
  line('M-64 0H64M-60 -86H-44M44 -86H60',3)+rosette(0,-118,12))
 const city=(x,y,z)=>group(x,y,z,repeat(7,i=>{
  const h=[65,110,78,145,97,58,80][i]
  return engrave(i*60,0,traced(`M0 0V-${h}h62V0Z`,brass,1.4,paper)+
   (i%2?shaded(`M-3 -${h}q34 -80 68 0Z`,'hatch')+line(`M31 -${h+40}v-15`):line(`M-3 -${h}h68m-66 6h65`,2.4))+
   repeat(3,j=>engrave(12+j*18,-h+18,gold('M-4 16V4L0 0L4 4V16Z'))))
 })+line('M-10 0H432',4))
 switch(c.id){
 case '240-5-1-2':{
  // Two separate descriptions in the source, represented by woven lengths of cloth.
  const band=(x,y,a,w,type)=>rotated(x,y,a,
   shaded(`M-${w} -35H${w}L${w-15} 0L${w} 35H-${w}l15 -35Z`,type?'cross':'shade')+
   line(`M-${w-10} -27h${2*w-20}m-${2*w-20} 54h${2*w-20}`,2)+
   repeat(5,j=>rosette((j-2)*51,0,type?13:17))+hitBox(-w,-39,w*2,78))
  const stacked=v[0],side=v[2]
  return hot(0,band(210,stacked?120:175,stacked?0:-25,156,1)+band(210,stacked?215:175,stacked?0:25,156,0))+
   hot(2,band(side?506:595,172,side?90:-30,142,1)+band(side?655:595,172,side?90:30,142,0))+
   hot(1,dim(v[1],line('M212 307V350H309M587 318V350H492',2)+
    traced('M295 322H505L526 350L505 378H295L274 350Z',brass,2,paper)+lettering(400,362,'שניהם כאחד',33))+hitBox(268,307,266,88))
 }
 case '248-1-1-12':{
  const x=v[1]?378:249
  const water=repeat(5,i=>engrave(40,315+i*15,repeat(12,j=>line(`M${j*60} 0q15 -9 30 0t30 0`,1.5,i%2?patina:brass))))
  const wind=repeat(3,i=>line(`M65 ${61+i*29}h${104-i*22}q35 0 23 -22q-7 -10 -15 1`,2.3,pale))
  const hull=shaded('M-218 220Q-43 260 208 200L146 278H-163Z')+
   hatch('M-190 248Q-15 270 175 235L144 275H-160Z')+line('M-220 217Q-43 256 211 196M-169 277H148',5)+
   repeat(8,i=>ring(-139+i*39,256-9*Math.pow(i/7,2),6,pale,paper,2))
  const sail=shaded('M-13 0Q-66 116 -169 165Q-102 154 -13 199Z','hatch')+
   shaded(v[2]?'M9 0Q131 69 141 180Q78 153 9 192Q61 99 9 0Z':'M9 0L76 169L9 192Z')+
   repeat(6,j=>line(`M-18 ${j*28+26}L-${28+j*23} ${j*14+90}`,1))+
   (v[2]?repeat(4,j=>line(`M${23+j*9} ${25+j*10}Q${83+j*15} 105 ${33+j*30} 172`,1.3)):'')
  return water+city(571,293,.43)+
   hot(3,(v[3]?moon(690,83):sun(690,83))+hitBox(621,18,144,139))+
   hot(2,group(0,0,v[1]?1:.79,dim(v[2],wind)+hitBox(37,24,165,110)))+
   engrave(x,33,line('M0 0V240M-155 228V126M-193 224L-6 3L201 208',2)+
    hot(2,sail+hitBox(-86,42,194,152))+
    hot(0,gold('M-4 232V-12H4V232Z')+dim(v[0],shaded('M4 -10L91 0L4 19Z','cross'))+hitBox(-22,-18,123,54))+
    hot(1,hull+hitBox(-200,204,385,80)))+
   hot(4,engrave(690,270,dim(v[4],gold('M-60 32V-21H-48V32ZM48 32V-21H60V32Z')+line('M-56 -18Q0 32 56 -18',4))+hitBox(-66,-35,132,73)))
 }
 case '301-13-2-4':{
  const bow=traced('M395 122Q286 35 260 73Q237 118 395 122Q514 14 537 79Q541 122 395 122L303 232M395 122L484 252',brass,9)+rosette(395,122,23)
  const apron=shaded('M258 108Q400 154 540 108L629 336Q430 400 165 342Z')+
    repeat(12,i=>line(`M${263+i*24} 126L${183+i*39} 337`,1.1,patina))+
    shaded('M180 306Q398 364 614 298L627 334Q427 396 166 340Z','cross')
  return line('M61 86Q389 137 738 65',2)+
   hot(1,dim(v[1],apron+gold('M251 91Q392 123 545 87L549 126Q411 159 248 123Z'))+hitBox(190,250,413,111))+
   hot(0,dim(v[0],bow+line('M246 97Q129 47 72 192M544 99Q675 50 715 175',5))+hitBox(204,37,378,108))+
   hot(2,engrave(v[2]?396:650,231,shaded('M-72 -45Q-1 -35 72 -45Q70 56 0 78Q-70 56 -72 -45Z','hatch')+rosette(0,3,37)+(v[2]?glint(0,4):'')+hitBox(-75,-55,150,137)))
 }
 case '301-31-1-2':{
  const fold=v[6]
  return line('M400 18C357 18 366 78 400 57L608 133H192L394 57M400 18V9',5)+
   hot(0,dim(v[0],shaded('M367 55L261 91Q160 154 127 304L309 371L403 209L476 373L675 307Q622 155 545 95L431 53Q400 123 367 55Z')+
    repeat(10,i=>line(`M${283+i*7} 92Q${205+i*13} 190 ${157+i*17} ${310+i*6}M${513-i*7} 92Q${601-i*13} 190 ${648-i*17} ${309+i*6}`,1.4,patina))))+
   hot(3,dim(v[3],shaded('M267 96L365 53Q405 98 542 90Q533 145 427 190Q329 174 239 137Z','cross'))+hitBox(244,55,288,105))+
   hot(6,shaded(fold?'M128 304L299 244L311 372Z':'M128 304L389 139L311 372Z','hatch')+
    shaded(fold?'M675 307L512 248L477 372Z':'M675 307L429 141L477 372Z','hatch')+
    fringe(143,309)+fringe(654,313))+
   hot(7,dim(v[7],rosette(401,181,43)+glint(401,181))+hitBox(348,132,106,105))
 }
 case '554-25-1-2':{
  const cup=engrave(135,256,shaded('M-49 -70Q-48 16 0 21Q48 16 49 -70Z')+
   gold('M-9 21H9V66L38 80H-38L-9 66Z')+line('M-48 -68Q0 -86 48 -68Q0 -51 -48 -68')+rosette(0,-20,20))
  const herb=repeat(5,i=>rotated(647,324,i*23-53,line('M0 0V-135',2)+repeat(4,j=>engrave(0,-47-j*21,
   hatch('M0 0Q-28 -3 -32 -26Q-12 -27 0 0Q31 1 28 -28Q0 -23 0 0Z')))))
  return hot(2,city(218,223,.85)+arch(398,298,.77)+
   (v[2]?moon(557,64)+repeat(7,i=>line(`M${257+i*43} 82v47`,1,patina)):sun(554,62))+hitBox(198,67,389,179))+
   shaded('M128 302H669L747 359L694 374H97L52 359Z','hatch')+
   hot(0,dim(v[0],cup+shaded('M212 315Q311 255 400 317L389 342H218Z')+repeat(5,i=>line(`M${266+i*27} 302l-17 24`,3)))+hitBox(61,170,311,182))+
   hot(1,dim(v[1],herb+gold('M547 286H706Q698 346 625 346Q552 346 547 286Z')+rosette(625,313,20))+hitBox(542,151,187,192))
 }
 case '570-1-6-9':{
  const page=shaded('M84 49L415 70V334L84 315Z')+
   repeat(2,i=>rotated(86+i*329,191,0,gold('M-12 -153H12V156H-12ZM-19 -147H19V-132H-19ZM-19 130H19V144H-19Z')+rosette(0,150,14)+rosette(0,-151,14)))+
   repeat(7,i=>line(`M126 ${104+i*27}l${i%3===1?164:227} 12`,3))+
   line('M125 80L383 96V307L122 289Z')
  return hot(0,dim(v[0],page)+hitBox(72,33,355,250))+
   hot(5,engrave(v[5]?180:322,297,line('M-17 25L-48 90L-13 75L2 91L7 34L35 89L42 66L70 78L26 15',6)+
    (v[5]?line('M-34 -13L12 13M-31 5L4 -39',5):rosette(0,0,52)+glint(0,0))+hitBox(-50,-50,122,143)))+
   hot(1,dim(v[1],lamp(517,202,.86)+lamp(654,202,.86))+hitBox(458,17,247,178))+
   hot(6,dim(v[6],line('M469 335H731M506 352H694',4)+repeat(8,i=>engrave(481+34*i,291,
    gold('M-16 -2Q0 31 16 -2ZM-4 11H4V44H-4Z')+flame(0,-5,.83))))+hitBox(459,221,292,144))
 }
 case '574-5-1-2':{
  const windowLight=(x,y,on)=>engrave(x,y,dim(on,beam(0,-32,42)+line('M0 -6V-38',3,pale)+ring(0,-37,6,pale,pale))+
   `<ellipse rx="28" ry="9" fill="${paper}" stroke="${brass}"/>`)
  return city(87,197,1.08)+shaded('M134 197H534L716 338L528 388H56Z','hatch')+
   hot(2,repeat(7,i=>windowLight(304+144*Math.cos(.9*i),291+62*Math.sin(.9*i),v[2]))+hitBox(105,195,374,115))+
   hot(1,engrave(305,277,dim(v[1],shaded('M-67 9V-36H66V9ZM-67 -36Q0 -103 66 -36Z')+rosette(0,-24,16))+hitBox(-73,-85,149,104)))+
   hot(0,engrave(v[0]?654:479,v[0]?298:342,
    (v[0]?arch(0,0,1.19):'')+windowLight(0,0,true)+glint(0,-37)+hitBox(-65,-145,135,172)))
 }
 case '640-1-1-2':{
  // Front elevation, with furniture and a canopy that isolate the scope of the question.
  const roof=repeat(11,i=>engrave(150+i*45,66,rotated(0,0,-21,
   shaded('M0 35Q-48 0 0 -51Q33 -18 0 35Z','hatch')+line('M0 35V-45'))))
  const chair=engrave(280,311,shaded('M-51 -7V-120Q0 -163 51 -120V-7Z','cross')+
   gold('M-60 -16H60V0H-60ZM-50 0V53H-36V0ZM36 0V53H50V0Z')+rosette(0,-86,26))
  return shaded('M165 334V88H624V334Z')+repeat(23,i=>line(`M${175+i*20} 90V330`,1.2,patina))+
   repeat(2,i=>engrave(i?632:156,80,gold('M-11 -7H11V285H-11Z')))+
   hot(3,dim(v[3],roof+gold('M103 72H691V98H103Z'))+hitBox(110,26,575,78))+
   hot(2,group(v[2]?82:0,v[2]?91:0,v[2] ? .75 : 1,chair+hitBox(208,153,140,214)))+
   hot(4,engrave(510,249,line('M0 -159V-67',2)+shaded('M-56 -55L0 -80L56 -55V48L0 86L-56 48Z','cross')+
    ring(0,0,49,brass,paper)+(v[4]?lettering(0,24,'?',74)+beam(0,-26,36):rosette(0,0,27))+hitBox(-60,-87,120,180)))
 }
 case '640-1-2-3':{
  // A table seen from above under a lattice of leaves.
  const palm=repeat(9,j=>engrave(j*31,0,rotated(0,0,22,hatch('M0 0Q-42 58 -6 124Q40 44 0 0Z')+line('M0 0L-6 124',1.6))))
  const base=shaded('M146 88H652L726 224L646 360H146L68 224Z')+
   line('M154 101H642L709 224L638 347H154L84 224Z',2)+
   repeat(15,i=>line(`M${160+i*34} 103V346`,.85,patina))
  const dish=(x,on,left)=>engrave(x,228,ring(0,0,99,brass,paper,2)+ring(0,0,93,pale,'url(#cross)')+
   ring(0,0,76,brass,paper)+dim(on,left?shaded('M-46 31L-16 -41L52 -30L31 46Z','hatch')+lettering(0,21,'?',62):
    gold('M0 -65A65 65 0 0 0 0 65Z')+ring(0,0,65,brass))+hitBox(-95,-96,190,192))
  return base+hot(1,dim(v[1],engrave(147,27,palm)+mirror(engrave(147,27,palm)))+hitBox(98,17,610,91))+
   hot(0,dish(249,v[0],true))+hot(2,dish(552,v[2],false))
 }
 case '640-1-1-3':{
  // Section through a reed shelter, with a two-leaf partition.
  const screen=(x,w)=>engrave(x,108,shaded(`M0 0H${w}V226H0Z`,'cross')+
   repeat(6,i=>line(`M${w*i/6} 0V225`,2))+gold(`M0 0H${w}V13H0ZM0 215H${w}V226H0Z`))
  return shaded('M86 317L260 188H543L718 317L546 381H259Z','hatch')+
   repeat(3,i=>arch(283+i*117,281,1.03))+
   hot(3,dim(v[3],shaded('M96 96L234 23H564L706 96Z','cross')+
     repeat(15,i=>line(`M${238+23*i} 22L${102+i*42} 94`,3))+gold('M87 90H715V110H87Z'))+hitBox(145,22,509,88))+
   hot(4,screen(111,v[4]?155:286)+screen(v[4]?531:399,v[4]?155:287)+hitBox(115,117,147,202))+
   hot(2,engrave(398,357,shaded('M-79 -14H79L101 25H-101Z')+dim(v[2],repeat(2,i=>rotated(i?21:-21,-19,i?10:-10,
    gold('M-9 12Q-15 -42 0 -38Q16 -37 10 12Z'))))+hitBox(-80,-56,163,87)))
 }
 case '671-5-3-4':{
  const wall=(x,y,w,h)=>engrave(x,y,shaded(`M0 0H${w}V${h}H0Z`)+repeat(Math.floor(h/25),i=>line(`M0 ${i*25}h${w}`,1,patina)+
   repeat(Math.floor(w/53),j=>line(`M${(i%2?16:38)+53*j} ${i*25}v25`,1,patina))))
  const upper=wall(126,32,307,147)+line('M106 29H451M111 177H449',7)+repeat(3,i=>arch(185+94*i,161,.73))
  const court=shaded('M131 337H647L748 392H59Z','hatch')+wall(427,203,231,134)+line('M432 200H674',5)
  return hot(0,dim(v[0],court)+hitBox(425,198,239,120))+
   hot(3,dim(v[3],upper)+(!v[2]&&v[3]?lamp(282,157,.51):'')+hitBox(123,29,309,142))+
   wall(126,181,307,161)+
   hot(4,arch(212,344,.94)+dim(!v[4],shaded('M174 342V263Q210 193 251 263V342Z','cross'))+hitBox(151,207,120,145))+
   hot(2,arch(551,343,1.24)+(!v[2]?shaded('M497 343V234Q548 148 605 234V343Z','cross'):lamp(575,344,.65)+line('M428 337L523 363L584 354',3))+
    hitBox(481,144,154,211))+
   hot(1,engrave(357,307,shaded('M-53 0H53L64 23H-66Z')+dim(v[1],lamp(0,0,.53))+hitBox(-55,-101,113,136)))
 }
 case '689-3-1-3':{
  const roller=(x,y,z)=>group(x,y,z,gold('M-25 -135H25V137H-25ZM-37 -148H37V-131H-37ZM-37 129H37V146H-37Z')+
    rosette(0,-158,17)+rosette(0,154,17)+line('M-14 -116V120M16 -114V116',1.6,paper))
  const page=shaded('M153 73Q305 102 451 65L512 334Q302 383 149 328Z')+
   repeat(3,i=>engrave(193+i*94,119-(i===2?12:0),repeat(14,j=>line(`M0 ${j*14}h${j%4===0?47:70}`,j%5===0?4:2))))+
   roller(134,202,1)+roller(482,202,1.09)
  return hot(2,dim(v[2],page)+hitBox(101,45,419,313))+
   hot(1,engrave(653,195,dim(v[1],traced('M-26 119C-60 47 -122 -116 1 -124C99 -131 94 -26 59 23C30 62 38 108 0 126Q-15 132 -26 119Z',brass,3,'url(#shade)')+
   line('M-42 -33Q-57 -94 -8 -99C75 -114 64 -10 22 26Q-23 73 -5 100M-37 -6Q-13 -19 0 -3Q10 13 -29 33M-23 -19Q1 -68 36 -58',3)+glint(-5,8))+
   repeat(3,i=>line(`M${-129+i*13} -50q34 46 0 94`,2,v[1]?pale:patina))+hitBox(-137,-131,228,268)))+
   hot(4,rotated(309,278,-23,gold('M-152 -6H113L127 -13L160 -2L122 9L112 5H-152Z')+rosette(-122,0,20)+
    (v[4]?glint(136,0):'')+hitBox(-144,-31,302,65)))
 }
 default:throw Error('Missing study illustration '+c.id)
 }
}
