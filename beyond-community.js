'use strict'
// Yoreh De’ah · vows, communal life, fields and mourning.
// A cutaway or plan shows only the circumstance being compared.
;(()=>{
 const add=(ref,...args)=>bxScene('yd-'+ref,...args)
 const at=group,rep=repeat,ink=traced,chisel=rosette
 const metal='url(#metal)',shade='url(#shade)',cut='url(#hatch)',tile='url(#cross)'
 const edge=(d,fill=shade,w=2)=>ink(d,brass,w,fill)
 const gold=d=>ink(d,pale,1.4,metal)
 const box=(x,y,w,h,f=shade)=>edge(`M${x} ${y}h${w}v${h}h-${w}Z`,f)
 const faint=(obj,n=.34)=>`<g opacity="${n}">${obj}</g>`
 const oval=(x,y,a,b,fill=paper,stroke=brass)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${fill}" stroke="${stroke}" stroke-width="1.6"/>`
 const dial=(x,y,r)=>at(x,y,r/100,ring(0,0,100,brass,paper,2)+ring(0,0,94,patina)+ring(0,0,80,pale,shade)+rep(48,i=>turn(i*7.5,ink('M0 -94v'+(i%4?6:13),i%4?brass:pale,2),0,0)))
 const pin=(x,y,s=1)=>at(x,y,s,oval(0,8,39,10)+gold('M-16 0L-11 -50H11L16 0Z')+ring(0,-64,16,pale,metal,2)+oval(0,0,25,6,metal)+beam(0,-63,41))
 const coin=(x,y,r=26)=>at(x,y,r/32,ring(0,0,32,pale,metal,2)+chisel(0,0,26))
 const arrow=(x,y,angle=0)=>rotated(x,y,angle,gold('M0 0l-18 -9 4 9 -4 9Z'))
 const glyphs=(x,y,w,n,step=14)=>rep(n,j=>at(x,y+j*step,1,rep(12,i=>ink(`M${w*i/12} 0h${w*(.034+.011*((i+j*2)%4))}`,j%4?brass:pale,step*.36))))
 const paperSheet=(x,y,s=1)=>at(x,y,s,box(-85,-104,170,208,paper)+box(-78,-96,156,192,shade)+ink('M-54 -63H54M-54 -57H54',pale,2)+glyphs(-56,-37,112,6)+chisel(0,68,19))
 const book=(x,y,s=1)=>at(x,y,s,[-1,1].map(k=>`<g transform="scale(${k},1)">`+
  edge('M0 72Q74 51 129 69V-72L106 -73L0 -48Z',cut)+edge('M0 67Q58 38 119 53V-83Q50 -98 0 -64Z')+
  rep(9,i=>ink(`M13 ${-56+i*12}q38 -16 90 -12`,i%3?brass:pale,2.4))+'</g>').join('')+gold('M-4 -65h8V78h-8Z'))
 const scroll=(x,y,s=1)=>at(x,y,s,box(-99,-75,198,150,shade)+rep(3,j=>glyphs(j*59-85,-53,51,10,11.5))+
  [-99,99].map(u=>at(u,0,1,box(-7,-121,14,242,metal)+box(-17,-77,34,154,metal)+rep(2,i=>at(0,i?82:-82,1,oval(0,0,29,8,metal)+chisel(0,i?24:-24,10))))).join(''))
 const roof=(x,y,s=1)=>at(x,y,s,box(-108,-39,216,132,tile)+edge('M-140 -38L0 -130L140 -38Z')+
  ink('M-113 -46L0 -118L113 -46ZM-101 -55H101',brass,2)+box(-133,-40,266,13,metal)+
  edge('M-36 92V5a36 36 0 0 1 72 0V92Z',paper)+chisel(0,-77,23)+box(-120,92,240,10,metal)+
  rep(2,i=>at(i?79:-79,16,1,box(-15,-26,30,52,shade)+ink('M0 -26v52M-15 0H15',pale,2))))
 const bowl=(x,y,s=1)=>at(x,y,s,edge('M-110 0Q-91 99 0 99T110 0Z')+edge('M-104 19Q0 55 104 19L80 61Q0 99 -80 61Z',tile)+oval(0,0,110,24,metal)+oval(0,0,98,17)+oval(0,97,45,7,metal))
 const column=(x,y,s=1)=>at(x,y,s,box(-20,-165,40,173,shade)+rep(6,i=>box(-18+6*i,-165,5,165,metal))+
  rep(2,i=>at(0,i?1:-175,1,box(-29,-9,58,15,tile)+box(-36,i?6:-16,72,10,metal))))
 const leaf=(x,y,a,s=1,fill='#22514b')=>at(x,y,s,turn(a,edge('M0 0Q-33 -38 0 -91Q35 -41 0 0Z',fill)+ink('M0 0V-78M0 -24l-12 -19M0 -39l13 -21M0 -50l-10 -14',pale,1.5),0,0))
 const basket=(x,y,s=1)=>at(x,y,s,oval(0,0,93,16)+rep(10,i=>ring(i%5*31-62+(i>4?4:0),i>4?-9:-35,17,brass,i%2?shade:metal))+
  edge('M-96 -4Q0 24 96 -4L67 74Q0 96 -67 74Z',tile)+ink('M-96 -4Q0 24 96 -4M-75 57Q0 80 75 57',pale,5))
 const loaf=(x,y,s=1)=>at(x,y,s,oval(0,0,61,32,'#946237',pale)+rep(4,i=>ink(`M${-41+i*20} -18l18 29`,pale,5)))
 const crescent=(x,y)=>at(x,y,1,beam(0,0,65)+gold('M21 -39A46 46 0 1 0 43 19A39 39 0 0 1 21 -39Z'))
 const sun=(x,y)=>at(x,y,1,beam(0,0,98)+ring(0,0,31,pale,metal)+rep(24,i=>turn(i*15,ink('M0 -36V-'+(i%2?47:59),pale,2),0,0)))
 const flock=(x,y,s=1)=>at(x,y,s,rep(2,i=>box(i?11:-26,7,7,36,metal))+oval(0,0,40,26,shade)+rep(10,i=>ring(35*Math.cos(i*.628),22*Math.sin(i*.628),10,brass,shade))+oval(37,1,14,20,metal)+ring(43,-4,3,paper,paper))

 add('216-4',['The family house','בית האב'],['Child','בן'],['Grandchild','נכד'],[537,236],b=>
  roof(224,216,1.18)+ink('M401 210H497M497 104V328M497 104H594M497 214H594M497 328H594',patina,2)+
  rep(3,i=>at(625,102+i*112,1,dial(0,0,50)+pin(0,23,.65)))+
  ink('M397 210H480V'+(b?326:214)+'H570',pale,3)+arrow(570,b?326:214)+beam(625,b?326:214,85))
 add('216-7',['Permission from two names','רשות משני אנשים'],['Lending','הלוואה'],['Selling','מכירה'],[582,152],b=>
  paperSheet(233,206,1.34)+coin(179,295,33)+faint(coin(282,295,33))+
  ink('M405 209H679',pale,2)+arrow(680,209)+rep(3,i=>coin(479+i*62,160))+
  (b?basket(546,263,.87):ink('M671 229Q536 353 414 233',brass,3)+arrow(414,233,220)))
 add('217-4',['A messenger at market','שליח בשוק'],['Gourds','דילועים'],['Another vegetable','ירק אחר'],[515,193],b=>
  edge('M170 203Q400 -96 630 203',paper)+ink('M179 203Q400 -82 621 203',pale,4)+
  rep(3,i=>at(264+i*136,191,.9,leaf(0,0,i*30-40)+
  (b?edge('M-46 0Q-60 59 0 117Q57 60 46 0Z','#a26d42')+ink('M-30 23h33M0 45h27M-19 63h19',pale,3):
   rep(5,j=>oval(0,21,78-j*15,68,shade)))))+
  edge('M119 233H681L623 340H177Z',tile)+box(111,225,578,19,metal)+chisel(400,289,36))
 add('217-48',['A congregation recites','אמירה בציבור'],['Torah reading','קריאת התורה'],['Kedushah','קדושה'],[529,181],b=>
  rep(5,i=>pin(174+i*113,336,.96))+
  (b?book(400,164,1.35)+rep(3,i=>ink(`M${222-i*26} 82q-70 78 0 144M${578+i*26} 82q70 78 0 144`,brass,2)):scroll(400,154,1.06)))
 add('221-5',['One shared bowl','קערה משותפת'],['Open bowl','קערה פתוחה'],['Fixed divider','מחיצה קבועה'],[385,98],b=>
  oval(400,218,220,145,metal)+oval(400,218,207,130,shade)+oval(400,218,191,117)+
  rep(8,i=>at(400+135*Math.cos((i+.5)*Math.PI/4),218+78*Math.sin((i+.5)*Math.PI/4),.69,leaf(0,10,i*45, .75)+loaf(0,0,.66)))+
  rep(2,i=>rotated(i?700:100,212,i?17:-17,box(-6,-62,12,189,metal)+oval(0,-65,30,53,metal)+oval(0,-65,24,46,shade)))+
  (b?box(386,85,28,266,metal)+beam(400,215,64):''))
 add('228-21',['An oath among friends','שבועה על דעת חברים'],['Four people','ארבעה'],['Five people','חמישה'],[531,120],b=>{
  const n=b?5:4,pts=Array.from({length:n},(_,i)=>[400+231*Math.sin(i*2*Math.PI/n),219-133*Math.cos(i*2*Math.PI/n)])
  return oval(400,219,246,148,'none',patina)+pts.map(([x,y],i)=>pts.slice(i+1).map(([u,v])=>ink(`M${x} ${y}L${u} ${v}`,brass,2)).join('')).join('')+
   chisel(400,219,44)+pts.map(([x,y])=>dial(x,y,46)+pin(x,y+25,.71)).join('')
 })
 add('239-14',['Two promises in a day','שתי שבועות ביום אחד'],['Twice twenty days','פעמיים עשרים יום'],['Twice seven days','פעמיים שבעה ימים'],[505,94],b=>
  rep(2,j=>at(247+j*306,212,1,dial(0,0,144)+rep(b?7:20,i=>turn(i*360/(b?7:20),ring(0,-94,9,pale,metal),0,0))+
   ring(0,0,70,brass,paper)+lettering(0,18,b?7:20,60)))+chisel(400,212,25))
 add('240-9',['Words that endure','מילים שנשמרות'],['Written tribute','דברים בכתב'],['Recorded speech','נאום מוקלט'],[493,117],b=>
  (b?box(219,94,362,237,shade)+box(224,100,352,226,tile)+
   rep(2,i=>at(313+i*174,187,1,dial(0,0,79)+rep(5,j=>turn(72*j,ring(0,-42,14,brass,paper),0,0))+coin(0,0,16)))+
    ink('M244 211L324 301H474L556 211',pale,5)+box(351,279,96,37,metal):
   paperSheet(394,202,1.42)+rotated(525,229,33,gold('M0 104Q-54 -40 -2 -194Q67 -67 0 104Z')+ink('M0 142V-161',paper,3)+rep(11,i=>ink(`M0 ${-106+i*15}l20 -21`,paper,1))))+
   rep(2,i=>at(120+i*560,210,1,chisel(0,0,29)+ink('M0 -39V-121M0 39V121',brass))))
 add('245-17',['Ready to teach','הכנה להוראה'],['Staying up late','ערות עד מאוחר'],['Another commitment','מחויבות נוספת'],[564,118],b=>
  book(296,233,1.41)+box(103,350,584,10,metal)+
  (b?dial(591,189,108)+ink('M550 141L591 189V109',pale,6)+coin(591,189,13):
   crescent(610,99)+box(563,225,44,117,'#ccb990')+oval(585,341,68,9,metal)+flame(585,218,1.16)))
 add('249-6',['A path to a livelihood','דרך לפרנסה'],['Finding work','מציאת עבודה'],['Funding training','מימון הכשרה'],[281,176],b=>
  (b?book(249,206,1.13)+rep(4,i=>coin(175+i*49,310,22)):
   roof(236,205,1.1)+box(176,196,120,35,metal))+
  dial(572,202,131)+turn(-40,box(564,110,16,183,metal)+box(518,110,108,31,metal),572,202)+turn(40,box(563,115,18,181,metal)+rep(16,i=>ink(`M563 ${130+i*10}h9`,paper,1.5)),572,202))
 add('251-12',['Fines changing hands','קנסות שעוברים מיד ליד'],['Two-way exchange','החלפה בין שניים'],['Three-way cycle','סבב בין שלושה'],[420,99],b=>{
  const points=b?[[215,303],[400,99],[585,303]]:[[189,212],[611,212]]
  return points.map(([x,y],i)=>{
   const [u,v]=points[(i+1)%points.length],len=Math.hypot(u-x,v-y)
   return rotated(x,y,Math.atan2(v-y,u-x)*180/Math.PI,ink(`M58 -28H${len-64}`,pale,2)+arrow(len-64,-28)+coin(len/2,-28,31))
  }).join('')+points.map(([x,y])=>dial(x,y,55)+pin(x,y+31,.9)).join('')
 })
 add('256-3',['What each person gives','כמה כל אחד נותן'],['Daily food collection','תמחוי יומי'],['Community fund','קרן ציבורית'],[447,207],b=>
  rep(3,i=>at(219+i*181,117,1,pin(0,0,.87)+rep(i+1,j=>coin((j-i/2)*41,54,20))))+
  (b?box(231,216,338,121,tile)+box(220,204,360,29,metal)+box(363,209,74,10,paper)+chisel(400,277,33):
   bowl(400,222,1.34)+loaf(400,210,1.14)))
 add('259-2',['A gift to the synagogue','מתנה לבית הכנסת'],['A scroll','ספר תורה'],['A bench','ספסל'],[499,260],b=>
  column(141,331,1.28)+column(659,331,1.28)+edge('M103 100Q400 -24 697 100Z',tile)+box(95,94,610,14,metal)+
  (b?box(206,158,388,78,tile)+box(190,234,420,18,metal)+rep(2,i=>column(251+298*i,337,.45))+chisel(400,198,35):scroll(400,230,.99)))
 add('279-5',['Between the lines','בין השורות'],['Two lines omitted','שתי שורות חסרות'],['Four lines omitted','ארבע שורות חסרות'],[584,228],b=>
  box(144,71,512,278,shade)+box(157,84,486,252,paper)+
  rep(3,i=>at(177+154*i,111,1,glyphs(0,0,132,3,18)+glyphs(0,140,132,4,18)+
   (i===1?faint(box(-8,47,145,84,cut))+glyphs(0,56,132,b?8:6,b?9.5:13):
    glyphs(0,56,132,4,19))))+
  ink('M660 158h22v84h-22',pale,3)+lettering(714,213,b?4:2,38))
 add('280-2',['Matching parchment','יריעות תואמות'],['Three new sheets','שלוש יריעות חדשות'],['One matching spare','יריעה תואמת אחת'],[404,91],b=>
  rep(5,i=>{
   const fresh=b?i===2:i>0&&i<4
   return at(110+i*118,130,1,box(0,0,112,198,!b&&fresh?'#4f4232':shade)+
    glyphs(13,22,90,14,12)+rep(13,j=>ink('M109 '+(12+j*14)+'h12',pale,1.7))+
    (fresh?beam(56,-37,44)+arrow(56,-10,90)+ink('M56 -54v32',pale,2):''))
  }))
 add('286-6',['Posts of a portico','עמודי האכסדרה'],['Roof supports','תומכי גג'],['Also future doorposts','גם מזוזות לשער עתידי'],[285,221],b=>
  faint(column(278,303,1.07)+column(662,303,1.07)+box(278,112,384,202,tile))+
  edge('M128 102L239 51H741L633 102Z',cut)+edge('M633 102L741 51V71L633 122Z')+
  box(128,102,505,23,metal)+column(192,339,1.18)+column(571,339,1.18)+
  (b?'<g stroke-dasharray="7 7">'+ink('M228 349V141H535V349ZM381 141V349M228 141L381 349L535 141',pale,2)+'</g>'+coin(359,250,13)+coin(404,250,13):'')+
  box(115,358,520,10,metal))
 add('295-4',['Where roots reach','עד היכן מגיעים השורשים'],['Hard rock','סלע קשה'],['Permeable layer','שכבה חדירה לשורשים'],[514,231],b=>
  edge('M125 196H675V351H125Z',cut)+box(131,199,538,147,paper)+
  ink('M149 316Q293 277 418 322T652 310',brass,14)+
  (b?rep(18,i=>box(157+i*27,235,16,27,metal)):edge('M153 231L286 223L459 235L558 218L632 230V269H166Z',shade))+
  rep(3,i=>at(241+162*i,195,1,leaf(0,0,-36,1.23)+leaf(0,0,27,1.42)+
    (b?ink('M0 0Q-11 36 -9 80L-26 108M-9 74l26 41M-8 41l25 20v40',pale,3):ink('M0 0L-3 26l-37 6M-3 19l38 5',pale,3)))))
 const vine=(x,y)=>at(x,y,.81,ink('M0 0v-55q11 -62 -51 -40t3 23',brass,5)+leaf(0,-55,51,.74)+rep(6,i=>ring([0,15,30,8,22,15][i],-45+Math.floor(i/3)*13+(i===5?13:0),8,pale,shade)))
 add('296-33',['Between the vines','בין שורות הגפנים'],['Three rows','שלוש שורות'],['Four rows','ארבע שורות'],[432,220],b=>{
  const start=b?175:250
  return rep(b?4:3,i=>at(start+150*i,0,1,ink('M0 90V314',patina)+
   (i===0||i===(b?3:2)?'':'<g opacity=".51">')+rep(3,j=>vine(0,137+j*83))+(i===0||i===(b?3:2)?'':'</g>')))+
   rep(b?3:2,i=>at(start+i*150,341,1,ink('M0 -12v20M0 0h150M150 -12v20',brass,2)+lettering(75,-9,'2',25)))
 })
 const wheat=(x,y,s=1)=>at(x,y,s,ink('M0 0v-94',pale,2)+rep(4,i=>at(0,-28-i*14,1,leaf(0,0,-35,.32,metal)+leaf(0,0,35,.32,metal))))
 add('297-23',['One furrow of flax','תלם פשתן אחד'],['Testing the soil','בדיקת קרקע'],['Growing for harvest','גידול לקציר'],[617,191],b=>
  edge('M90 306L245 132H612L702 306Z',cut)+
  rep(2,i=>rep(4,j=>rep(3,k=>wheat(119+i*322+70*j+(i?-13:22)*(2-k),179+k*60,.78))))+
  at(391,0,1,rep(4,i=>ink('M0 '+(144+i*52)+'v-58',pale,3)+chisel(0,86+i*52,17)))+
  at(651,114,.83,dial(0,0,95)+(b?rep(5,i=>rotated(0,53,i*11-22,wheat(0,0,1.12)))+box(-18,15,36,13,metal):gold('M-10 -57H10V13Q43 38 0 60Q-43 38 -10 13Z'))))
 add('297-26',['Intertwined leaves','עלים מסתבכים'],['Three named crops','שלושת המינים'],['Another spreading leaf','מין מתפשט נוסף'],[542,162],b=>
  rep(3,i=>at(205+i*191,304,1,oval(0,0,101,21,shade)+rep(6,j=>leaf(0,0,(j-2.5)*18,1.94+(j%2)*.64,i===2&&b?'#986838':i===0?'#245b52':shade))+
   (i===2&&b?rep(4,j=>rotated(0,0,(j-1.5)*29,wheat(0,0,1.25))):i===1?rep(3,j=>oval(-20+j*20,0,23,39,'#976938')):oval(0,0,62,21,metal)))))
 add('297-34',['Six species in one bed','שישה מינים בערוגה'],['Six by six','שישה על שישה'],['A larger bed','ערוגה גדולה יותר'],[574,252],b=>{
  const w=b?302:188,h=b?147:108
  return box(400-w,210-h,2*w,2*h,tile)+box(412-w,222-h,2*w-24,2*h-24,paper)+
   rep(6,i=>at(400+(i%3-1)*w*.62,253+(i<3?-1:1)*h*.43,.83,oval(0,0,56,9)+
    (i===0?wheat(0,0):i===1?vine(0,0):rep(i,j=>leaf(0,0,(j-(i-1)/2)*25,1.06,[cut,metal,shade,'#367469'][i%4])))))
 })
 add('300-4',['Layers of cloth','שתי שכבות בד'],['Closed stocking','גרב סגור'],['Side opening','פתח לאורך הצד'],[396,223],b=>{
  const shape='M-60 -137H63V17L161 66Q223 113 165 131H-18Q-63 131 -60 79Z'
  return at(307,202,1,edge(shape,shade)+edge(shape,tile)+box(-66,-141,134,21,metal)+
    faint(at(b?191:12,b?-4:0,.9,edge(shape,paper)+edge(shape,cut)+ink('M-56 -119V70Q-54 110 -15 112H145',pale,3)),b?1:.52)+
    (b?ink('M92 6H149',pale,4)+arrow(151,6):rep(10,i=>ink(`M-59 ${-96+i*21}l12 8`,pale,2))))
 })
 add('320-5',['A share of the flock','חלק בעדר'],['One tenth','עשירית'],['One twentieth','אחד מעשרים'],[384,164],b=>
  rep(20,i=>at(151+i%7*83,131+Math.floor(i/7)*89,.78,(i<(b?1:2)?beam(0,0,94)+ring(0,0,51,pale,'none',3):'')+flock(0,0)))+
  at(661,315,.7,gold('M-50 28L-72 -45L-30 -13L0 -65L30 -13L72 -45L50 28Z')+box(-51,26,102,15,tile)+chisel(0,-5,14)))
 add('331-89',['Figs above the courtyard','תאנים מעל החצר'],['In the tree','בראש העץ'],['On a ladder','על סולם'],[457,95],b=>
  box(133,334,544,16,metal)+edge('M270 332Q309 261 282 195L174 156L280 173L306 94L329 160L442 107L342 194Q300 259 355 332Z',cut)+
  rep(15,i=>at(156+i%5*76,95+Math.floor(i/5)*50,.76,leaf(0,4,i*117,.84)+oval(0,11,13,19,metal)))+
  (b?rotated(562,228,-17,box(-46,-120,10,231,metal)+box(36,-120,10,231,metal)+rep(7,i=>box(-37,i*30-92,74,8,metal))):'')+
  pin(b?538:344,b?147:124,1.14))
 add('331-117',['Who will tithe?','מי יעשר?'],['No written reply','בלי אישור בכתב'],['Written undertaking','התחייבות בכתב'],[600,253],b=>
  pin(147,242,1.85)+pin(655,242,1.85)+basket(396,179,1.24)+
  ink('M200 102H585',brass,2)+arrow(594,102)+
  (b?ink('M600 301H198',brass,2)+arrow(195,301,180)+paperSheet(390,303,.55):lettering(400,331,'?',62)))
 add('335-4',['A morning visit','ביקור בבוקר'],['Morning alone','הבוקר בלבד'],['Evening condition known','מצב הערב ידוע'],[591,151],b=>
  dial(230,140,90)+sun(230,140)+
  (b?dial(576,140,90)+crescent(576,140)+ink('M319 140H480',pale,2):faint(dial(576,140,90)+lettering(576,166,'?',74)))+
  rep(2,i=>at(i?650:147,318,1,box(-7,-71,14,116,metal)+coin(0,-83,12)))+
  box(156,289,488,38,tile)+oval(232,271,66,19,metal)+edge('M297 289Q365 215 477 254L640 271V304H297Z',cut))
 add('378-1',['The first meal','סעודת הבראה'],['A neighbor','שכן'],['A colleague','חבר לעבודה'],[237,97],b=>
  (b?box(125,152,211,127,tile)+box(189,121,82,31,metal)+box(215,179,31,46,metal)+ink('M127 194H333',brass,3):roof(216,201,1.05))+
  arrow(435,207)+ink('M365 207H424',pale,3)+bowl(576,218,1.02)+loaf(562,206,1.12)+leaf(580,196,39,.93))
 add('379-4',['A private table','שולחן בצנעה'],['Three mourners','שלושה אבלים'],['Four mourners','ארבעה אבלים'],[472,312],b=>
  oval(400,224,237,111,metal)+oval(400,224,222,100,tile)+oval(400,224,197,83)+
  rep(b?4:3,i=>at(400+249*Math.sin(i*2*Math.PI/(b?4:3)),229-116*Math.cos(i*2*Math.PI/(b?4:3)),1,
   pin(0,0)+oval(0,0,32,9,metal)))+loaf(400,217,1.24))
 add('380-21',['The partners’ shop','חנות השותפים'],['One partner remains','שותף אחד נשאר'],['Two partners remain','שני שותפים נשארו'],[535,233],b=>
  box(166,120,468,213,paper)+box(144,317,512,25,metal)+
  rep(9,i=>at(148+56*i,0,1,edge('M0 135L15 62H60L56 135Q28 185 0 135Z',i%2?tile:shade)))+
  box(150,59,518,13,metal)+faint(pin(240,288,1.39))+
  rep(b?2:1,i=>pin(420+123*i,288,1.39))+box(201,285,398,25,tile))
 add('400-1',['A familiar role','תפקיד קבוע'],['Third aliyah','עלייה שלישית'],['Opening the ark','פתיחת הארון'],[464,137],b=>
  edge('M220 330V143Q400 -47 580 143V330Z',tile)+chisel(400,99,32)+box(242,140,316,191,paper)+
  (b?scroll(400,235,.72)+rep(2,i=>at(i?558:242,140,1,edge(i?'M0 0L104 -26V221L0 190Z':'M0 0L-104 -26V221L0 190Z',tile)+coin(i?88:-88,95,14))):
   box(253,148,294,172,shade)+scroll(400,204,.57)+rep(3,i=>dial(334+i*66,294,26)+lettering(334+i*66,303,i+1,27,i===2?pale:patina))+beam(466,294,45))+
  box(196,335,408,15,metal))
})()
