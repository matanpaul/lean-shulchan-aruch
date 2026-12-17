'use strict'
// The mark indices match the explicit inputs in the source export.
function externalEngraving(address){
 const stroke=(d,w=1.6,c=brass)=>traced(d,c,w)
 const fill=(d,f='shade',w=1.7)=>traced(d,pale,w,'url(#'+f+')')
 const dark=d=>traced(d,brass,1.7,paper)
 const gold=d=>fill(d,'metal',1.1)
 const oval=(x,y,a,b,f='none',c=brass,w=1.5)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${c}" stroke-width="${w}"/>`
 const ink=(on,d)=>on?d:`<g opacity=".36">${d}</g>`
 const hit=(i,x,y,w,h,d)=>hot(i,engrave(x,y,d+hitBox(-w/2,-h/2,w,h)))
 const glint=(x,y,r=1)=>group(x,y,r,beam(0,0,28)+traced('M0 -16L3 -3L16 0L3 3L0 16L-3 3L-16 0L-3 -3Z',pale,1,pale))
 const rays=(x,y,r,n=40)=>repeat(n,i=>rotated(x,y,i*360/n,stroke(`M0 -${r}v-${i%2?9:i%4?21:32}`,i%2?1:1.7)))
 const sun=(x,y,s=1)=>group(x,y,s,beam(0,0,96)+rays(0,0,42)+ring(0,0,36,pale,'url(#metal)')+ring(0,0,30,paper))
 const stars=(x,y)=>engrave(x,y,glint(-49,-19,.6)+glint(35,19,.85)+glint(8,-49,.45))
 const moon=(x,y,s=1)=>group(x,y,s,fill('M10 -45A46 46 0 1 0 45 12Q-20 15 10 -45Z','hatch')+glint(31,-24,.8))
 const water=(x,y,n,w=11)=>engrave(x,y,repeat(n,i=>stroke(`M${i%2?12:0} ${i*12}`+repeat(w,()=> 'q12 -10 24 0t24 0'),1.25,i%3?patina:brass)))
 const bowl=(x,y,s=1)=>group(x,y,s,gold('M-48 53H48L62 68H-62Z')+fill('M-100 0Q-92 65 0 58Q92 65 100 0Z')+
  oval(0,0,100,17,'url(#metal)')+oval(0,0,91,11,'#254244',paper)+oval(0,0,50,6)+rosette(0,38,12))
 const post=(x,y,h)=>engrave(x,y,gold(`M-7 0H7V${h}H-7Z`)+rosette(0,0,12)+gold(`M-13 ${h}H13v10h-26Z`))
 const arch=(x,y,s=1,lit=false)=>group(x,y,s,fill('M-74 102V-31Q-74 -78 0 -125Q74 -78 74 -31V102Z','cross')+
  dark('M-60 96V-31Q-60 -79 0 -109Q60 -79 60 -31V96Z')+
  (lit?beam(0,6,78):'')+stroke('M-60 -28H60M0 -108V96M-60 40H60')+gold('M-83 98H83V108H-83Z'))
 const leaf=(x,y,a,s)=>group(x,y,s,rotated(0,0,a,fill('M0 0Q-37 -42 -8 -84Q18 -51 0 0Z','hatch')+stroke('M0 0L-8 -84',1,pale)))
 const candle=(x,y,s=1,lit=true)=>group(x,y,s,gold('M-31 22H31L23 31H6V88L48 105H-48L-6 88V31H-23Z')+
  fill('M-14 22V-55Q0 -49 14 -55V22Z')+repeat(4,j=>stroke(`M-13 ${-42+j*15}l26 12`,1))+rosette(0,52,11)+stroke('M0 -52v-10',3)+(lit?flame(0,-61):''))
 const ledge=(x,y,w)=>engrave(x,y,gold(`M0 0H${w}v9H0Z`)+stroke(`M5 16H${w-5}`))
 switch(address){
 case '4.12':return {marks:{0:[427,217],1:[679,125]},draw:v=>
  stars(188,100)+hit(1,534,146,394,149,ink(v[1],water(-181,-35,7,7)+
   repeat(3,i=>engrave(-107+i*95,-24+i*19,beam(0,0,39)+oval(0,0,35,10)+oval(0,0,26,6)+traced('M0 -47Q-20 -15 0 -10Q20 -15 0 -47Z',pale,1.4,'#355965')))))+
  hit(0,400,294,640,138,ink(v[0],repeat(3,i=>bowl((i-1)*201,-11,i===1?1.09:.91)+lettering((i-1)*201,-48,i+1,26))))}
 case '4.14':return {marks:{0:[451,226]},draw:v=>
  arch(609,184,1.4,!v[0])+(v[0]?moon(613,145,.85):sun(613,170,.76))+
  ledge(70,337,635)+bowl(602,262,.86)+hit(0,270,228,394,223,
   post(-172,-69,168)+post(166,-12,111)+fill('M-163 17H160V74H-163Z','cross')+
   fill('M-159 -17Q-98 -50 -19 -12L-26 17H-163Z')+
   (v[0]?fill('M-89 16Q-47 -46 5 -30Q30 -20 159 6V34H-89Z','hatch')+moon(-51,-91,.62)+stars(52,-83):
    fill('M52 20Q99 -1 159 3V86H54Z','hatch')+fill('M-144 11Q-132 -29 -94 -23Q-74 -19 -64 16Z','hatch')))}
 case '4.15':return {marks:{0:[552,107]},draw:v=>
  sun(131,104,.78)+hit(0,400,206,357,345,ring(0,0,163,brass,'url(#shade)',2)+ring(0,0,154,pale,'url(#cross)')+
   ring(0,0,138,brass,paper)+repeat(60,i=>rotated(0,0,i*6,stroke(`M0 -128v${i%5?11:23}`,i%5?2:4,i<(v[0]?60:28)?pale:patina)))+
   rotated(0,0,v[0]?0:168,gold('M-6 15L0 -98L6 15Z'))+rosette(0,0,16)+
   lettering(0,v[0]?71:-42,v[0]?'≥ 60':'< 60',32))+
  repeat(2,j=>engrave(j?636:160,330,repeat(3,i=>leaf(0,0,(j?1:-1)*(i*24-10),1.4-i*.21))))}
 case '9.4':return {marks:{0:[194,123],1:[606,123],2:[464,304]},draw:v=>{
  const spool=(x,i)=>hit(i,x,207,133,211,ink(v[i],gold('M-54 -85H54V-70H-54ZM-54 70H54V85H-54Z')+
   fill('M-40 -70H40V70H-40Z',i?'hatch':'cross')+repeat(10,j=>stroke(`M-40 ${-68+j*13}q42 11 80 0`,1.2,i?patina:pale))+
   lettering(0,126,i?t('Linen','פשתים'):t('Wool','צמר'),24)))
  return spool(148,0)+spool(652,1)+fill('M270 48H530V186L400 232L270 186Z')+
   fill('M270 147L400 194L530 147V166L400 213L270 166Z','cross')+ring(400,173,10,pale,paper,3)+
   hit(2,400,274,187,195,repeat(8,j=>stroke(`M${j-4} -101q${j*3-10} 49 ${(j-3.5)*2} 93t${(j-3.5)*13} 95`,3,j<(v[2]?4:2)?pale:patina))+
    repeat(4,j=>gold(`M-15 ${j*15-58}h30v7h-30Z`))+ink(v[2],glint(-55,11)))
 }}
 case '15.5':return {marks:{0:[396,340],1:[447,201],2:[560,135],4:[680,245]},draw:v=>
  hot(2,ink(v[2],fill('M175 59H584V316H433L390 177L351 316H175Z')+
   fill('M175 83H584V121H175Z','cross')+repeat(14,i=>stroke(`M${i*11+190} 316v23m223 -23v23`,1.2))))+
  hit(1,390,212,84,147,ring(0,-44,17,pale,paper,3)+
   stroke(v[1]?'M-8 -29L-39 103M8 -29L43 103':'M-8 7L-39 103M8 7L43 103',3,v[1]?pale:patina)+
   repeat(6,i=>stroke(`M${-11-i*4} ${i*19-10}l${22+i*8} 11`,2,v[4]?pale:brass)))+
  hit(0,391,316,117,63,ink(v[0],fill('M-44 -17H44V6H-44Z','hatch')+stroke('M-44 0H44',3)))+
  hit(4,661,182,100,208,rotated(0,0,23,gold('M0 114Q-11 -85 -7 -95Q0 -111 7 -95Q10 -85 0 114Z')+
   oval(0,-85,3,9,paper)+stroke('M0 -87Q93 -70 12 12T10 110',3,v[4]?pale:patina)))}
 case '83.3':return {marks:{0:[633,130]},draw:v=>{
  const house=(x,on)=>engrave(x,220,fill('M-109 -55H109V105H-109Z')+
   fill('M-127 -55L0 -150L127 -55Z','hatch')+gold('M-133 -50H133V-40H-133Z')+
   arch(0,46,.56,on)+ledge(-120,103,240)+rosette(0,-86,19))
  return house(208,true)+hot(0,house(585,!v[0])+hitBox(451,72,277,257)+
   lettering(585,367,v[0]?t('and this house','ובית זה'):t('this one too','וגם זה'),28))+
   stroke('M324 221H465')+ring(396,221,31,brass,paper)+lettering(396,232,v[0]?'?':'=',35)
 }}
 case '151.12':return {marks:{0:[230,91],1:[507,132],2:[435,289],3:[609,74]},draw:v=>
  ledge(108,344,584)+repeat(2,i=>post(i?660:140,183,153))+ledge(117,173,566)+
  arch(253,266,.58)+arch(547,266,.58)+fill('M336 330V249Q400 163 464 249V330Z','cross')+
  gold('M351 330V253H449V330Z')+stroke('M400 253V330',3,paper)+rosette(400,287,22)+
  hit(0,191,107,131,125,ink(v[0],post(-51,-52,106)+post(76,-52,106)+arch(11,8,.45)))+
  hit(3,478,45,437,61,ink(v[3],fill('M-218 5L0 -26L211 5Z','hatch')+ledge(-220,5,438)))+
  hit(2,400,247,128,162,ink(v[2],beam(0,-36,78)+repeat(3,j=>stroke(`M${(j-1)*37} -22V-125`,1.7,pale))))+
  hit(1,v[2]?400:555,120,170,107,ink(v[1],ledge(-65,6,130)+stroke('M-49 19V51M49 19V51',5)+candle(0,-26,.29)))}
 case '159.15':return {marks:{0:[692,279],1:[228,150],2:[526,116]},draw:v=>
  hit(0,396,303,603,116,fill('M-300 -58L-233 44H233L300 -58Z')+
   (v[0]?water(-254,-40,6,10):repeat(6,j=>stroke(`M-226 ${j*13-37}h452`,1,patina)))+
   (v[0]?stroke('M213 -58h92l-12 -9m12 9l-12 9',2.8):''))+
  hit(1,193,148,148,158,ink(v[1],gold('M-31 78H31L7 62V-72H-7V62Z')+
   stroke('M-74 -47H74M-51 -46L-78 12H-24L-51 -46M51 -46L24 12H78L51 -46')+
   bowl(-51,10,.28)+bowl(51,10,.28)+rosette(0,-47,11)))+
  hit(2,459,170,184,193,engrave(0,v[2]?47:-48,
   fill('M-36 -67H36V-12L62 16Q72 34 56 35L34 21V79Q32 94 16 86Q11 108 -2 94Q-12 104 -21 87Q-38 92 -38 72L-41 19Z')+
   stroke('M16 86V38M-2 94V38M-21 87V38M-36 -36H36')+gold('M-40 -58H40V-42H-40Z')))+
  lettering(634,165,t('40 se’ah','מ׳ סאה'),29)}
 case '185.5':return {marks:{0:[140,304],1:[590,117],2:[165,116],4:[473,236]},draw:v=>
  ledge(211,305,456)+post(269,317,41)+post(609,317,41)+
  hit(0,121,323,126,75,ink(v[0],fill('M-50 12Q-39 -5 -24 1Q-17 -39 13 -14Q39 -16 50 12Z','hatch')+
   repeat(3,j=>stroke(`M${j*17-20} -32q-11 -14 0 -28t0 -28`,2,patina))))+
  hit(2,168,151,186,103,ink(v[2],fill('M-79 0Q0 -84 79 0Q0 84 -79 0Z')+ring(0,0,29,pale,'url(#metal)')+
   ring(0,0,14,brass,paper)+stroke('M-61 49L61 -49',5)))+
  hit(4,372,245,224,117,oval(0,42,109,16,'url(#shade)')+
   ink(v[4],fill('M-94 28Q-70 -70 62 -26Q90 -17 94 27Q0 53 -94 28Z','hatch')+repeat(4,j=>stroke(`M${j*32-58} -14l18 30`,4,pale))))+
  hit(1,566,204,124,204,fill('M-49 -99H49Q53 -4 0 -1Q-53 -4 -49 -99Z')+
   gold('M-6 -3H6V75L42 96H-42L-6 75Z')+rosette(0,31,11)+
   (v[1]?traced('M-42 -73H42Q38 -9 0 -8Q-38 -9 -42 -73Z',brass,1.5,'#783d35')+oval(0,-73,42,9,'#a05649')+stars(68,-105):''))}
 case '263.8':return {marks:{0:[312,278],1:[409,91],3:[569,178],5:[436,334]},draw:v=>
  ledge(111,305,578)+
  hit(0,400,253,393,87,v[0]?repeat(2,j=>ledge(j?89:-201,36,112)):
   gold('M-159 -44Q-149 14 -21 4H21Q149 14 159 -44H132Q117 -9 0 -14Q-117 -9 -132 -44Z')+
   post(0,-5,37)+rosette(0,3,17))+
  candle(255,v[0]?188:133,v[0]?.96:.74)+
  hit(3,545,174,125,191,candle(0,v[0]?14:-41,v[0]?.96:.74,v[3]))+
  hit(1,400,102,127,126,ring(0,0,53,brass,'url(#shade)')+rays(0,0,56,12)+
   stroke(v[1]?'M0 0V-42M0 0V-29':'M0 0V-42M0 0L28 16',4,pale)+rosette(0,0,10))+
  hit(5,400,353,319,59,repeat(v[5]?2:3,j=>rosette((j-(v[5]?.5:1))*102,0,24)))}
 case '303.18':return {marks:{0:[546,196]},draw:v=>
  repeat(2,j=>engrave(j?643:157,218,fill('M-74 96V-102H-56V-81H-33V-102H-11V-81H11V-102H33V-81H56V-102H74V96Z','hatch')+
   arch(0,34,.57)))+ledge(74,317,652)+
  hit(0,400,191,321,299,
   ink(!v[0],stroke('M-247 -102Q0 57 247 -102',3)+post(-244,-132,49)+post(244,-132,49))+
   rotated(0,0,v[0]?19:-10,oval(0,34,102,117,'url(#metal)',pale,2)+oval(0,36,78,91,paper,paper)+
    fill('M-82 -59L-65 -105H65L82 -59L63 -27H-63Z','cross')+
    oval(0,-80,73,53,'url(#shade)',pale,3)+rosette(0,-80,44)+glint(55,-110)))}
 case '308.51':return {marks:{0:[235,108],1:[150,342],2:[449,206],3:[700,113]},draw:v=>
  hit(3,609,193,208,320,ink(v[3],fill('M-86 158V-62Q-86 -152 0 -152Q86 -152 86 -62V158Z','cross')+
   dark('M-55 125V8H55V125Z')+stroke('M0 8L21 88',4)+ring(21,88,23,brass,'url(#metal)')+
   ring(0,-64,64,pale,paper)+rays(0,-64,33,12)+stroke('M-32 -77L0 -64V-106',3)))+
  hit(2,388,258,160,212,ink(v[2],ring(0,-84,18,brass,paper,4)+ring(0,0,71,pale,'url(#metal)')+ring(0,0,59,brass,paper)+
   repeat(12,j=>rotated(0,0,j*30,stroke('M0 -54v8',3)))+stroke('M-24 18L0 0L32 -24',3)+rosette(0,0,9)))+
  hit(0,175,183,162,248,ink(v[0],post(-67,-115,218)+post(67,-115,218)+
   fill('M-54 -100Q-53 -26 0 0Q53 26 54 91H-54Q-53 26 0 0Q53 -26 54 -100Z')+
   gold('M-31 -61L0 -1L31 -61ZM-48 88L0 51L48 88Z')+stroke('M0 0V58')+ledge(-77,-117,154)+ledge(-77,94,154)))+
  hit(1,182,340,230,60,ink(v[1],ledge(-113,0,226)+rosette(0,0,14)))}

 case '339.4':return {marks:{0:[516,269],1:[633,95],4:[411,222],5:[191,103]},draw:v=>
  hit(1,651,98,157,119,v[1]?sun(0,-5,.73)+water(-73,23,3,3):moon(0,0,.87)+stars(14,11))+
  post(216,101,241)+post(560,101,241)+
  hit(5,389,105,378,137,fill(v[5]?'M-183 0L168 -23L171 15Q-9 71 -183 29Z':'M-183 -17H178V26Q0 75 -183 26Z','cross')+
   repeat(13,j=>stroke(`M${j*27-163} ${(v[5]?20-j*2:30)+17*Math.sin(Math.PI*j/12)}v23`,2)))+
  hit(4,372,247,188,135,ink(v[4],ring(-29,0,51,pale,'none',9)+ring(29,0,51,brass,'none',9)+glint(0,-43,.82)))+
  hit(0,517,308,84,118,ink(v[0],candle(0,0,.53)))+
  repeat(2,i=>engrave(i?630:151,332,leaf(0,0,-24,1.24)+leaf(0,0,18,1.6)+leaf(0,0,49,.81)))}
 case '404.1':return {marks:{0:[441,120],1:[226,268],2:[672,283]},draw:v=>
  hit(1,205,289,261,148,ink(v[1],fill('M-121 55L-80 -12L-35 7L9 -73L124 55Z','hatch')+
   stroke('M-24 -17L9 -73L55 -21L23 -35L4 -23Z',2,pale)))+
  hit(2,590,295,288,140,ink(v[2],water(-133,-27,6,5)+fill('M-75 -71H74L51 -33H-52Z')+
   fill('M-6 -172V-78H-88Z','hatch')+fill('M6 -152V-78H68Z')))+
  hit(0,394,217,127,295,post(0,-98,219)+ledge(v[0]?-79:-21,-114,v[0]?158:42)+
   rosette(0,-140,18)+stroke('M-79 -103V129M-88 -103H-70M-88 129H-70',2)+lettering(-117,-6,'> 10',24))+
  sun(169,115,.74)}
 case '562.8':return {marks:{0:[644,289]},draw:v=>
  hit(0,400,218,528,299,fill('M-255 -145H255V145H-255Z')+
   fill('M-255 -144H255V-87H-255Z','cross')+
   repeat(5,j=>gold(`M${j*100-206} -162h12v44h-12Z`))+
   repeat(21,j=>engrave((j%7-3)*67,(Math.floor(j/7)-1)*67+27,
    dark('M-29 -29H29V29H-29Z')+((v[0]?[1,4,8]:[2,9,16]).includes(j)?
     ring(0,0,23,pale,'url(#metal)')+lettering(0,10,t(['S','M','T','W','T','F','S'][j%7],'אבגדהוש'[j%7]),25,paper):
     ring(0,0,3,patina,patina)))))+
  moon(82,112,.67)+stars(708,195)}
 case '632.4':return {marks:{0:[422,122],1:[681,279]},draw:v=>
  post(101,96,236)+post(513,96,236)+ledge(80,93,452)+
  fill('M115 124H498V325H115Z','hatch')+
  repeat(2,j=>engrave(216+j*185,0,fill('M-61 52H61V121H-61Z','cross')+
   lettering(0,90,'2',30)+stroke('M-61 38H61M-61 31V43M61 31V43')))+
  hit(0,312,112,168,183,ink(v[0],repeat(6,i=>leaf(-25+i*10,7,3,.85)))+
   stroke('M-36 43H30M-36 38V48M30 38V48')+lettering(-2,78,'< 3',28))+
  hit(1,650,265,179,181,ink(v[1],fill('M-73 -57H73V69H-73Z')+arch(0,14,.48)+
   repeat(9,i=>leaf(-71+i*17,-54,32,.71))+ledge(-84,-57,168)))+
  ledge(90,333,432)+bowl(307,279,.59)}
 default:throw new Error('Missing OC scene '+address)
 }
}
