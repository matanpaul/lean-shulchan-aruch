'use strict'
;(()=>{
 // Objects in these plates describe the facts in the question, never a verdict.
 const shade='url(#shade)',gold='url(#metal)',cross='url(#cross)',hatch='url(#hatch)'
 const jade='#32635e', aqua='#a3daca', ochre='#d99564', wine='#813e36'
 const p=(d,f='none',c=brass,w=1.8)=>traced(d,c,w,f)
 const g=group,at=engrave,r=repeat
 const mirror=a=>a+'<g transform="scale(-1 1)">'+a+'</g>'
 const oval=(x,y,a,b,f=shade,c=brass,w=1.8)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${c}" stroke-width="${w}"/>`
 const box=(x,y,a,b,f=paper,c=brass,rad=2)=>`<rect x="${x}" y="${y}" width="${a}" height="${b}" rx="${rad}" fill="${f}" stroke="${c}" stroke-width="1.8"/>`
 const dot=(x,y,c=pale)=>ring(x,y,4,brass,c)
 const ripple=(x,y,w)=>at(x,y,r(3,i=>oval(0,0,w-i*11,w*.18-i*2,'none',patina,1)))
 const coin=(x,y,n)=>g(x,y,1,r(n,i=>at(0,-11*i,oval(0,6,38,10,gold)+box(-38,0,76,6,gold)+oval(0,0,38,10,shade)+oval(0,0,30,6,hatch))))
 const badge=(x,y,n)=>at(x,y,ring(0,0,27,brass,paper,2)+ring(0,0,23,patina)+lettering(0,9,n,28))
 const beadwork=(x,y,n,w)=>at(x,y,r(n,i=>rosette(i*w,0,w*.46)))
 const droplet=(x,y,s=1)=>g(x,y,s,p('M0 -27Q-3 -21 -12 -5A13 13 0 1 0 12 -5Q3 -21 0 -27Z',jade,aqua)+p('M-7 0q0 8 8 8','none',pale))
 const bowl=(x,y,s,f)=>g(x,y,s,oval(0,56,51,10,gold)+p('M-104 0Q-85 58 0 58T104 0Z',shade)+
  p('M-95 16Q0 61 95 16Q0 100 -95 16',cross)+oval(0,0,104,25,gold)+oval(0,0,95,19,f)+rosette(0,43,11))
 const lamb=(x,y,s)=>g(x,y,s,
  r(2,i=>at(-47+79*i,49,p('M-4 -21L-12 17H0L5 -18M17 -21L21 16H32L25 -22',gold)))+
  p('M-72 -25Q-75 -53 -40 -48Q-20 -67 0 -51Q42 -59 52 -37Q85 -39 70 0Q89 27 47 34Q30 56 0 37Q-40 56 -51 27Q-90 33 -72 -25Z',shade)+
  r(4,j=>r(5,i=>at(-55+i*24+(j%2)*8,j*18-29,p('M0 0c-9 -14 23 -16 15 -2q-6 10 -11 -1','none',brass,1.4))))+
  p('M63 -45Q22 -71 31 -41L54 -28Q71 12 93 -4L84 -35Q110 -29 112 -51Q94 -58 81 -46Z',paper)+
  dot(73,-29)+p('M76 -10l9 -3'))
 const shop=(x,y,s,accent)=>g(x,y,s,box(-71,-42,142,112,shade)+p('M-41 70V9A41 41 0 0 1 41 9V70Z',paper)+
  p('M-30 70V14A30 30 0 0 1 30 14V70Z',cross)+box(-78,64,156,9,gold)+
  r(7,i=>at(i*22-77,-38,p('M0 0V13A11 11 0 0 0 22 13V0Z',i%2?paper:accent)+
   p(`M0 0l${14-i*4} -37h18L22 0Z`,i%2?shade:accent)))+
  box(-65,-82,130,10,gold)+ring(0,13,21,brass,accent)+rosette(0,13,16))
 const cloche=(x,y,s)=>g(x,y,s,ring(0,-48,10,pale,gold)+p('M-65 16A65 57 0 0 1 65 16Z',shade)+
  mirror(r(5,i=>p(`M0 -41Q${11+i*11} -35 ${9+i*11} 16`)))+box(-78,14,156,10,gold)+rosette(0,-6,13))

 bxScene('yd-16-6',['One wedding','חתונה אחת'],['Bride and groom','חתן וכלה'],['Two caterers','שני ספקי מזון'],[526,155],b=>
  box(203,69,394,29,cross)+r(2,i=>at(212+376*i,66,box(-6,0,12,272,gold)+rosette(0,0,21)+box(-20,262,40,12,gold)))+
  r(6,i=>at(211+i*63,99,p('M0 0Q31 46 63 0Z',shade)+dot(31,24)))+
  (b?cloche(318,184,.92)+cloche(482,184,.92):
   r(2,i=>ring(372+i*56,177,45,pale,'none',10)+ring(372+i*56,177,45,brass,'none',3))+beam(400,142,44))+
  lamb(302,286,1.1)+lamb(487,310,.74))

 bxScene('yd-58-8',['A wing to break the fall','כנף לבלימת הנפילה'],['One working wing','כנף אחת פעילה'],['Free wing injured','הכנף החופשית פגועה'],[246,191],b=>{
  const wing=r(9,i=>rotated(0,0,6*i,p('M0 0Q-240 -12 -243 -121Q-217 -82 0 -26Z',shade)+p('M0 -9Q-194 -19 -240 -115')+
   p('M-124 -27l-49 -29 22 24 -46 -37','none',patina,1)))
  return p('M100 353H700M520 353l42 -255h67l28 255Z',cross)+
   at(445,258,'<g transform="scale(-.58 .58)">'+wing+'</g>')+
   g(389,250,b ? .68 : .79,turn(b?-49:-3,wing,0,0))+
   p('M377 330C334 245 409 145 459 195L497 202L462 212Q424 219 435 285L484 348L407 315Z',shade)+
   p('M378 330Q350 251 416 216L429 284L465 332Z',hatch)+dot(441,197)+
   (b?at(291,254,r(3,i=>rotated(i*10,0,-28,box(-7,-28,11,56,gold)))):r(3,i=>p(`M126 ${218+i*22}q84 37 146 26`,'none',aqua)))
 })

 bxScene('yd-61-20',['Whose firstborn?','של מי הבכור?'],['One animal each','בהמה אחת לכל אחד'],['Two animals each','שתי בהמות לכל אחד'],[593,269],b=>
  r(2,i=>at(236+i*328,0,box(-146,116,292,224,shade,brass,30)+box(-135,125,270,206,paper,patina,25)+
   ring(0,86,26,pale,shade)+p('M-54 138Q0 51 54 138Z',cross)+
   (b?lamb(-43,200,.73)+lamb(33,272,.77):lamb(-23,230,1.22))))+badge(400,227,'?'))

 bxScene('yd-69-16',['Open drainage','פתחי הניקוז'],['Straw support','מצע קש'],['Raised mesh','רשת מוגבהת'],[520,206],b=>
  p('M108 216H692L648 282H152Z',shade)+p('M108 216H692V229H108Z',gold)+
  r(13,i=>oval(188+35*i,273,10,6,paper))+
  (b?box(149,155,502,36,cross)+r(5,i=>box(158+i*116,191,16,25,gold))+box(143,185,514,9,gold):
   r(30,i=>rotated(134+i*18,195,(i%4)*8-12,oval(0,0,6,23,hatch))))+
  p('M194 166C100 100 321 31 426 84C506 105 616 42 610 156Q513 199 194 166Z',wine)+
  p('M201 148Q225 81 323 105T533 120M363 86L407 170','none',ochre,4)+
  r(6,i=>droplet(222+i*70,313+i%2*22,.77))+ripple(400,354,164))

 const fish=(x,y,s)=>g(x,y,s,p('M-175 0Q-101 -101 99 -13L162 -58Q141 0 162 58L99 13Q-101 101 -175 0Z',jade)+
  p('M-108 -42Q-66 -1 -108 42M100 -13l43 -24M100 13l43 24M106 0h33')+
  p('M-49 -50Q-37 -89 44 -80L20 -38Z',hatch)+ring(-135,-7,8,brass,paper)+dot(-137,-8)+
  r(5,j=>r(6-Math.abs(j-2),i=>at(-78+i*24,j*15-30,p('M0 -8q19 8 0 16','none',aqua,1.4)))))
 bxScene('yd-83-4',['Matching cuts','חתיכות תואמות'],['Three pieces','שלוש חתיכות'],['One more, different cut','תוספת חתיכה שונה'],[592,177],b=>
  fish(359,108,.67)+r(3,i=>at(172+i*136,249,p(i===0?'M-64 -6Q-36 -76 64 -72L36 0L64 72Q-37 71 -64 -6Z':
   i===1?'M-64 -72H64L35 0L64 72H-64L-92 0Z':'M-64 -72Q36 -46 63 0Q36 46 -64 72L-92 0Z',shade)+
   r(5,j=>p(`M${-38+j*13} -43q-29 43 0 86`,'none',patina))+
   (i===1?beam(-16,0,61)+p('M-46 -28Q29 0 -46 28Z',gold,pale):'')))+
   (b?rotated(642,250,14,oval(0,0,63,82,cross)+oval(0,0,39,58,paper)+oval(0,0,20,28,hatch)):''))

 const grain=(x,y,s=1)=>g(x,y,s,p('M0 0V-128')+r(7,i=>at(0,-21-i*15,mirror(p('M0 0q-18 -4 -20 -27Q0 -18 0 0Z',gold)+p('M-20 -27l-4 -14')))))
 const jar=(x,y,s,fill)=>g(x,y,s,p('M-71 -89Q-112 -62 -105 41L-98 115Q0 148 98 115L105 41Q112 -62 71 -89Z',shade)+
  p('M-91 -36Q0 -22 91 -36L86 107Q0 131 -86 107Z',fill)+oval(0,-36,91,13,hatch)+
  oval(0,-92,86,19,gold)+box(-86,-116,172,22,cross)+oval(0,-116,86,16,shade)+
  mirror(p('M-85 -47v143','none',pale,3))+beadwork(-64,84,5,32))
 bxScene('yd-84-12',['A year in the jar','שנה בצנצנת'],['Honey','דבש'],['Another preserve','מרקחת אחרת'],[500,203],b=>
  ring(400,210,163,patina)+r(12,i=>turn(i*30,rosette(400,46,15)))+
  jar(400,211,1,b?wine:'#b1782e')+
  (b?at(400,220,r(2,i=>ring(-27+i*54,4,31,pale,wine)+p(`M${-27+i*54} -25L0 -65`))+p('M0 -65q30 -26 56 -6q-23 25 -56 6',jade)):
   r(3,i=>at(371+i*29,234-(i%2)*49,p('M-29 -17V17L0 34L29 17V-17L0 -34Z',shade)+beam(0,0,36)))))

 bxScene('yd-87-3',['A clue beside the milk','סימן לצד המשקה'],['Almonds','שקדים'],['Oats','שיבולת שועל'],[507,240],b=>
  oval(400,311,292,55,shade)+oval(400,311,277,46,paper)+
  p('M175 105H402L371 313Q293 338 206 313Z',shade)+
  p('M191 157H386L363 305Q289 322 214 305Z',b?'#c6ae7e':'#e6d9b9')+
  oval(289,157,97,17,b?'#f5d496':'#fff4d4')+oval(289,105,113,22,'none',pale)+beadwork(238,283,5,26)+
  (b?r(6,i=>g(549,315,1.35,turn(-21+i*10,grain(0,0),0,0))):
   r(5,i=>rotated(497+(i%3)*58,262-61*Math.floor(i/3),-33+i*21,p('M0 -70C-61 0 -15 54 19 27Q52 -2 0 -70Z','#946337')+r(5,j=>p(`M0 -65Q${j*22-46} 5 1 28`))))))

 bxScene('yd-88-2',['At the shared table','בשולחן משותף'],['Two salt dishes','שני כלי מלח'],['One oil bowl','קערת שמן אחת'],[393,255],b=>
  box(78,68,644,284,cross,brass,59)+box(94,84,612,252,paper,brass,47)+
  r(2,i=>at(226+i*348,210,ring(0,0,112,brass,shade)+ring(0,0,96,brass,paper)+
   (i?p('M-63 -45L53 -18V38L-63 70Z','#e9bf76')+r(4,j=>ring(-45+j*22,j%2*36-17,7,brass,'#965b29')):
    oval(0,0,76,48,wine)+oval(-32,-4,22,18,hatch))))+
  (b?bowl(400,225,.9,'#e8a937')+beam(400,225,47):r(2,i=>bowl(400,144+i*114,.64,'#ece1c6'))))
 const pot=(x,y,s)=>g(x,y,s,mirror(p('M-121 7C-199 -36 -189 66 -109 32','none',brass,11))+
  p('M-132 0Q-145 138 -72 138H72Q145 138 132 0Z',shade)+p('M-124 45Q0 71 124 45L113 99Q0 128 -113 99Z',cross)+
  oval(0,0,139,31,gold)+oval(0,0,131,27,paper)+oval(0,5,126,21,'#6d452c')+rosette(0,79,28))
 const spoon=p('M-6 -204Q0 -226 6 -204L4 -74C69 27 -69 27 -4 -74Z',gold)+oval(0,-34,16,29,shade)+r(5,i=>p(`M-6 ${-183+i*5}h12`))
 bxScene('yd-94-1',['Into the pot','בתוך הקדרה'],['Metal spoon','כף מתכת'],['Metal ladle','מצקת מתכת'],[432,184],b=>
  r(5,i=>flame(273+i*58,354,.79))+pot(386,199,.96)+
  rotated(382,227,44,b?p('M-9 -243Q0 -277 9 -243L5 -17H-7Z',gold)+
   at(0,-18,turn(-44,bowl(0,0,.58,paper),0,0)):spoon)+
  beam(397,209,60)+r(3,i=>p(`M${296+i*35} 172q-28 -34 0 -61t-4 -58`,'none',patina,2)))

 bxScene('yd-98-4',['How far does heat travel?','עד היכן מגיע החום?'],['A spoon','כף'],['Fork tips','קצות מזלג'],[463,218],b=>
  bowl(398,273,1.47,'#9c6337')+
  g(476,281,1.4,turn(-39,b?p('M-5 -183Q0 -208 5 -183V-79L25 -68L24 0H19L14 -56L11 -58L10 0H5L2 -56H-2L-5 0H-10L-11 -58L-14 -56L-19 0H-24L-25 -68L-5 -79Z',gold):spoon,0,0))+
  p('M132 267H668','none',aqua,2)+beam(470,265,71)+
  r(5,i=>at(331+i*26,111+i*34,turn(-39,p('M-34 0q34 -23 68 0','none',ochre,2),0,0))))

 bxScene('yd-101-3',['A portion for one','מנה לאורח אחד'],['Whole lamb','כבש שלם'],['Whole fish','דג שלם'],[513,176],b=>
  oval(400,215,311,149,shade)+oval(400,215,296,137,cross)+oval(400,215,273,112,paper)+
  r(2,i=>rosette(112+i*576,215,20))+
  (b?fish(400,222,1.15):lamb(358,208,1.95))+
  r(2,i=>at(164+i*472,270,mirror(p('M0 0Q-33 -4 -34 -36Q0 -34 0 0Z',jade)))))

 bxScene('yd-105-14',['The reach of a carrier','טווח ההתפשטות'],['Grains of salt','גרגירי מלח'],['Another carrier','נשא אחר'],[482,106],b=>
  oval(400,238,300,103,gold)+oval(400,238,289,96,paper)+
  r(5,i=>oval(400,238,45+i*55,16+i*16,'none',i?patina:ochre))+
  r(17,i=>at(400+Math.cos(2.4*i)*(42+i*13),240+Math.sin(2.4*i)*(8+i*5),
   b?droplet(0,0,.5):rotated(0,0,31*i,box(-6,-6,12,12,pale))))+
  oval(400,238,39,12,wine,ochre)+
  (b?g(400,91,1.6,droplet(0,0)+droplet(0,42,.5)):
   r(10,i=>rotated(355+i%4*31,55+Math.floor(i/4)*36,32+i*14,box(-12,-12,24,24,hatch,pale)))))

 bxScene('yd-110-3',['The market row','שורת החנויות'],['Nine and one','תשע ואחת'],['Seven and three','שבע ושלוש'],[571,238],b=>
  r(10,i=>shop(152+i%5*124,117+Math.floor(i/5)*145,.78,i<(b?7:9)?gold:'#46baaa'))+
  p('M100 331H700')+at(400,350,box(-28,-20,56,40,shade)+box(-4,-20,8,40,gold)+beam(0,0,48)))

 bxScene('yd-110-6',['Seven hens, one egg','שבע תרנגולות וביצה אחת'],['One disqualified','אחת טרפה'],['Two disqualified','שתיים טרפות'],[580,168],b=>{
  const hen=i=>{
   const bad=i>=(b?5:6)
   return g(400+273*Math.sin((i-3)*.47),255-158*Math.cos((i-3)*.47),.94,
    p('M-31 44V72l-9 9m9 -9l6 8M6 45V72L0 79m6 -7l6 7')+
    p('M33 -35q-12 -18 -20 -4q-18 -16 -22 7Z',wine)+p('M-47 6L-62 -25Q-36 -22 -26 0Q-8 11 0 -21Q9 -45 32 -28L40 -15Q59 55 -4 55Q-53 46 -47 6Z',bad?jade:shade)+
    p('M37 -24l20 10 -18 3Z',gold)+dot(24,-18)+p('M-32 1Q-16 59 24 21Q25 5 -32 1Z',bad?cross:hatch)+
    (bad?ring(2,23,21,pale,paper)+p('M-8 13L12 33M-8 33L12 13','none',ochre,4):''))
  }
  return r(7,hen)+ripple(400,334,141)+beam(400,288,97)+p('M400 213C313 312 387 375 437 327Q474 286 400 213Z',gold,pale)
 })

 bxScene('yd-110-8',['From bowl to bowl','מקערה לקערה'],['Two others each time','שניים נוספים בכל שלב'],['Three others each time','שלושה נוספים בכל שלב'],[470,163],b=>
  r(3,i=>at(167+i*229,142+i*66,bowl(0,0,.89,paper)+
   r(i&&b?4:3,j=>ring(j*36-(i&&b?54:36),-24,17,brass,j?shade:gold,2))+
   (i===2?'':p('M56 -49Q142 -123 177 7l-16 -9m16 9l7 -18','none',pale,2)+beam(120,-68,36)))))

 const eye=at(0,0,p('M-45 0Q0 -42 45 0Q0 42 -45 0Z',paper)+ring(0,0,17,pale,jade)+ring(0,0,8,pale,paper)+dot(-5,-5))
 const cask=(x,y,s)=>g(x,y,s,p('M-50 -90Q-80 0 -50 90Q0 110 50 90Q80 0 50 -90Z',shade)+
   r(9,i=>p(`M${(i-4)*12} -90q${(i-4)*7} 90 0 180`))+
   [-65,-33,33,65].map(y=>at(0,y,p(`M${Math.abs(y)>50?-58:-64} 0q${Math.abs(y)>50?58:64} 26 ${Math.abs(y)>50?116:128} 0v10q${Math.abs(y)>50?-58:-64} 26 ${Math.abs(y)>50?-116:-128} 0Z`,gold))).join('')+
   oval(0,-90,51,14,hatch)+rosette(0,6,18))
 const arch=(x,y,s)=>g(x,y,s,p('M-144 142V-17A144 144 0 0 1 144 -17V142Z',cross)+
  p('M-126 142V-17A126 126 0 0 1 126 -17V142Z',paper)+
  r(11,i=>rotated(0,-17,(i-5)*16,box(-8,-148,16,26,gold)))+
  mirror(box(-151,-17,32,156,shade)+box(-162,-26,54,14,gold)+box(-162,131,54,14,gold)))
 bxScene('yd-115-1',['The observer’s view','קו הראייה'],['Standing up','קימה'],['Opening a shutter','פתיחת תריס'],[218,142],b=>
  arch(233,205,.96)+(b?box(102,178,135,160,cross)+p('M343 154L416 118V315L343 338Z',hatch)+at(285,216,eye):
   box(123,247,217,91,shade)+at(212,148,eye)+p('M212 224V193l-11 9M212 193l11 9'))+
  p(b?'M330 216L571 258L325 229':'M255 148L571 258L248 162','none',patina)+
  at(571,287,p('M-75 -58Q0 -195 75 -58','none',brass,5)+p('M-72 -58H72L51 52Q0 78 -51 52Z',cross)+oval(0,-58,72,19,gold)+oval(0,-56,67,15,'#f6e5c1')+rosette(0,3,24)))

 const stamp=(x,y,s)=>g(x,y,s,p('M-92 0V-18Q-4 -29 -33 -81C-88 -175 88 -175 33 -81Q4 -29 92 -18V0Z',shade)+
  box(-93,-20,186,19,gold)+box(-39,-86,78,14,cross)+rosette(0,-117,21))
 const wax=(x,y,s)=>g(x,y,s,ring(0,0,68,brass,wine)+ring(0,0,59,ochre)+r(30,i=>rotated(0,0,i*12,dot(0,-61)))+ring(0,0,50,pale)+
  p('M-36 -19l19 37M-35 17l3 -17 7 -2M-16 -17v11l-8 5M-9 -18H7Q13 -18 13 18M-9 18H18M23 -18h9l5 36M33 5L24 18','none',pale,5))
 bxScene('yd-118-3',['One press, two marks','פעולה אחת ושני סימנים'],['Letter stamp','דפוס אותיות'],['Two points together','שתי נקודות יחד'],[420,198],b=>
  box(155,238,490,113,hatch)+box(170,249,460,90,shade)+
  (b?box(335,71,130,75,cross)+box(226,132,348,18,gold)+r(2,i=>at(267+i*266,0,p('M-18 149H18V185L0 221L-18 185Z',gold)+ring(0,294,29,pale,wine)+beam(0,294,53))):
   stamp(400,212,1.09)+wax(400,295,.86))+
  p('M116 122v107l-12 -19m12 19l12 -19M684 122v107l-12 -19m12 19l12 -19','none',pale,2))
 bxScene('yd-118-5',['What is worth swapping?','מה כדאי להחליף?'],['Finest costs more','הטובה יקרה יותר'],['Plain costs more','הפשוטה יקרה יותר'],[556,123],b=>
  r(2,i=>at(231+i*338,0,coin(0,167,i===+b?10:3)+
    p('M-129 227V300A129 42 0 0 0 129 300V227Z',i?shade:hatch)+oval(0,227,129,42,i?shade:'#926135')+
    (i?r(5,j=>oval(-76+j*40,222+j%2*14,13,6,paper)):beadwork(-90,294,7,30)+rosette(0,228,34)))))

 bxScene('yd-122-6',['Reserved for the craft','כלים למלאכה'],['Apothecary','רוקח'],['Confectioner','מגדנאי'],[469,165],b=>
  box(105,319,590,19,gold)+box(125,337,550,18,cross)+
  (b?r(3,i=>at(210+i*145,0,p('M-98 262H98L73 317H-73Z',shade)+oval(0,262,98,18,hatch)+beadwork(-52,297,5,26)))+
   rotated(498,72,23,p('M-13 0H13L9 110Q61 214 0 224Q-61 214 -9 110Z',hatch)+r(5,i=>p(`M0 103Q${(i-2)*29} 192 0 222`))):
   jar(210,222,.72,jade)+jar(579,198,.9,'#966833')+rotated(469,74,28,box(-21,0,42,218,gold,brass,21))+bowl(396,244,1.25,cross)))
 bxScene('yd-129-6',['A sudden return','חזרה פתאומית'],['Boat','ספינה'],['Warehouse','מחסן'],[542,134],b=>{
  const goods=r(3,i=>cask(312+i*89,223,.62))
  return b?box(157,148,486,179,cross)+p('M110 154L400 46L690 154Z',shade)+rosette(400,111,33)+
   box(206,161,388,164,paper)+goods+box(222,157,64,167,hatch)+box(515,157,65,167,hatch)+box(140,325,520,16,gold):
   r(5,i=>at(108,313+i*12,r(8,j=>p(`M${j*73} 0q18 -8 37 0t36 0`,'none',patina))))+
   box(391,46,15,212,gold)+p('M382 55L208 201Q269 171 382 187Z',hatch)+p('M413 66Q537 100 577 179L413 153Z',cross)+goods+
   p('M119 231Q414 271 680 228L589 313H212Z',shade)+p('M141 249Q414 294 658 247','none',brass,6)+beadwork(247,290,11,30)
 })

 const bell=(x,y,s)=>g(x,y,s,ring(0,-74,18,brass,gold)+ring(0,55,24,pale,gold)+
  p('M-89 54Q-56 20 -55 -14C-55 -96 55 -96 55 -14Q56 20 89 54Z',shade)+box(-93,47,186,12,gold)+rosette(0,-8,36))
 bxScene('yd-129-10',['Alarm in the cellar','בהלה במרתף'],['Lion’s roar','שאגת אריה'],['Warning bell','פעמון אזעקה'],[296,152],b=>
  (b?bell(190,193,1.32):at(191,192,ring(0,0,102,brass,hatch)+r(20,i=>rotated(0,0,i*18,p('M-11 -89L2 -121L16 -88',shade)))+
   mirror(ring(48,-47,28,brass,shade))+oval(0,0,65,75,shade)+mirror(p('M-48 -26Q-22 -39 -9 -15L-24 -14Z',gold))+
   oval(0,42,29,39,wine)+mirror(oval(-19,14,19,16,hatch))+p('M-17 -1H17L0 15Z',gold)))+
  r(3,i=>at(304+i*25,192,p('M0 -81Q47 0 0 81','none',pale,2)))+
  cask(558,149,1)+at(552,207,eye)+cask(479,272,.93)+cask(645,272,.93))

 bxScene('yd-130-6',['Impressions in wax','הטבעות בשעווה'],['One impression','הטבעה אחת'],['Two impressions','שתי הטבעות'],[533,282],b=>
  box(134,191,532,133,shade)+box(151,207,498,101,cross)+box(146,248,506,16,gold)+
  r(2,i=>at(134+i*532,258,box(-13,-87,26,174,gold)+rosette(0,0,25)))+
  stamp(b?513:286,181,.94)+wax(286,258,1.25)+(b?wax(513,258,1.25):''))
 bxScene('yd-133-3',['One fee for the lot','שכר כולל'],['100 for 100','מאה במאה'],['50 for 50','חמישים בחמישים'],[400,94],b=>
  box(79,45,420,269,cross)+box(88,54,402,251,paper)+
  r(b?50:100,i=>at(110+i%10*40,291-Math.floor(i/10)*25,oval(0,0,16,12,i===0?wine:shade)+p('M-12 -5h24M-12 5h24')))+
  coin(619,294,b?10:20)+badge(621,350,b?50:100)+badge(288,350,b?50:100))

 const roller=g(0,0,1,box(-10,-150,20,150,gold)+p('M-126 36V-38H126V36','none',brass,7)+box(-115,-5,230,91,paper,brass,20)+
  r(13,i=>box(-106+i*17,-5,6,91,jade,patina,3))+box(-120,0,14,81,gold)+box(106,0,14,81,gold))
 bxScene('yd-134-13',['Ink at work','דיו במלאכה'],['Quill','קולמוס'],['Printing roller','גליל דפוס'],[573,142],b=>
  jar(223,237,.81,paper)+box(348,286,344,60,hatch)+box(352,292,336,48,paper)+
  (b?at(500,206,roller):rotated(391,306,33,p('M0 0Q-8 -67 -40 -157Q-75 -225 0 -308Q94 -225 24 -153Z',shade)+
   p('M0 2V-297','none',pale,4)+mirror(r(15,i=>p(`M0 ${-93-i*11}l${32+12*Math.sin(i*.28)} -37`))))))

 bxScene('yd-136-1',['At the cooper’s','אצל החבתן'],['Large barrel','חבית גדולה'],['Large wine jar','כד יין גדול'],[527,229],b=>
  (b?g(370,198,1.15,mirror(p('M48 -99C199 -135 184 0 94 36','none',brass,13))+
   p('M-54 -112Q-37 -76 -91 -41Q-161 -2 -64 118L-58 140H58L64 118Q161 -2 91 -41Q37 -76 54 -112Z',shade)+
   oval(0,-112,62,18,gold)+oval(0,-112,53,11,paper)+box(-104,-12,208,58,cross)+rosette(0,17,42)):
   cask(370,205,1.54))+
  r(3,i=>oval(581,333-i*14,106,26,'none',brass,5))+
  p('M169 69V341H174M152 70H189M152 341H189')+r(22,i=>p(`M169 ${76+i*12}h${i%5?8:19}`)))

 bxScene('yd-162-2',['Terms of a wheat loan','תנאי הלוואת חיטים'],['Price sets repayment','לפי המחיר'],['Lender chooses','בחירת המלווה'],[399,137],b=>
  r(7,i=>rotated(232,300,(i-3)*10,grain(0,0)))+coin(568,297,14)+
  r(2,i=>at(230+i*338,321,oval(0,0,132,20,hatch)))+
  (b?p('M400 104V172H335V212l-10 -10m10 10l10 -10M400 172H465V212l-10 -10m10 10l10 -10','none',pale,4)+badge(400,91,'?'):
   p('M217 101l43 -50m0 0l-2 25m2 -25l-25 6M522 54l44 47 -22 -3m22 3l-4 -23','none',pale,4)+
   p('M400 77V302M390 190H410')+rosette(400,190,30)))
 bxScene('yd-174-1',['The buyback custom','מנהג המכירה בחזרה'],['A field','שדה'],['A shop','חנות'],[526,227],b=>
  p('M150 296C-49 27 582 -36 695 197l-27 -8m27 8l6 -26M645 251C588 397 259 401 154 319l25 -2m-25 2l8 20','none',brass,3)+
  (b?shop(400,207,1.59,gold):p('M190 293L297 152H502L612 293Z',shade)+r(10,i=>p(`M${296+i*23} 152L${190+i*47} 293`))+
   r(6,i=>grain(280+i*48,257,.85)))+coin(389,354,3))

 bxScene('yd-190-28',['Measuring a stain','מידת הכתם'],['Two grisin, one louse','שני גריסים וכינה אחת'],['Three grisin, two lice','שלושה גריסים ושתי כינים'],[550,197],b=>{
  const w=b?3:2
  return box(104,66,592,280,hatch)+box(121,83,558,246,shade)+r(4,i=>rosette(139+(i%2)*521,i<2?101:311,20))+
   r(w,i=>at(400+(i-(w-1)/2)*149,209,ring(0,0,74,brass,wine)+ring(0,0,63,ochre)+
    r(24,j=>rotated(0,0,j*15,p('M0 -64v-9')))+
    (i<w-1?mirror(p('M0 -16L-33 -25L-35 -39M0 0H-41M0 12L-33 24L-36 39'))+oval(0,9,20,32,cross)+ring(0,-22,14,brass,paper):'')))
 })
 bxScene('yd-198-17',['Marks of a trade','סימני המלאכה'],['Butcher’s hands','ידי קצב'],['Printer’s hands','ידי דפס'],[531,241],b=>
  (b?g(237,223,1.02,roller):box(127,80,82,181,cross)+p('M206 126l32 35h55l25 -35L354 306H167Z',shade)+box(214,212,90,60,hatch)+rosette(258,165,22))+
  at(553,195,p('M-52 145V108Q-75 84 -95 22L-118 -27Q-126 -56 -99 -49L-59 -10L-68 -95Q-62 -123 -43 -105L-26 -39L-28 -126Q-14 -150 0 -127L4 -39L14 -118Q33 -134 39 -106L34 -24L59 -82Q87 -99 85 -65L72 61Q68 86 48 108V145Z',shade)+
  p('M-68 -16Q-6 10 -22 65M-41 11Q7 -23 56 -7M-9 15Q21 33 25 88')+
  r(8,i=>oval(-28+i*9,25+Math.sin(i*6.8)*17,i%3*4+5,14,b?paper:wine,b?aqua:ochre))+box(-69,117,134,27,cross)))

 bxScene('yd-198-34',['A hurried immersion','טבילה בחיפזון'],['Fear of being seen','חשש שיראו אותה'],['Closing bell in private','צלצול סגירה בפרטיות'],[478,99],b=>
  arch(400,201,1)+
  (b?box(285,168,230,144,cross)+box(395,168,10,144,gold)+bell(400,117,.76)+rosette(400,222,25):
    at(400,136,eye)+p('M357 150L219 296H562L447 150','none',patina))+
   oval(400,320,284,57,shade)+oval(400,315,265,45,jade)+ripple(400,310,150)+r(5,i=>box(339-i*8,263+i*14,122+i*16,13,shade)))

 const water=(x,y,w,h,f=jade)=>at(x,y,box(0,0,w,h,f,patina)+
  r(Math.floor(w/30),i=>p(`M${i*30} 8q7 -6 15 0t15 0`,'none',aqua,1.6)))
 bxScene('yd-201-37',['Runoff from a roof','מים מן הגג'],['Roof tiles','רעפים'],['Grooved panels','לוחות מחורצים'],[355,140],b=>
  r(13,i=>droplet(167+i*35,65+i%3*14,.55))+
  p('M91 249L195 121H603L510 249Z',shade)+
  (b?r(10,i=>at(95+i*41,0,p('M0 249L103 121H116L13 249Z',gold))):
   r(4,j=>r(8,i=>at(194+i*51-j*26,121+j*32,p('M0 0H51L25 33Q0 55 -26 33Z',shade)+p('M0 4H43L20 32Q0 44 -19 32Z',cross)))))+
  p('M72 262H679L663 276H95Z',gold)+r(3,i=>droplet(675,275+i*21,.54))+
  water(139,326,547,41)+box(127,315,12,55,cross)+box(686,315,12,55,cross))

 bxScene('yd-201-55',['Pools joined at the rim','חיבור בשפת המקוואות'],['20 and 20 se’ah','עשרים ועשרים סאה'],['18 and 22 se’ah','שמונה עשרה ועשרים ושתיים'],[321,218],b=>
  box(83,102,634,238,cross)+box(89,108,622,48,paper)+
  r(3,i=>at(98+i*207,0,box(0,144,187,180,paper)+water(0,324-7*(20+((b&&i<2)?i*4-2:0)),187,7*(20+((b&&i<2)?i*4-2:0)),i===2?'#8d583a':jade)+
   badge(93,258,b&&i<2?18+i*4:20)+r(14,j=>p(`M3 ${315-j*12}h13`))))+
  p('M190 130Q295 51 400 130Q502 51 608 130','none',aqua,4)+droplet(609,84,.97))

 bxScene('yd-201-68',['Where did the water fall?','לאן נפלו המים?'],['Two pools, one full','שניים ואחד שלם'],['Three pools, one full','שלושה ואחד שלם'],[526,229],b=>
  r(3,i=>droplet(353+i*47,86-(i%2)*18,1.1))+badge(400,145,'?')+
  r(b?3:2,i=>{
   const x=400+(i-(b?1:.5))*220
   return p(`M400 173Q${x} 163 ${x} 216l-7 -10m7 10l7 -10`,'none',patina)+
    at(x,340,box(-100,-105,200,112,cross)+box(-91,-96,182,97,paper)+water(-91,i?-41:-94,182,i?41:94)+
    (i?'':lettering(0,-30,'40',40)))
  }))

 bxScene('yd-201-71',['Which pool was it?','באיזה מקווה?'],['One of two full','אחד שלם מתוך שניים'],['Two of three full','שניים שלמים מתוך שלושה'],[550,128],b=>
  r(b?3:2,i=>{
   const x=400+(i-(b?1:.5))*215,full=i!==1
   return at(x,139,oval(0,0,100,76,cross)+oval(0,0,87,66,full?jade:shade)+
    oval(0,full?0:18,full?80:57,full?57:40,jade,aqua)+
    (full?lettering(0,11,'40',40):'')+p(`M0 84Q0 135 ${400-x} 151`,'none',patina))
  })+
  badge(400,290,'?')+r(4,i=>oval(388+(i%2)*22,325+i*16,6,12,hatch)))
})()
