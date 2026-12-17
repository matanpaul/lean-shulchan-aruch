'use strict'
;(()=>{
 const g=group,at=engrave,rot=rotated,rep=repeat,R=ring,L=traced,B=brass,P=pale,G=patina,D=paper
 const metal='url(#metal)',shadow='url(#shade)',mesh='url(#cross)',hatch='url(#hatch)',mint='#97dfce'
 const ink=(d,f=shadow,c=B,w=2)=>L(d,c,w,f),gold=d=>ink(d,metal,P),silk=d=>ink(d,D)+ink(d,mesh)
 const oval=(x,y,rx,ry,f=D,c=B,w=2)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" stroke="${c}" stroke-width="${w}"/>`
 const twin=s=>s+'<g transform="scale(-1 1)">'+s+'</g>'
 const ticks=(r,n,c=B)=>rep(n,i=>rot(0,0,360*i/n,L(`M0 -${r}v${i%5?6:12}`,c,1.6)))
 const step=(x,y,w)=>at(x,y,silk(`M-${w} 0H${w}l-9 15H-${w-9}Z`)+L(`M-${w+6} -3h${w*2+12}`,P,4))
 const arch=()=>ink('M-66 0V-160Q-66 -224 0 -257Q66 -224 66 -160V0Z')+
  silk('M-56 -8V-163Q-56 -211 0 -244Q56 -211 56 -163V-8Z')+rosette(0,-184,28)+
  twin(gold('M-72 0V-158H-60V0Z')+L('M-77 -156H-56M-78 -165H-54M-78 -10H-54',P,4))
 const person=(x,y,s=1,lit=false)=>g(x,y,s,
  ink('M-41 0Q-42 -80 -17 -88H17Q42 -80 41 0Z',lit?mesh:shadow)+
  twin(L('M-26 -4Q-27 -28 -19 -60L0 -44M-25 -79L0 -53',B,2))+
  oval(0,-103,23,28,shadow,P)+ink('M-25 -108Q-21 -149 0 -137Q24 -136 25 -108Q0 -97 -25 -108Z',lit?metal:mesh,P)+
  (lit?beam(0,-124,60):''))
 const scroll=(x,y,s=1)=>g(x,y,s,twin(
  gold('M-28 -120V4H-20V-120Z')+R(-24,-118,5,P,B,2)+ink('M-35 -100H-8V-12H-35Z')+
  oval(-21,-100,16,5,metal)+oval(-21,-12,16,5,metal))+
  silk('M-37 -88Q0 -78 37 -88V-26Q0 -16 -37 -26Z')+rosette(0,-55,15))
 const book=()=>twin(ink('M0 0Q-40 -19 -104 -7V-115Q-31 -124 0 -104Z')+
  ink('M0 -6Q-54 -25 -98 -14V-121Q-32 -132 0 -110Z','#504736',P)+
  rep(10,j=>L(`M-85 ${-110+j*9}q40 -5 74 10`,j%4?B:P,j%4?1.5:3)))
 const waves=(x,y,n)=>at(x,y,rep(n,j=>L(`M${24+j*15} -${16+j*10}q${18+j*11} ${16+j*10} 0 ${32+j*20}`,j%2?B:P,3)))
 const fringe=(x,y,s=1)=>g(x,y,s,R(0,0,9,P,D,3)+rep(11,i=>oval(0,12+4*i,i%3?7:9,3,metal))+
  rep(8,i=>L(`M${i-4} 55q${(i-4)*4} 20 ${(i-3)*4} ${39+i%4*7}`,i%2?B:P,1.7)))
 bxScene('oc-8-4',['Four fringes','ארבע ציציות'],['Two in front','שתיים מלפנים'],['One in front','אחת מלפנים'],[558,135],c=>
  at(400,0,ink('M-256 146L-136 55H136L256 146V258L0 281L-256 258Z')+
   twin(L('M-213 122L-134 64H0M-197 130L-117 72H0',B,3))+
   fringe(-195,118)+fringe(195,118)+(c?fringe(118,96):'')+
   oval(0,142,99,66,D)+person(0,204,1.09)+
   silk('M-256 244Q0 204 256 244V274Q0 234 -256 274Z')+fringe(-219,257)+(c?'':fringe(219,257))))
 bxScene('oc-12-1',['Broken threads','חוטים שנפסקו'],['Three marked ends','שלושה ראשים'],['Four marked ends','ארבעה ראשים'],[651,192],c=>
  silk('M110 45L260 198L110 350Z')+L('M110 86L220 198L110 307',P,6)+R(206,198,21,P,D,4)+
  rep(8,i=>{
   const y=63+41*i,side=i<4,broken=side&&(i<3||c)
   return L(`M206 198C295 204 407 198 472 ${y}Q497 ${y-16} ${broken?530:703} ${y}`,side?P:G,4)+
    (side?R(486,y-4,7,P,B):'')+(broken?at(530,y,beam(0,0,36)+L('M-5 0l16 -10M-5 0l16 0M-5 0l13 9',P,2)): '')
  })+rep(32,i=>oval(263+i*4,198,i%8?4:8,i%8?18:23,metal)))
 bxScene('oc-25-1',['Inside the prayer bag','בתוך תיק התפילה'],['Tefillin below','תפילין למטה'],['Opening by tefillin','פתח ליד התפילין'],[570,123],c=>{
  const pouch=silk('M-103 0V-89Q0 -126 103 -89V0Z')+L('M-101 -82Q0 -115 101 -82',P,3)+
   ink('M-42 -24V-75H16L42 -57V-24Z',D)+L('M-42 -75L-12 -57H42M-12 -57V-24M-55 -24H55',B,4)
  const cloth=ink('M-105 0V-89Q-105 -109 -88 -109H105V0Z','#515444')+
   twin(rep(4,i=>L(`M${62+8*i} 0V-109`,P,i%2?4:2)))+fringe(0,-93,.72)
  return ink('M104 106L142 71H658L696 106V332H104Z')+
   silk('M104 310H696V335H104Z')+step(400,338,304)+
   (c?at(271,265,cloth)+at(529,265,pouch):at(400,296,pouch)+at(400,174,cloth))+
   L(c?'M438 70H628L673 109':'M277 70H523',P,8)+beam(c?531:400,79,74)
 })
 bxScene('oc-32-23',['The erased letter','האות שנמחקה'],['Wide gap','רווח רחב'],['Normal gap','רווח רגיל'],[404,260],c=>{
  const gap=c?7:64
  return ink('M98 88Q394 99 702 88V321Q380 307 98 321Z','#343c34')+
   rep(2,i=>at(98+i*604,210,gold('M-17 -127H17V114H-17Z')+oval(0,-127,17,6,shadow)+oval(0,114,17,6,metal)))+
   rep(3,i=>L(`M144 ${138+i*72}H656`,G,1))+
   at(400,0,twin(L(`M${gap} 233V255H0M${gap-4} 251l4 5 4 -5`,P,2)))+
   [0,1,2,3,4,5].map((i)=>at(400+(i<3?-1:1)*(gap+27+Math.floor(Math.abs(i-2.5))*64),197,
    ink(i%2?'M-24 -44L-17 -54H24V13H12V-35H-24ZM-22 -18H-9V13H-22Z':'M-22 -53L-15 -44H23V13H-22L-14 1H11V-32H-22Z',B,P))).join('')+
   rosette(400,108,14)
 })
 bxScene('oc-54-3',['A public request','בקשה בציבור'],['A plea for justice','בקשת דין'],['A lost key','מפתח שאבד'],[505,130],c=>
  g(159,337,1.1,arch())+g(641,337,1.1,arch())+step(400,340,326)+
  at(400,193,c?rot(0,-6,45,R(0,-69,43,P,metal)+R(0,-69,28,B,D,3)+
   gold('M-10 -30H10V75H38V92H21V107H34V128H-10Z')+rosette(0,-69,19)):
   gold('M-9 -95H9V85L52 111H-52L-9 85Z')+twin(L('M0 -72H-112M-96 -72L-144 17H-48L-96 -72',P,3)+
    ink('M-144 17Q-96 82 -48 17Z',metal))+rosette(0,-72,20)))
 bxScene('oc-55-19',['On the prayer platform','על התיבה'],['Leader alone','שליח הציבור לבדו'],['One joins the leader','שומע מצטרף לתיבה'],[511,142],c=>
  rep(5,i=>g(148+i*126,268,.86,arch()))+person(354,212,1,true)+(c?person(448,212,.9):'')+
  silk('M256 174H544V244H256Z')+step(400,245,166)+rosette(400,208,25)+
  rep(c?8:9,i=>person(400+(i-(c?3.5:4))*70,357,.72)))
 bxScene('oc-105-1',['Between prayers','בין תפילות'],['Two prayers','שתי תפילות'],['Three prayers','שלוש תפילות'],[589,120],c=>{
  const pause=gold('M-24 -52H24Q24 -12 0 0Q24 11 24 52H-24Q-24 11 0 0Q-24 -12 -24 -52Z')+L('M-31 -56H31M-31 56H31',P,5)
  return rep(c?3:2,i=>g(400+(i-(c?1:.5))*232,337,1,arch()+person(0,-26,.98,true)))+
   rep(c?2:1,i=>at(400+(i-(c?.5:0))*232,205,pause))+step(400,340,c?328:213)
 })
 bxScene('oc-114-9',['Ninety repetitions','תשעים חזרות'],['90 in one day','תשעים ביום אחד'],['10 days plus 60','עשרה ימים ועוד שישים'],[555,103],c=>
  at(400,210,R(0,0,165,B,shadow,2)+R(0,0,159,P)+R(0,0,106,G,D)+ticks(158,90)+
   rep(90,i=>rot(0,0,i*4,R(0,-131,3.7,c&&i<30?mint:P,c&&i<30?mint:B)))+
   lettering(0,13,c?'30 + 60':'90',c?42:59)+rosette(0,64,19)+g(0,-39,.35,book()))+
  (c?rep(10,i=>at(94+(i%2)*55,84+Math.floor(i/2)*60,silk('M-22 -22H22V22H-22Z')+lettering(0,8,3,25,mint))):''))
 bxScene('oc-147-8',['Scrolls on the table','ספרי התורה על השולחן'],['Two scrolls','שני ספרים'],['Three scrolls','שלושה ספרים'],[642,142],c=>
  step(400,315,316)+twinLegs()+rep(c?3:2,i=>scroll(400+(i-(c?1:.5))*196,306,2.03)))
 function twinLegs(){return at(400,333,twin(gold('M-286 0H-251L-259 38H-278Z')))}
 bxScene('oc-153-14',['The synagogue gift','תרומה לבית הכנסת'],['A plot of land','מגרש'],['Building materials','חומרי בנייה'],[524,270],c=>{
  const stone=ink('M0 0l37 -27h124l-37 27v43H0Z')+ink('M124 0l37 -27v43l-37 27Z',hatch)+L('M0 0H124',P,2)
  return rep(3,i=>g(310+i*90,219,.66,arch()))+step(400,221,160)+
   ink('M183 245H617L739 354H61Z',c?shadow:hatch)+
   (c?rep(6,i=>at(191+(i%3)*130+Math.floor(i/3)*54,294-Math.floor(i/3)*50,stone)):
    [[86,344],[714,344],[196,254],[604,254]].map(([x,y])=>at(x,y,gold('M-6 0V-74H6V0Z')+beam(0,-74,36))).join(''))
 })
 const splash=()=>ink('M0 -40C-8 -14 -31 0 -20 23C-11 41 16 40 22 19C31 -3 7 -18 0 -40Z','#356b6e',mint)+L('M-13 3Q-20 22 0 26',P,4)
 const dish=(x,y,s)=>g(x,y,s,oval(0,10,271,53,metal)+oval(0,0,281,52,shadow,P,3)+oval(0,0,255,43,D)+
  oval(0,2,224,33,D,G))
 const bread=(cut=false)=>ink(cut?'M-83 0Q-76 -50 -48 -58L48 -58Q74 -50 83 0Q80 54 0 54Q-79 54 -83 0Z':'M-83 0C-83 -95 83 -95 83 0Q80 54 0 54Q-79 54 -83 0Z','#946035',P)+
  ink('M-83 0Q0 67 83 0Q80 54 0 54Q-79 54 -83 0Z',hatch)+
  (cut?oval(0,-58,49,12,'#52472d',P)+rep(13,i=>R((i-6)*6,-58+i%2*4,2,P,B)):
   rep(4,i=>at(-37+i*24,-46+Math.abs(i-1.5)*4,ink('M-11 0Q-6 28 24 41Q2 25 -11 0Z',B,P))))
 const leaf=()=>ink('M0 0Q-29 -32 4 -72Q21 -40 0 0Z','#2f6660',mint)+L('M-1 0L3 -61M-12 -38L0 -23L10 -40',G,2)
 const apple=(pear=false)=>ink(pear?'M-22 -95Q0 -129 22 -95C27 -32 84 -22 72 38Q61 88 0 83Q-84 87 -72 20C-67 -22 -27 -39 -22 -95Z':'M0 -67C92 -114 105 10 52 69Q36 99 0 78Q-24 94 -54 69C-118 -17 -60 -109 0 -67Z',pear?'#637348':'#995a37',P)+
  L(pear?'M0 -98Q0 -123 -12 -132M-32 -23Q-81 28 -39 60':'M0 -57Q-8 -101 16 -112M-42 -49Q-83 -34 -52 24',P,5)+
  rot(0,pear?-118:-91,68,leaf())
 const fig=()=>ink('M0 -90C-2 -42 -76 -16 -70 40Q-56 88 0 84Q70 88 70 27C68 -23 7 -44 0 -90Z','#684941',B)+
  rep(9,i=>L(`M0 -80Q${(i-4)*28} 39 0 79`,B,1.4))+rosette(0,71,8)
 bxScene('oc-162-8',['Water left behind','טיפות שנשארו'],['A stone wall','קיר אבן'],['A glass pane','לוח זכוכית'],[604,243],c=>
  ink('M148 51H652V349H148Z',c?'#244248':shadow)+
  (c?L('M166 69H634V331H166ZM169 213L308 72M177 233L335 72M482 331L634 179M529 331L634 225',mint,4):
   rep(5,j=>L(`M148 ${100+j*50}H652`+rep(4,i=>`M${202+(j%2)*67+i*124} ${100+j*50}v-49`),B,2)))+
  [[227,159,1],[321,292,.54],[398,202,1.82],[516,113,.89],[563,258,1.4]].map(([x,y,k])=>g(x,y,k,splash())).join('')+step(400,351,269))
 bxScene('oc-168-3',['Fresh from the oven','גלוסקאות מחוברות'],['Two rolls','שתיים'],['Three rolls','שלוש'],[624,185],c=>
  dish(400,286,1.19)+rep(c?3:2,i=>g(400+(i-(c?1:.5))*193,217,1.25,bread(i===1))))
 bxScene('oc-169-3',['A place for the server','השמש מצטרף'],['Two diners','שני סועדים'],['Nine diners','תשעה סועדים'],[540,308],c=>
  at(399,195,R(0,0,122,P,shadow,3)+R(0,0,115,B,mesh)+R(0,0,92,B,D)+rosette(0,0,55)+ticks(84,48)+
   rep(c?9:2,i=>rot(0,0,(i-(c?4:.5))*(c?34:70),R(0,-125,30,B,D,2)+person(0,-104,.43))))+
  person(400,380,.67,true)+twinTray())
 function twinTray(){return at(400,351,twin(gold('M-53 -4H-29V-18H-15V5H-53Z')))}
 bxScene('oc-170-15',['A bite taken out','נגיסה אחת'],['Bitten bread','לחם נגוס'],['Bitten apple','תפוח נגוס'],[519,132],c=>
  dish(400,308,1.04)+g(400,212,c?1.24:1.62,c?
   ink('M0 -67Q24 -79 36 -72Q23 -50 46 -38Q20 -5 55 1Q46 21 76 24Q68 107 0 78Q-24 94 -54 69C-118 -17 -60 -109 0 -67Z','#995a37',P)+
   L('M0 -57Q-8 -101 16 -112M-42 -49Q-83 -34 -52 24',P,5)+rot(0,-91,68,leaf()):
   ink('M-83 0Q-80 -81 30 -64Q23 -50 46 -38Q20 -5 55 1Q46 19 73 22Q56 56 0 54Q-79 54 -83 0Z','#946035',P)+
   ink('M-83 0Q-23 45 73 22Q56 56 0 54Q-79 54 -83 0Z',hatch)+
   rep(3,i=>at(-37+i*24,-46+Math.abs(i-1.5)*4,ink('M-11 0Q-6 28 24 41Q2 25 -11 0Z',B,P))))+
   rep(6,i=>R(512+i*19,309-i%2*18,i%3+2,P,B)))
 bxScene('oc-208-13',['Fruit of the tree','פירות העץ'],['Figs and an apple','תאנים ותפוח'],['Figs and a pear','תאנים ואגס'],[607,99],c=>
  dish(400,309,1.1)+g(355,192,1,fig())+g(235,244,.92,fig())+g(520,202,1.27,apple(c)))
 bxScene('oc-212-2',['Holding a sweet','אחיזה במרקחת'],['A wafer','רקיק'],['A biscuit stick','מקל עוגייה'],[490,289],c=>
  step(400,354,256)+at(400,0,
   (c?ink('M-27 172H27V336Q0 369 -27 336Z',hatch,P):
     ink('M-187 206Q0 252 187 206L162 253Q0 305 -162 253Z',hatch,P)+oval(0,205,187,41,mesh,P))+
   ink('M-112 201C-143 151 -67 147 -70 109C-44 115 -41 82 0 49C20 99 73 91 73 127C145 146 127 192 106 205Q17 246 -112 201Z','#894d3d',P)+
   rep(4,i=>L(`M${-57-15*i} ${113+27*i}q${57+i*16} 37 ${112+29*i} -8`,B,3))+rosette(0,162,23)))
 bxScene('oc-232-2',['A reminder for Mincha','תזכורת למנחה'],['Public call','קריאה לציבור'],['A friend reminds','תזכורת מחבר'],[256,114],c=>
  (c?person(249,328,1.66,true)+waves(290,143,3):g(182,327,1.08,arch())+person(180,302,.99)+waves(263,132,4))+
  person(565,316,1.43)+step(559,311,169)+dish(517,280,.49)+g(489,253,.47,bread())+g(606,268,.51,apple()))
 bxScene('oc-249-1',['Before Friday sunset','בדרך בערב שבת'],['Walk 3 parasangs','הליכה שלוש פרסאות'],['Ride 6 parasangs','רכיבה שש פרסאות'],[388,129],c=>{
  const horse=ink('M-104 11Q-112 -32 -45 -27L40 -22Q65 -40 64 -83L85 -74L92 -93L98 -69L142 -33L120 -18L78 -39Q87 29 40 35Q0 58 -68 32Z')+
   L('M-85 21L-67 44L-94 86M-61 32L-42 55L-23 82M37 26L57 46L88 82M20 28L4 82M-98 -5Q-135 4 -146 48',P,8)+
   silk('M-56 -21H26V16H-56Z')+R(96,-52,3,P,B)
  return beam(628,121,124)+R(628,121,47,P,hatch,2)+
   ink('M70 258Q242 219 359 242T735 223L735 292H70Z',shadow,G)+
   (c?at(396,189,horse)+person(379,176,.89):person(387,257,1.27))+
   L('M100 320H700',B,3)+rep(c?7:4,i=>at(100+i*(c?100:200),320,R(0,0,7,P,B)+lettering(0,39,i,24)))
 })
 bxScene('oc-259-2',['Around the cooking pot','סביב הקדרה'],['Loose stones','אבנים בודדות'],['Clay supports','תומכי חרס'],[604,288],c=>
  at(400,0,twin(ink('M136 153Q232 95 200 175Q170 220 136 198Z',hatch))+
   ink('M-158 139Q-175 275 -94 299H94Q175 275 158 139Z')+
   oval(0,133,163,36,metal)+oval(0,125,146,31,shadow)+rosette(0,98,23)+
   silk('M-156 185Q0 234 156 185L146 230Q0 282 -146 230Z'))+
  rep(5,i=>at(154+i*123,325,c?ink('M-36 -38H36L53 26H-53Z','#935337')+L('M-42 -18H42M-46 -6H46',P,3):
   ink('M-57 18L-49 -27L18 -42L57 -10L42 26Z')+L('M-49 -27L10 -5L57 -10M10 -5L0 23',B,2)))+step(400,352,329))
 bxScene('oc-268-10',['Prayer at home','תפילה בבית'],['Newlyweds’ home','בית חתנים'],['Another home','בית פרטי אחר'],[537,131],c=>
  at(400,0,ink('M-233 340V148L0 45L233 148V340Z')+twin(gold('M-260 154L0 37V52L-260 168Z')+g(166,331,.63,arch()))+
   (c?rosette(0,121,36):R(-21,116,35,P,'none',6)+R(21,116,35,B,'none',6)+beam(0,93,42))+
   g(0,312,1,book()))+step(400,341,266))
 bxScene('oc-284-5',['Reading in unison','קריאה בקול אחד'],['Two readers','שני קוראים'],['Three readers','שלושה קוראים'],[600,214],c=>
  rep(c?3:2,i=>at(400+(i-(c?1:.5))*219,0,person(0,283,1.4)+g(0,329,.9,book())+waves(43,140,3)))+step(400,338,333))
 bxScene('oc-303-12',['A removable tooth','שן נשלפת'],['Gold','זהב'],['Another bright material','חומר בולט אחר'],[486,116],c=>{
  const tooth='M0 -96C78 -136 91 -64 64 -15C42 35 48 105 29 114C6 114 21 22 0 16C-24 25 -11 108 -31 114C-51 105 -45 37 -64 -15C-91 -64 -78 -136 0 -96Z'
  return at(400,0,twin(rep(2,i=>g(132+105*i,262-27*i,.73,ink(tooth,shadow,G)+L('M-38 -72Q-63 -44 -27 0',G,4)))))+
   g(400,179,1.14,beam(0,0,134)+ink(tooth,c?'#388684':metal,P)+L('M-41 -72Q-66 -44 -32 0',P,5)+rosette(0,-37,24))+
   L('M377 341H423M400 288V336M389 321L400 336L411 321',P,3)
 })
 bxScene('oc-305-19',['An animal trapped','בהמה שנפלה'],['Water channel','אמת מים'],['Dry pit','בור יבש'],[565,302],c=>{
  const side=ink('M-314 112H-173L-138 330H0V356H-314Z',hatch)+ink('M-178 108H-306V93H-168L-130 330H-141Z')
  const sheep=twin(ink('M-52 63L-44 108H-28L-27 53Z',metal))+
   ink('M-87 15Q-105 -16 -70 -23Q-65 -63 -30 -47Q0 -85 28 -48Q72 -67 74 -22Q110 -7 83 24Q94 62 51 58Q34 90 0 67Q-36 89 -56 62Q-102 56 -87 15Z',mesh)+
   twin(ink('M-42 -59Q-100 -69 -76 -41Q-50 -27 -34 -37Z'))+
   ink('M-40 -69Q0 -106 40 -69Q48 -14 0 6Q-48 -14 -40 -69Z')+
   twin(R(-15,-40,4,P,B))+L('M-10 -15H10',P,3)
  return at(400,0,twin(side)+at(0,218,sheep)+(c?L('M-140 317L-81 306L-58 328H98L144 305',B,2):
   ink('M-146 275Q-47 297 0 268T146 276L137 330H-137Z','#295c64',mint)+rep(3,i=>L(`M-133 ${284+i*14}q51 18 111 0t155 0`,mint,1.6))))
 })
 bxScene('oc-314-5',['A leaf folded for pouring','עלה מקופל למזיגה'],['Myrtle','הדס'],['Grapevine','גפן'],[371,113],c=>{
  const shape=c?'M-201 0Q-208 -64 -125 -91L-125 -54L-65 -127L-48 -102L0 -125L25 -64L82 -78L110 -37L186 0Z':'M-201 0Q-60 -142 186 0Z'
  return rot(344,178,14,ink(shape,'#28524d',mint)+L('M-170 0Q-65 -37 57 -15M-120 0L-78 -55M-50 0L0 -46',mint,2)+
   ink(c?'M-201 0Q-96 51 11 74L95 54L73 31L154 40L186 0Z':'M-201 0Q-42 115 186 0Z','#3a7964',mint)+L('M-236 -14L-198 0Q-38 53 182 0',P,3)+
   L('M-183 -9Q-8 8 183 -3', '#c57968',8))+
   L('M520 221Q573 245 563 284','#cf7863',6)+
   at(564,282,ink('M-75 0Q-62 49 0 45Q62 49 75 0L0 11Z')+oval(0,0,75,14,'#974b45')+gold('M-6 44H6V69L44 76H-44L-6 69Z'))
 })
 bxScene('oc-314-8',['A woven wrapper','חותלת קלועה'],['Dates','תמרים'],['Dried apricots','משמשים מיובשים'],[524,134],c=>
  at(400,0,oval(0,200,176,63,mesh)+rep(11,i=>{
   const x=i<3?(i-1)*86:i<7?(i-4.5)*86:(i-8.5)*84,y=i<3?108:i<7?153:201
   return rot(x,y,(i%3-1)*18,c?oval(0,0,39,35,'#b87934',P)+oval(7,-3,20,24,'none',B):
    oval(0,0,28,55,'#804739')+L('M-12 -40Q-29 6 -8 39M8 -46Q-5 6 11 47',B,2))
  })+
  silk('M-176 191Q0 288 176 191L137 328Q0 390 -137 328Z')+
  rep(6,i=>L(`M${-174+i*6} ${193+i*23}q${174-i*6} 86 ${348-i*12} 0`,B,3))+rosette(0,290,28)))
 bxScene('oc-319-3',['Large pieces together','חתיכות גדולות יחד'],['Two kinds','שני מינים'],['Three kinds','שלושה מינים'],[560,112],c=>{
  const item=i=>i===0?R(0,0,46,P,'#a84e32',2)+R(0,0,38,B,'#e2a470')+
   rep(5,k=>rot(0,0,k*72,oval(0,-20,10,14,'#95432e',P)+R(0,-19,3,P,B))):
   i===1?rot(0,0,27,oval(0,0,35,52,'#337568',mint)+oval(0,0,29,45,'#729477',mint)+
    rep(6,k=>rot(0,0,k*60,oval(0,-16,3,9,P,P)))):
   ink('M-55 -15Q-4 105 60 -15Z','#b77533',P)+ink('M-49 -15Q-4 85 54 -15Z','#e9bf85',P)+
   rep(3,k=>oval(-17+18*k,-1,3,7,'#855834',D))
  return dish(400,305,1)+rep(15,i=>g(202+(i%8)*55+Math.floor(i/8)*27,290+Math.floor(i/8)*31,.4,item((i*7+Math.floor(i/8))%(c?3:2))))+
   rep(c?3:2,i=>at(400+(i-(c?1:.5))*154,119,item(i)+L('M0 126V70L-11 81M0 70L11 81',P,3)))
 })
 bxScene('oc-320-15',['A dedicated cover','כיסוי ייעודי'],['On a barrel','על חבית'],['On a jar','על כד'],[575,216],c=>
  at(400,0,(c?ink('M-88 105H88Q76 166 133 207Q187 282 74 356H-74Q-187 282 -133 207Q-76 166 -88 105Z')+
   silk('M-150 237H150L145 287H-145Z')+rosette(0,260,23):
   ink('M-133 107H133Q173 238 133 334Q0 380 -133 334Q-173 238 -133 107Z')+
   rep(17,i=>L(`M${(i-8)*16} 139q${(i-8)*5} 76 0 ${218-Math.abs(i-8)*3}`,B,2))+
   rep(2,i=>at(0,214+76*i,gold('M-149 0Q0 29 149 0V20Q0 49 -149 20Z'))))+
   g(0,122,c?.72:1,silk('M-167 -35Q0 -106 168 -35L206 51L140 27L84 74L0 45L-88 71L-153 27L-207 52Z')+
    oval(0,-34,167,35,mesh,P)+twin(L('M-147 -8L-147 22M-105 -5L-88 60M-82 -7L-71 55',P,3)))))
 bxScene('oc-320-17',['The fixed grip','בית אחיזה קבוע'],['Natural sponge','ספוג טבעי'],['Absorbent pad','כרית סופגת'],[627,273],c=>
  at(400,0,gold('M-137 224V111Q-137 73 -98 73H98Q137 73 137 111V224H94V136Q94 114 76 114H-76Q-94 114 -94 136V224Z')+
   rep(16,i=>L(`M${-88+i*11} 76v35`,D,1.4))+
   (c?silk('M-221 207H221V335H-221Z')+rep(4,i=>L(`M-221 ${219+i*33}H221`,P,4)):
    ink('M-204 226Q-247 270 -201 294Q-196 352 -125 332Q-82 376 -11 335Q27 355 74 334Q131 370 160 322Q216 338 220 292Q251 246 204 208H-204Z','#886339',P)+
    rep(45,i=>R(-194+i%15*27,240+31*Math.floor(i/15)+8*Math.sin(i*4),4+i%7,B,D,1.8)))+
   step(0,192,220)))
 bxScene('oc-321-3',['Salt on the radishes','מליחת צנון'],['Five slices','חמש חתיכות'],['Three slices','שלוש חתיכות'],[634,239],c=>
  dish(400,316,1.23)+rep(c?3:5,i=>rot(400+(i-(c?1:2))*110,236,29,
   oval(-11,1,68,91,'#974135',B)+oval(0,0,68,91,'#cdc19a',P,3)+
   oval(0,0,58,82,'#c68a68',B,6)+oval(0,0,49,71,'#eddeaf')+
   rep(14,j=>rot(0,0,j*360/14,L('M0 -12V-50','#a98555',1.5)))))+
  rep(46,i=>rot(274+i*17%257,65+i*31%120,i*7,ink('M-3 -3H3V3H-3Z',P,P,1))))
 bxScene('oc-323-6',['For a late drink','שתייה לעת ערב'],['A drinking cup','כוס לשתייה'],['A serving jug','קנקן למזיגה'],[559,161],c=>
  at(400,0,c?ink('M72 139Q216 75 198 212Q181 274 94 266L84 228Q165 227 167 174Q161 134 82 170Z',hatch)+
   ink('M-167 79Q-126 93 -87 75Q-5 46 80 72L62 163Q73 182 113 202Q180 292 78 349H-78Q-174 279 -113 202Q-80 180 -73 156Q-82 120 -167 79Z')+
   silk('M-123 235Q0 278 123 235V280Q0 329 -123 280Z')+rosette(0,274,22)+L('M-140 87Q-50 106 76 80',P,3):
   gold('M-6 242H6V305L108 345H-108L-6 305Z')+ink('M-149 108H149Q141 270 0 272Q-139 270 -149 108Z')+
   silk('M-145 152Q0 199 145 152L128 201Q0 246 -128 201Z')+rosette(0,202,25)+oval(0,108,149,39,mesh,P)+oval(0,108,126,27,'#244553',mint)))
 bxScene('oc-324-4',['Knots in the fodder','קשרים באגודת קש'],['Three ties','שלושה קשרים'],['Four ties','ארבעה קשרים'],[584,113],c=>
  rep(28,i=>{
   const y=124+i*6,k=(i-14)*2
   return L(`M${100+i*13%67} ${y+k}Q359 ${y-k} ${657+i*17%55} ${y+k}`,i%4?B:P,2.7)
  })+rep(c?4:3,i=>at(400+(i-(c?1.5:1))*131,201,
   gold('M-10 -86Q25 -24 -10 94H11Q48 19 11 -86Z')+rosette(17,0,13)+L('M18 0C-42 14 -22 -58 18 0C79 13 22 -63 18 0L57 40',P,4))))
 const basket=()=>ink('M-62 0L-47 83Q0 104 47 83L62 0Z')+silk('M-60 9L-49 78Q0 97 49 78L60 9Z')+
  rep(4,i=>L(`M-${59-i*3} ${11+i*20}Q0 ${37+i*20} ${59-i*3} ${11+i*20}`,P,2))+oval(0,0,62,14,D,P,4)+
  L('M-52 0Q0 -148 52 0',B,6)+rosette(0,49,15)
 bxScene('oc-333-1',['The last basket','הקופה האחרונה'],['Move 4 of 5','פינוי ארבע מתוך חמש'],['Move 3 of 4','פינוי שלוש מתוך ארבע'],[611,113],c=>
  rep(c?3:4,i=>at(400+(i-(c?1:1.5))*161,124,basket()))+
  L('M80 352H273L307 369L343 352H459L511 370L538 352H720',B,4)+
  at(400,278,g(0,0,.8,basket())+beam(0,40,64))+L('M74 247H244L221 229M244 247L221 265',P,4))
 bxScene('oc-333-3',['Dividing the work','חלוקת הטורח'],['One moves all four','אחד מפנה לכולם'],['Two, one, one','שניים, אחד ואחד'],[522,203],c=>
  rep(4,i=>at(172+i*152,272,basket()+L(`M0 -81L${(c?[248,248,476,628][i]:400)-172-i*152} -137`,P,2.5)))+
  rep(c?3:1,i=>person(c?[248,476,628][i]:400,135,.64,true)))
 bxScene('oc-339-2',['Water at the edge','שפת הבריכה'],['Raised rim','שפה מוגבהת'],['Sloping sides','שוליים משופעים'],[624,139],c=>
  at(400,0,twin(ink(c?'M0 311H180L320 128H351V358H0Z':'M0 311H180V156H280V84H318V186H226V358H0Z',hatch)+
   L(c?'M260 170Q337 32 167 154L193 151M167 154L180 127':'M262 125Q223 14 118 157L150 148M118 157L125 123',P,4))+
   ink('M-178 175Q-83 199 0 175T178 175V310H-178Z','#244b50',mint)+
   rep(6,i=>L(`M-172 ${191+i*19}q49 18 98 0t101 0t143 0`,mint,1.6))+
   g(0,116,1.22,splash())))
})()
