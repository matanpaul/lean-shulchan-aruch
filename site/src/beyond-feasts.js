'use strict'
// Architectural details, ritual objects and festival scenes from OC 357–690.
;(()=>{
 const shade='url(#shade)',mesh='url(#cross)',hatch='url(#hatch)',gold='url(#metal)',jade='#386961'
 const g=group,at=engrave,r=repeat,l=traced,txt=lettering
 const p=(d,fill=shade,c=brass,w=2)=>l(d,c,w,fill)
 const box=(x,y,w,h,f=shade,c=brass)=>p(`M${x} ${y}h${w}v${h}h${-w}Z`,f,c)
 const oval=(x,y,a,b,f=paper,c=brass,w=1.7)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${c}" stroke-width="${w}"/>`
 const both=f=>f+`<g transform="scale(-1 1)">${f}</g>`
 const lineOf=(n,x,y,dx,fn)=>r(n,i=>at(x+(i-(n-1)/2)*dx,y,fn(i)))
 const pointing=(x,y,a=0)=>rotated(x,y,a,p('M-22 -10L0 0L-22 10L-15 0Z',pale))
 const measure=(x,y,h,n)=>at(x,y,l(`M-12 0h24M0 0v${h}m-12 0h24`,patina,2)+txt(41,h/2+10,n,31))
 const windows=(n,x,y,gap)=>lineOf(n,x,y,gap,()=>p('M-17 0V-40Q-17 -53 0 -62Q17 -53 17 -40V0Z',paper)+p('M-12 -5V-40Q-12 -50 0 -55Q12 -50 12 -40V-5Z',mesh)+beam(0,-29,28))
 const doorway=(x,y,k=1)=>g(x,y,k,p('M-41 0V-91Q-41 -126 0 -144Q41 -126 41 -91V0Z',mesh)+p('M-32 0V-91Q-32 -121 0 -134Q32 -121 32 -91V0Z',paper)+box(-49,-4,98,7,gold))
 const bricks=(w,h)=>box(0,0,w,h)+r(Math.floor(h/20),i=>at(0,i*20,l(`M0 0H${w}`+r(Math.floor(w/45),j=>`M${j*45+10+20*(i%2)} 0v20`),patina,.85)))
 const lantern=(x,y,k=1)=>g(x,y,k,flame(0,-49,.86)+p('M-36 -50Q-28 -21 0 -23Q30 -21 36 -50Z',mesh)+p('M-9 -22V-13L-37 -4V0H37V-4L9 -13V-22Z',gold)+oval(0,-49,37,6,gold))
 const figure=(x,y,k=1)=>g(x,y,k,oval(0,0,46,8,hatch)+p('M-41 -6L-32 -71Q-30 -105 0 -106Q30 -105 32 -71L41 -6Q0 9 -41 -6Z')+both(l('M10 -94L15 -3M21 -83L31 -6M2 -24L32 -53',brass,2))+ring(0,-131,23,pale,gold,2)+p('M-23 -140Q0 -166 23 -140V-135Q0 -147 -23 -135Z',paper))
 const book=(x,y,k=1,alt=false)=>g(x,y,k,both(p('M0 -43Q30 -64 83 -52V48Q35 38 0 58Z',hatch)+p('M0 -48Q30 -75 77 -60V37Q35 30 0 52Z',paper)+r(alt?6:9,i=>l(`M10 ${-38+i*(alt?14:9)}q22 -10 ${alt?30+8*(i%4):57} -9`,alt?pale:brass,alt?4:2))+l('M0 -42V55',pale,3)))
 const ray=(x,y)=>at(x,y,ring(0,0,18,pale,gold)+beam(0,0,47)+r(12,i=>turn(i*30,l('M0 -26v-9',brass,2),0,0)))

 bxScene('oc-357-2',['A channel for water','מים בסילון'],['Wood','עץ'],['Porous clay','חרס נקבובי'],[535,241],a=>{
  const base=a?'#9c543b':shade
  const pores=a?r(62,i=>ring(19+((i*83)%486),14+(i*19%58),2+i%3,'#c18b6a',paper,1)):r(9,i=>l(`M0 ${i*9}q76 9 156 0t165 0t199 0`))
  return g(113,145,1,turn(8,p('M0 0L69 -65H586L520 0Z','#254a50')+r(8,i=>l(`M${83-i*7} ${-57+i*7}q70 6 148 0t154 0t170 0`,patina,2))+
   p('M520 0L586 -65V24L520 91Z',base)+box(0,0,520,91,base)+pores+box(0,-5,520,8,gold)+box(0,87,520,6,gold)+
   r(3,i=>at(152+i*108,-32,l('M-28 0H26',pale,2)+pointing(31,0))),0,0))+
   r(3,i=>at(203+i*29,67+i*4,p('M0 0C-30 52 30 52 0 0Z',jade,pale)))
 })
 bxScene('oc-363-12',['Marking the alley','לחי בפתח המבוי'],['Thicker post','לחי עבה'],['Same width, new color','עובי זהה, צבע שונה'],[342,123],a=>{
  const w=a?60:94
  return at(81,103,bricks(188,240))+at(544,103,bricks(174,240))+windows(2,172,219,66)+windows(2,631,219,66)+
   box(269,103,60,240)+box(273,108,52,230,mesh)+box(329,103,w,240,a?jade:shade)+box(334,109,w-10,228,a?hatch:mesh)+
   r(2,i=>box(326,101+i*233,w+6,10,gold))+l('M426 354L506 248M544 342L543 248M470 317H542',patina,2)+
   l(`M269 91V60M329 91V60M${329+w} 91V60M269 74H${329+w}`,pale,2)
 })
 bxScene('oc-370-7',['Houses in a row','בית לפנים מבית'],['Ten houses','עשרה בתים'],['Six houses','שישה בתים'],[244,267],a=>{
  const n=a?6:10,dx=650/n
  return lineOf(n,400,224,dx,i=>g(0,0,dx/100,
   box(-49,-91,98,181,i>=n-2?jade:shade)+p('M-57 -91L0 -142L57 -91Z',hatch)+box(-53,-90,106,8,gold)+
   windows(2,0,-12,40)+doorway(0,90,.57)+(i>=n-2?beam(0,54,65):pointing(15,57))))
 })
 bxScene('oc-372-8',['Within three of the top','פחות משלושה עד ראש הכותל'],['Wall of ten','כותל בגובה עשרה'],['Wall of eleven','כותל בגובה אחד עשר'],[349,126],a=>{
  const n=a?11:10, h=n*26, y=350-h, top=y+70
  return at(387,y,bricks(185,h))+box(373,y-5,212,12,gold)+measure(615,y,h,n)+measure(286,y,70,'< 3')+
   at(0,top,r(2,i=>p(`M${305+i*82} 0l-125 ${350-top}h13L${318+i*82} 0Z`,gold))+
   r(n-3,i=>box(310-125*(i+1)/(n-2),25*(i+1),79,7,hatch)))+beam(392,top,45)
 })
 bxScene('oc-372-13',['Between the ladders','בין הסולמות'],['Straw in the gap','קש ברווח'],['Fixed rungs','שלבי עץ קבועים'],[463,187],a=>
  lineOf(2,400,63,222,()=>both(box(57,0,14,276,gold))+r(7,i=>box(-57,22+i*37,114,14,mesh)))+
  (a?r(7,i=>box(360,85+i*37,80,14,gold)):r(27,i=>l(`M${366+2.6*i} 327q${i%2?21:-27} -73 0 -140t0 -126`,i%3?brass:patina,1.6))+r(3,i=>box(356,95+i*101,88,7,mesh)))+
  l('M218 350v21m0 -10h364m0 -11v21',patina,2)+ring(400,361,21,brass,paper)+txt(400,370,4,27))
 bxScene('oc-409-3',['A stem that might snap','גבעול רך'],['Rooted reed','קנה מחובר'],['Another stalk','גבעול אחר'],[466,142],a=>
  oval(400,333,234,24,hatch)+at(400,334,r(15,i=>l(`M0 0q${(i-7)*3} ${-10+i} ${(i-7)*19} ${15+i%4*6}`,brass,2))+
  p('M-10 0Q-30 -180 42 -252L52 -244Q-11 -174 10 0Z',gold)+
  r(5,i=>rotated([1,-5,-6,-2,10][i],-33-i*42,i%2?-53:55,a?p('M0 0Q-70 -95 0 -153Q70 -95 0 0Z',jade)+l('M0 0V-145'+r(6,j=>`M-25 ${-45-j*14}l25 15l25 -15`),brass,1.5):p('M0 0Q-20 -109 9 -167Q3 -58 0 0Z',hatch)))+
  (a?rosette(53,-252,43):rotated(46,-247,43,oval(0,-24,14,37,mesh)))) )

 const chick=(x,y,k)=>g(x,y,k,l('M-10 -17L-18 0h-14M12 -19L5 0H-7',pale,4)+oval(0,-56,63,45,shade)+ring(-43,-105,35,pale,shade,2)+ring(-53,-111,5,pale,pale)+p('M-75 -111L-102 -95L-75 -92Z',gold)+p('M-28 -53Q-28 -93 58 -69Q6 -11 -28 -53Z',mesh))
 const loaf=(x,y,k)=>g(x,y,k,oval(0,0,84,56,'#b07736',pale)+oval(0,9,82,45,hatch)+r(3,i=>at(-34+34*i,-38,p('M8 0Q-20 18 -11 42Q-7 20 8 0Z',pale))))
 const matzah=(x,y,k)=>g(x,y,k,oval(0,8,137,48,gold)+oval(0,0,137,48,'#d9b070',pale)+r(7,i=>{
  const n=13-Math.abs(i-3)*2
  return lineOf(n,0,11*(i-3),19,()=>oval(0,0,3.3,1.8,paper,'#966731'))
 }))
 bxScene('oc-422-2',['Voices in Hallel','קולות בהלל'],['Two join the leader','שניים מצטרפים'],['Three join the leader','שלושה מצטרפים'],[469,246],a=>
  oval(400,310,287,55,shade)+oval(400,310,267,47,mesh)+figure(400,192,.97)+book(400,164,.65)+
  lineOf(a?3:2,400,332,160,()=>figure(0,0,1)+book(0,-54,.71)))
 bxScene('oc-438-1',['Who left the crumbs?','מי השאיר פירורים?'],['Mouse','עכבר'],['Crumb-scattering bird','ציפור שמפוררת'],[483,111],a=>
  loaf(186,225,1.24)+r(14,i=>rotated(277+i*14,281-i*3%29,i*72,box(-5,-5,10,10,gold)))+
  (a?g(569,298,1.6,turn(-22,chick(0,0,1),0,0)):at(551,245,l('M84 -20C232 -103 65 -208 -6 -154',brass,5)+oval(0,-34,98,71,shade)+p('M-35 -95Q-80 -123 -145 -8Q-87 23 -22 17',shade)+ring(-49,-91,37,brass,hatch,2)+ring(-49,-91,30,brass,paper)+ring(-95,-44,6,pale,gold)+ring(-145,-8,6,pale,gold)+r(5,i=>l(`M-130 -8l-45 ${i*13-19}`)))))
 bxScene('oc-439-1',['Ten piles of bread','עשר ערמות'],['Nine matzah, one chametz','תשע מצה, אחת חמץ'],['Eight matzah, two chametz','שמונה מצה, שתיים חמץ'],[562,251],a=>
  box(62,65,676,291,mesh)+box(71,75,658,270,paper)+l('M71 211H729',brass,3)+r(10,i=>at(139+131*(i%5),i<5?166:296,
   oval(0,12,61,22,hatch)+(i<(a?8:9)?r(4,j=>matzah(0,-j*13,.43)):loaf(0,-24,.65)+loaf(0,-52,.55)))))
 bxScene('oc-442-8',['Pieces under one roof','חתיכות בבית אחד'],['Two halves','שני חצאים'],['Three thirds','שלושה שלישים'],[462,251],a=>{
  const n=a?3:2,theta=Math.PI/n,x=108*Math.cos(theta),y=108*Math.sin(theta)
  return p('M118 334V171H68L400 41L732 171H682V334Z')+p('M68 171L400 41L732 171H673L400 67L127 171Z',mesh)+windows(1,197,291,0)+windows(1,603,291,0)+
   at(400,220,r(n,i=>turn(i*360/n,at(18,0,
    p(`M0 0L${x} -${y}A108 108 0 0 1 ${x} ${y}Z`,'#b58145',pale,3)+
    r(25,j=>rotated(0,0,(j*17%100-50)*1.7*theta/1.57,ring(24+j*7%74,0,3,brass,paper)))),0,0)))+box(99,334,602,14,gold)
 })
 bxScene('oc-451-14',['Steam on the lid','אדים על המכסה'],['Iron lid','מכסה ברזל'],['Copper lid','מכסה נחושת'],[509,100],a=>{
  const c=a?'#cb7040':'#687a7d'
  return at(400,340,p('M-188 -118Q-180 13 0 14Q180 13 188 -118Z')+both(p('M168 -93Q291 -141 244 -77L172 -54Z',gold))+oval(0,-118,190,37,mesh)+oval(0,-117,177,29,jade)+
   r(6,i=>l(`M${-133+i*51} -118c-43 -38 40 -69 0 -98`,'#b8dbd7',3))+
   rosette(0,-42,24)+p('M-198 -224Q-95 -324 0 -291Q95 -324 198 -224Z',c)+oval(0,-224,202,25,c,pale,3)+oval(0,-224,191,18,hatch)+
   oval(0,-293,31,13,gold)+lineOf(7,0,-220,46,i=>at(0,i%2*24,p('M0 0C-18 30 18 30 0 0Z',jade,pale))))
 })
 bxScene('oc-461-5',['Heat between layers','החום בין המצות'],['Two matzot','שתי מצות'],['Three matzot','שלוש מצות'],[601,138],a=>
  oval(400,329,320,40,mesh)+oval(400,328,302,34,paper)+lineOf(9,400,333,58,i=>flame(0,0,i%2?1:1.4))+
  r(a?3:2,i=>matzah(400,231-58*i,1.64)))
 bxScene('oc-497-14',['A nest out of sight','קן נסתר'],['Around a corner','מעבר לפינה'],['Opaque screen','מחיצה אטומה'],[440,96],a=>
  oval(218,242,106,31,mesh)+lineOf(3,218,232,55,()=>oval(0,-14,26,36,gold))+r(7,i=>l(`M${115+i*5} ${242+i*7}q${105-i*5} 76 ${210-i*10} 0`,brass,5))+
  l('M254 209L627 189',patina,2)+(a?box(365,93,119,231,shade)+box(372,98,105,218,mesh)+r(2,i=>box(351+i*119,315,26,26,gold)):
  p('M343 111L434 64L504 95V298L434 349L343 325Z',shade)+l('M434 64V349',pale,3)+r(9,i=>l(`M343 ${130+i*22}l91 -43l70 23`,brass,1.6)))+chick(645,320,1.05))
 const basket=(x,y,k)=>g(x,y,k,p('M-96 -96L-75 0H75L96 -96Z',mesh)+oval(0,-96,96,21,gold)+oval(0,-96,89,16,paper)+
   p('M-89 -94Q-10 -168 89 -94Q0 -68 -89 -94Z',hatch)+r(52,i=>ring((i*47%114)-57,-96-i*31%19,2,pale,brass))+box(-86,-62,172,7,gold)+box(-79,-15,158,7,gold))
 bxScene('oc-498-16',['Earth held in reserve','עפר שמור'],['One basket','קופה אחת'],['Three together','שלוש קופות יחד'],[564,251],a=>
  oval(400,316,311,40,hatch)+(a?basket(400,215,1.2)+basket(267,329,1.28)+basket(533,329,1.28):basket(400,309,1.94)))
 const jar=(x,y,k=1)=>g(x,y,k,both(p('M24 -158C91 -187 76 -93 49 -89L45 -102C62 -115 73 -162 24 -145Z',gold))+
  p('M-27 -164H27C15 -126 57 -126 57 -79Q57 -21 25 -9H-25Q-57 -21 -57 -79C-57 -126 -15 -126 -27 -164Z')+
  oval(0,-164,32,9,gold)+oval(0,-164,24,5,paper)+box(-33,-9,66,9,gold)+box(-55,-99,110,41,mesh)+rosette(0,-79,19)+both(l('M18 -126Q39 -107 36 -99M39 -49L24 -25',brass,2)))
 bxScene('oc-510-8',['Wine for the festival','יין ליום טוב'],['Two jars by hand','שני כדים ביד'],['Three jars by hand','שלושה כדים ביד'],[450,101],a=>
  oval(400,333,318,33,hatch)+lineOf(a?3:2,400,333,213,()=>jar(0,0,1.49)))

 const house=(x,y,k=1)=>g(x,y,k,at(-86,-139,bricks(172,139))+p('M-103 -142L0 -218L103 -142Z',mesh)+box(-102,-143,204,9,gold)+doorway(0,0,.83)+windows(1,-57,-49,0)+windows(1,57,-49,0)+rosette(0,-164,18))
 bxScene('oc-526-8',['Days on the road','ימי הדרך'],['Five days','חמישה ימים'],['Six days','שישה ימים'],[602,143],a=>
  l('M52 276L191 88L266 188L373 96L532 247L646 100L758 268',patina,2)+p('M151 143L191 88L236 148L203 126L184 143L170 124Z',hatch)+
  l('M95 307Q226 305 301 222T678 258',brass,5)+l('M95 318Q228 317 309 233T678 269',brass,1.5)+house(113,303,.67)+house(668,261,.68)+
  r(a?6:5,i=>{const x=i/(a?5:4);return ray(198+381*x,231-100*Math.sin(x*2.6))}))
 bxScene('oc-534-1',['A line of infant cloths','חיתולים על החבל'],['Five cloths','חמישה חיתולים'],['Six cloths','שישה חיתולים'],[625,125],a=>{
  const n=a?6:5
  return r(2,i=>at(91+618*i,341,box(-8,-259,16,259,gold)+rosette(0,-264,19)+box(-33,-13,66,14,mesh)))+
   l('M91 104Q400 193 709 104',pale,4)+r(n,i=>{
    const q=(i+.5)/n
    return rotated(91+618*q,104+178*q*(1-q),16-32*q,
     box(-45,0,90,127,shade)+box(-39,7,78,113,hatch)+box(-43,92,86,19,mesh)+both(box(29,-10,9,26,gold)))
   })
 })
 const stall=(x,y,k=1)=>g(x,y,k,both(box(109,-159,12,159,gold))+box(-131,-55,262,49,mesh)+box(-140,-65,280,14,gold)+
  lineOf(7,0,-181,39,i=>p('M-19 -31H19V7Q0 45 -19 7Z',i%2?gold:jade))+
  jar(-71,-68,.48)+jar(-9,-68,.42)+loaf(69,-91,.43))
 bxScene('oc-539-3',['The departing buyer','הקונה שבדרך'],['An occasional visitor','קונה מזדמן'],['A local leaving town','תושב שיוצא לדרך'],[561,134],a=>
  stall(227,326,1.16)+figure(489,322,1.15)+(a?house(646,322,.91):r(3,i=>l(`M577 ${199+i*26}q44 -50 84 -21t73 -15`,patina,2)))+
  box(510,272,73,41,mesh)+l('M529 270v-11h31v11',brass,4)+l('M430 86H603',brass,2)+pointing(a?603:430,86,a?0:180))
 bxScene('oc-539-5',['The next market day','יום השוק הבא'],['Weekly market','שוק שבועי'],['Next market cancelled','השוק הבא בוטל'],[347,97],a=>
  lineOf(3,400,277,220,i=>stall(0,0,.73)+r(7,j=>ring(-75+j*25,36,8,brass,j===6?gold:paper))+
   (i===1&&a?ring(0,-89,98,pale,'#09161ba8',3)+l('M-66 -155L66 -23M66 -155L-66 -23',pale,8):'')))
 bxScene('oc-540-4',['An exposed house','בית פרוץ'],['Broken door','דלת שבורה'],['Broken shutter','תריס שבור'],[523,143],a=>
  at(169,112,bricks(462,224))+p('M129 119L400 42L671 119Z',hatch)+box(136,117,528,10,gold)+
  doorway(298,334,1.36)+box(445,164,130,122,paper)+box(437,285,146,9,gold)+
  (a?box(258,189,80,141,mesh)+ring(326,264,7,pale,gold)+p('M446 166H574V276L546 223L528 254L490 195L462 222L446 283Z',hatch)+rotated(569,255,34,box(0,0,58,98,mesh)):
   box(446,165,128,119,mesh)+box(506,164,8,119,gold)+p('M259 194L281 227L292 211L305 252L337 220V328H259Z',hatch)+rotated(205,241,-29,box(0,0,49,124,mesh))))
 bxScene('oc-548-20',['When the news arrives','מועד השמועה'],['Ten days later','כעבור עשרה ימים'],['Eleven days later','כעבור אחד עשר יום'],[601,282],a=>{
  const n=a?11:10
  return box(198,78,404,273,mesh)+box(212,95,376,243,paper)+r(6,i=>box(238+i*62,60,16,43,gold))+
   r(12,i=>at(267+89*(i%4),147+72*Math.floor(i/4),ring(0,0,30,brass,i<n?shade:paper)+
    (i===n-1?beam(0,0,68)+box(-32,-21,64,42,gold)+l('M-32 -19L0 5L32 -19',paper,3)+ring(0,4,7,brass,'#923b25'):txt(0,10,i+1,26,i<n?pale:patina))))+
   lantern(123,346,1.12)+lantern(677,346,1.12)
 })
 const horn=(x,y,k)=>g(x,y,k,
  p('M-120 -49Q-48 114 40 5Q85 -56 147 -49V-34C54 -22 90 71 -36 85Q-162 92 -153 35Z',hatch)+
  p('M-120 -49Q-48 114 40 5Q85 -56 147 -49V-34C54 -22 90 71 -36 85Q-162 92 -153 35Z','none',pale,2)+
  l('M-104 -13L-132 57M-85 10L-105 76M-61 30L-73 82M-29 43L-30 82M5 36L16 72M29 21L45 54M49 -6L64 34M70 -28L83 11M100 -43L110 -20',brass,4)+
  rotated(-140,-6,22,oval(0,0,23,67,gold)+oval(0,0,15,54,paper))+r(3,i=>l(`M${-183-i*20} -57q-42 38 -24 97`,pale,3)))
 bxScene('oc-587-2',['Across the pit’s edge','על שפת הבור'],['Climbing out','עולים מהבור'],['Going in','יורדים לבור'],[483,187],a=>
  p('M78 106H151V342H490V189H725V371H78Z',hatch)+horn(310,260,.87)+
  figure(a?434:641,a?339:186,.89)+l('M407 198L543 89',pale,4)+pointing(a?407:543,a?198:89,a?141:-39))
 bxScene('oc-588-3',['Shofars in unison','שופרות יחד'],['Two blowers','שני תוקעים'],['Three blowers','שלושה תוקעים'],[508,299],a=>
  figure(154,302,1.2)+lineOf(1,489,211,0,()=>r(a?3:2,i=>at(0,a?106*(i-1):146*(i-.5),horn(-28,-13,a?.71:.89)+figure(115,43,a?.62:.8)))))
 bxScene('oc-607-2',['Speaking in unison','תפילה בנוסח אחד'],['Al Chet','על חטא'],['A different list','רשימה אחרת'],[480,98],a=>
  book(400,139,1.48,a)+lineOf(5,400,344,131,()=>figure(0,0,.93)+book(0,-54,.63,a)))

 const hut=(x,y,k=1)=>g(x,y,k,box(-155,-191,310,191,paper)+box(-153,-191,306,188,hatch)+box(-145,-180,290,176,shade)+
  both(box(140,-196,17,196,gold))+box(-185,-211,370,21,mesh)+r(29,i=>rotated(-177+i*12.5,-200,22,box(-4,-16,8,32,jade))))
 bxScene('oc-630-9',['Gaps above and below','רווח למעלה ולמטה'],['Centered panel','דופן באמצע'],['Gaps of 2 and 2½','רווחים של 2 ו־2½'],[552,144],a=>{
  const y=a?123:142,h=a?154:116
  return hut(375,347,1.4)+box(179,67,392,y-67,paper)+box(179,y+h,392,347-y-h,paper)+
    box(179,y,392,h,mesh)+r(2,i=>box(179,y+i*(h-10),392,10,gold))+rosette(375,y+h/2,44)+
    measure(626,67,y-67,a?'2':'< 3')+measure(626,y+h,347-y-h,a?'2½':'< 3')+measure(90,67,280,10)
 })
 bxScene('oc-634-4',['Food outside the sukkah','אוכל מחוץ לסוכה'],['Table','שולחן'],['Serving trolley','עגלת הגשה'],[658,300],a=>
  hut(272,337,1.17)+figure(318,331,1.06)+at(593,337,box(-124,-126,248,19,gold)+jar(49,-127,.74)+loaf(-52,-160,.53)+
   both(box(90,-109,15,a?73:109,mesh))+(a?box(-113,-59,226,19,gold)+both(rosette(93,-21,21))+l('M98 -115l25 -40h26',brass,6):'')))
 bxScene('oc-636-2',['Two adjoining huts','שתי סוכות סמוכות'],['Potter','קדר'],['Weaver','אורג'],[582,155],a=>
  hut(242,329,1.08)+hut(561,329,1.08)+figure(198,320,1.03)+lantern(309,312,.95)+
  (a?at(561,322,both(box(90,-174,13,174,gold))+box(-115,-168,230,12,gold)+r(21,i=>l(`M${-80+i*8} -157v135`,pale,2))+box(-89,-88,178,66,mesh)+p('M-87 -104L-43 -115H32L87 -104L33 -93H-43Z',gold)):
   jar(505,325,1.01)+jar(620,325,.77)))
 const etrog=(x,y,k)=>g(x,y,k,
  p('M-7 -106Q-17 -70 -46 -69C-89 -66 -70 27 -80 46C-89 106 64 145 76 56C82 23 85 -49 44 -65Q15 -72 7 -106Z','#8f783b',pale)+
  r(137,i=>ring(Math.cos(i*2.4)*Math.sqrt(i)*5.8,20+Math.sin(i*2.4)*Math.sqrt(i)*7,1+i%2,brass,i%2?gold:paper,1))+
  box(-6,-122,12,18,gold)+oval(0,-122,11,5,gold)+both(l('M16 -64Q58 15 23 98',pale,1.7)))
 bxScene('oc-648-2',['A mark on the etrog','סימן באתרוג'],['Thorn','קוץ'],['Rubbing twig','ענף מתחכך'],[526,149],a=>
  etrog(334,216,1.31)+p('M334 360Q494 346 630 88L654 88Q528 341 334 367Z',hatch)+
  p('M557 195Q622 41 727 92Q687 210 557 195Z',jade)+l('M557 195L727 92'+r(5,i=>`M${593+i*21} ${122-5*i}l${i*2+1} ${53-i*8}l${52-i*5} 4`),brass,2)+
  (a?p('M579 167Q508 147 427 213L431 221Q505 174 568 190Z',gold):p('M556 197L430 217L540 234Z',gold))+
  beam(426,216,38)+ring(428,216,9,pale,paper,2))
 bxScene('oc-658-9',['A shared etrog','אתרוג משותף'],['Congregation','קהל'],['Neighboring families','משפחות שכנות'],[566,125],a=>
  oval(400,230,280,119,'none',patina,3)+pointing(422,111)+pointing(382,349,180)+
  (a?house(183,293,1.12)+house(617,293,1.12):r(2,i=>at(172+i*456,227,figure(0,0,1.12)+figure(-53,85,.87)+figure(53,85,.87))))+
  beam(400,213,145)+etrog(400,220,.76))
 bxScene('oc-671-2',['A place for each light','מקום לכל מדליק'],['Separate stands','מעמדים נפרדים'],['One stand with dividers','מעמד אחד עם מחיצות'],[514,197],a=>
  (a?box(71,253,658,31,mesh)+box(68,252,664,8,gold)+lineOf(2,400,250,220,()=>box(-8,-146,16,146,gold)+rosette(0,-150,16))+lineOf(2,400,284,510,()=>box(-11,0,22,50,gold)):
   lineOf(3,400,253,220,()=>box(-96,0,192,25,mesh)+box(-13,25,26,50,gold)+box(-71,75,142,10,gold)))+
  lineOf(3,400,252,220,()=>lineOf(2,0,0,90,()=>lantern(0,0,1.16))))
 bxScene('oc-671-6',['Moving a lit lamp','העברת נר דולק'],['Lower it','הורדה למטה'],['Move it sideways','הזזה הצדה'],[345,180],a=>
  at(537,132,bricks(138,215))+doorway(605,345,1.32)+box(378,322,164,14,gold)+lantern(457,320,1.05)+
  at(162,0,box(-8,a?312:169,117,12,mesh)+`<g opacity=".6">${lantern(50,a?312:169,1.05)}</g>`)+
  l(a?'M277 271H389':'M277 120Q393 124 438 200',pale,3)+pointing(a?389:438,a?271:200,a?0:59))
 bxScene('oc-671-8',['Entrances facing two ways','פתחים לשתי רוחות'],['Two entrances','שני פתחים'],['Three entrances','שלושה פתחים'],[338,182],a=>
  p('M87 147L330 58L710 112L479 199Z',hatch)+
  `<g transform="matrix(1 .13 0 1 87 147)">${bricks(392,170)}${doorway(117,170)}${a?doorway(296,170):windows(2,298,108,57)}</g>`+
  `<g transform="matrix(1 -.37 0 1 479 198)">${bricks(231,170)}${doorway(116,170)}</g>`+lantern(126,325,.79))
 const scroll=(x,y,k)=>g(x,y,k,box(-89,-49,178,98,shade)+both(box(84,-58,16,116,gold)+ring(92,-66,9,pale,gold)+ring(92,66,9,pale,gold)+r(10,i=>l(`M9 ${-38+i*8}h66`,brass,2))))
 bxScene('oc-690-18',['After the town reading','אחרי הקריאה בעיר'],['One private reader','קורא יחיד'],['Two reading separately','שניים קוראים בנפרד'],[541,237],a=>
  lineOf(10,400,149,63,()=>figure(0,0,.6))+scroll(400,148,.73)+
  lineOf(a?2:1,400,349,320,()=>figure(0,0,1.02)+scroll(0,-52,.85))+
  (a?box(394,205,12,153,gold):''))
})()
