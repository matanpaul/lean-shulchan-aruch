'use strict'
;(()=>{
 const g=group,r=repeat,shade='url(#shade)',gold='url(#metal)',hatch='url(#hatch)',jade='#28625f',clay='#995337'
 const p=(d,f='none',c=brass,w=1.8)=>traced(d,c,w,f)
 const box=(x,y,w,h,f=shade,c=brass)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" stroke="${c}" fill="${f}" stroke-width="2"/>`
 const oval=(x,y,rx,ry,f=shade,c=brass)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" stroke="${c}" stroke-width="2"/>`
 const coin=(x,y,s=1)=>g(x,y,s,ring(0,0,33,pale,gold)+ring(0,0,28,brass,paper)+rosette(0,0,21))
 const badge=(x,y,n)=>ring(x,y,30,pale,paper,2)+lettering(x,y+10,n,29)
 const person=(x,y,s=1,color=jade)=>g(x,y,s,ring(0,-42,18,brass,shade,2)+p('M-27 36V2Q-25 -25 0 -19Q25 -25 27 2V36Z',color)+p('M-17 34V7M17 34V7M-7 -17L0 -3L7 -17',gold))
 const shop=(x,y,s,c=jade)=>g(x,y,s,box(-77,-48,154,121)+box(-61,-17,122,69,paper)+box(-69,34,138,16,gold)+
  r(7,i=>engrave(-84+24*i,-34,p('M0 0L8 -42H32L24 0V12Q12 27 0 12Z',i%2?shade:c)))+
  r(4,i=>oval(-44+i*29,21,12,11,'url(#cross)')))
 const arrow=(x,y)=>engrave(x,y,p('M-43 0H43M26 -16L43 0L26 16','none',pale,3))
 const clock=(x,y,a)=>engrave(x,y,ring(0,0,70,brass,shade,3)+ring(0,0,62,patina)+
  r(12,i=>turn(30*i,p('M0 -59v8'),0,0))+turn(a,p('M0 0V-38','none',pale,5),0,0)+p('M0 0V-49','none',pale,3)+rosette(0,0,7))
 const fruit=(x,y,s=1)=>g(x,y,s,oval(0,4,11,14,clay)+p('M0 -9Q-5 -23 9 -18Q10 -7 0 -9Z',jade))
 const bread=(x,y,s=1)=>g(x,y,s,oval(0,0,43,22,'#996333')+r(4,i=>traced(`M${-28+14*i} 9l13 -20`,pale,3)))
 const crate=(x,y)=>engrave(x,y,box(-92,-63,184,138)+box(-85,-56,170,122,hatch)+box(-83,-7,166,21,gold)+box(-12,-52,24,115,gold)+rosette(0,3,16))
 const pile=(x,y,n)=>engrave(x,y,r(n,i=>engrave(0,-26*i,box(-49,0,98,17,gold)+oval(0,0,49,10,gold)+oval(0,-2,40,7,shade)))+badge(0,53,n))

 bxScene('cm-143-1',["Time at the fair", "שהות ביריד"],["30 days", "שלושים יום"],["60 days", "שישים יום"],[610,295],b=>shop(215,214,1.38)+person(327,280,.9,clay)+
  box(414,75,244,242,paper)+box(414,75,244,35,clay)+
  r(4,i=>box(433+i*60,58,18,36,gold))+
  r(60,i=>ring(437+22*(i%10),134+23*Math.floor(i/10),6,brass,i<30||b?gold:paper))+
  badge(532,286,b?60:30))

 bxScene('cm-155-7',["The padded mill", "ריחיים מרופדות"],["Stone base", "בסיס אבן"],["Padded base", "בסיס מרופד"],[403,315],b=>box(584,67,76,271,hatch)+r(6,i=>p(`M584 ${104+i*39}h76`))+
  box(114,282,303,47,b?jade:shade)+
  (b?r(11,i=>p(`M${120+26*i} 289q12 31 24 0`)):p('M224 282v47M332 282v47'))+
  r(2,i=>engrave(263,229-i*64,box(-126,0,252,52)+oval(0,0,126,24,'url(#cross)')))+
  box(187,79,21,89,gold)+rosette(263,168,14)+
  r(3,i=>p(`M${438+i*37} 125q38 53 0 110`,'none',pale,2.6))+
  (b?'':r(3,i=>p(`M${451+i*39} 270l-10 16 10 16 -10 16`,'none',patina,3))))

 bxScene('cm-155-36',["Evening smoke", "עשן בערב"],["Continuous smoke", "עשן רצוף"],["Every evening", "בכל ערב"],[412,134],b=>box(246,242,305,120,hatch)+
  p('M217 241L381 146L580 241Z',shade)+box(450,137,54,94,clay)+box(441,126,72,18,gold)+
  box(318,263,91,99,paper)+box(448,264,60,56,jade)+
  (b?p('M214 46A58 58 0 1 0 260 139Q180 143 214 46Z',gold):beam(203,95,100)+ring(203,95,36,pale,gold))+
  r(b?2:5,i=>p(`M${462+i*8} 117Q${399+i*8} 98 ${499+i*18} ${78+i*4}T${630+i*20} 52`,'none',i%2?patina:brass,4)))

 bxScene('cm-156-5',["At the alley entrance", "בפתח המבוי"],["Alongside the first shop", "לצד החנות הראשונה"],["Intercepting all customers", "כל הלקוחות נעצרים בפתח"],[403,332],b=>p('M286 370L332 56H462L510 370M98 370H702','none',patina,3)+
  shop(201,136,1.02)+shop(b?584:593,b?298:136,1.03,clay)+
  r(4,i=>person(387+i%2*31,306-52*i,.46))+
  (b?arrow(475,308):turn(180,arrow(304,149),304,149)))

 bxScene('cm-163-3',["A second bread market", "שוק לחם נוסף"],["No other market", "אין שוק אחר"],["Supplies nearby", "אספקה בקרבת מקום"],[626,135],b=>shop(194,197,1.22,clay)+
  p('M103 97L285 295M103 295L285 97','none',pale,6)+
  p('M235 350Q371 353 412 308T596 283','none',patina,6)+
  (b?shop(595,166,1.12)+bread(539,307,.8)+bread(615,307,.8)+bread(572,276,.8):p('M486 235L584 101L691 235Z',hatch))+
  person(384,223,1.18))

 bxScene('cm-171-3',["An orchard workday", "יום עבודה בפרדס"],["36 trees", "ל״ו אילנות"],["35 larger trees", "ל״ה אילנות גדולים"],[615,318],b=>box(107,48,590,315,paper)+
  r(b?35:36,i=>g(160+i%6*94,83+Math.floor(i/6)*49,b?1.03:.88,
   p('M0 16V-5','none',brass,5)+ring(-10,-6,12,patina,jade)+ring(9,-6,12,patina,jade)+ring(0,-16,13,brass,jade)+fruit(4,-10,.42)))+
  badge(394,368,b?35:36))

 bxScene('cm-171-8',["One book, one hour", "ספר אחד ושעה אחת"],["Different hours", "שעות שונות"],["The same hour", "אותה שעה"],[642,300],b=>clock(172,175,270)+clock(628,175,b?270:60)+
  p('M271 117Q337 93 400 139Q463 93 529 117V308Q467 280 400 325Q337 280 271 308Z',shade)+
  p('M400 139V325')+r(13,i=>p(`M288 ${134+i*12}q51 -8 95 15m34 0q44 -23 95 -15`))+
  person(172,309,.92)+person(628,309,.92,clay))

 bxScene('cm-179-1',["An unrecorded investment", "השקעה שלא נרשמה"],["Two partners", "שני שותפים"],["Three partners", "שלושה שותפים"],[401,293],b=>crate(400,127)+r(b?3:2,i=>person(b?232+i*168:294+i*212,305,1.1,i===0?clay:jade))+
  p(b?'M400 200V224H232V243M400 224V243M400 224H568V243':'M400 200V224H294V243M400 224H506V243'))

 bxScene('cm-182-3',["Cash or hides", "כסף או עורות"],["Cash as instructed", "כסף לפי ההוראה"],["Hides by agreement", "עורות בהסכמת המקבל"],[429,303],b=>person(153,216,1.62)+person(654,216,1.62,clay)+arrow(267,208)+arrow(542,208)+
  (b?r(2,i=>g(367+i*45,202-i*31,.98,p('M-61 -95Q0 -59 61 -95L84 -48Q34 0 84 68L49 105Q0 67 -49 105L-84 68Q-34 0 -84 -48Z',i?clay:shade)+p('M0 -45V51M-31 0H31'))):
   r(6,i=>coin(360+i%2*73,136+Math.floor(i/2)*76))))

 bxScene('cm-198-5',["A fireproof store", "מחסן חסין אש"],["Ordinary risk of theft", "סיכון גנבה רגיל"],["Frequent theft", "גנבות שכיחות"],[582,270],b=>box(126,145,357,197,hatch)+
  p('M99 145L304 49L509 145Z',shade)+box(192,168,222,174,paper)+crate(305,248)+
  p('M315 71C300 102 284 98 284 122Q315 153 334 120C345 98 311 89 315 71Z',clay)+p('M273 73L340 135','none',pale,5)+
  r(b?8:2,i=>rotated(550+(i%2)*68,320-i*33,13,oval(0,0,17,23,shade,patina)+oval(-4,-17,16,11,shade,patina))))

 bxScene('cm-207-4',["A letter before the sale", "מכתב לפני המכירה"],["Earlier conversation", "שיחה מוקדמת"],["Earlier letter", "מכתב מוקדם"],[518,308],b=>person(165,253,1.53)+person(639,253,1.53,clay)+
  (b?box(271,106,258,183,shade)+p('M271 106L400 217L529 106M271 289L367 192M529 289L433 192')+ring(400,211,24,pale,clay)+rosette(400,211,14):
   p('M271 88H526V220H328L247 259L271 206Z',shade)+r(3,i=>p(`M311 ${120+i*30}h173`,'none',pale,3)))+
  arrow(400,335))

 bxScene('cm-209-2',["The sealed chest", "התיבה החתומה"],["Contents unknown", "תכולה לא ידועה"],["Leavened food only", "מאכלי חמץ בלבד"],[500,178],b=>box(192,134,415,198,hatch)+box(175,96,450,73,shade)+
  r(2,i=>box(239+284*i,88,40,249,gold)+r(4,j=>rosette(259+284*i,115+j*68,7)))+
  p('M365 124V91A35 35 0 0 1 435 91V124','none',brass,9)+box(354,120,92,81,clay)+rosette(400,161,23)+
  box(304,224,193,89,paper)+(b?bread(400,269,1.4):lettering(400,288,'?',57)))

 bxScene('cm-227-10',["A smaller rise", "עלייה קטנה יותר"],["Price rises to seven", "התייקר לשבע"],["Price rises to six", "התייקר לשש"],[626,245],b=>pile(181,268,4)+arrow(286,199)+pile(395,268,5)+arrow(506,199)+pile(613,268,b?6:7)+
  p(`M107 145l221 -48h139L689 ${b?74:43}`,'none',patina,2))

 bxScene('cm-227-12',["Who keeps the increase?", "למי ההתייקרות?"],["Now worth eight", "שווה כעת שמונה"],["Now worth seven", "שווה כעת שבע"],[613,243],b=>r(3,i=>ring(185+i*216,190,97,patina,shade)+
  r([5,6,b?7:8][i],j=>coin(185+i*216+66*Math.cos(j*Math.PI/4),190+66*Math.sin(j*Math.PI/4),.61))+
  badge(185+i*216,190,[5,6,b?7:8][i]))+
  p('M400 298v30h217v-30M400 328l18 -12M400 328l18 12','none',pale,3))

 bxScene('cm-232-1',["Counting nuts", "מניין האגוזים"],["99 nuts", "צ״ט אגוזים"],["98 nuts", "צ״ח אגוזים"],[562,355],b=>box(191,32,398,311,shade)+r(100,i=>engrave(221+i%10*40,52+Math.floor(i/10)*30,
  i>=99-b?ring(0,0,12,patina,paper):oval(0,0,15,12,'#90562e')+p('M-8 -8Q7 -4 9 7','none',pale,1.6)))+
  coin(116,193,1.42)+badge(675,193,b?98:99))

 bxScene('cm-232-5',["Repairing a doorway", "תיקון הפתח"],["Replace the doors", "החלפת הדלתות"],["Open the wall to repair", "פריצת כותל לתיקון"],[537,286],b=>box(154,76,494,275,shade)+
  r(7,i=>engrave(154,76+39*i,p('M0 39H494','none',patina)+
   r(5,j=>p(`M${27+99*j+40*(i%2)} 0v39`,'none',patina))))+
  (b?p('M270 349V275H231V231H288V192H254V149H321V110H486V153H532V193H490V231H556V278H508V349Z',paper):
   box(304,112,190,236,paper))+
  g(139,225,.81,turn(-8,box(-57,-118,114,236,hatch)+box(-38,-99,76,73,shade)+box(-38,27,76,72,shade)+rosette(32,0,9),0,0))+
  (b?r(3,i=>rotated(473+i*68,364-i%2*12,i*18-15,box(-32,-11,64,22,shade))):''))

 bxScene('cm-237-1',["A distant bargain", "מציאה מרוחקת"],["No other bargain", "אין עסקה אחרת"],["A long journey away", "במרחק נסיעה ארוכה"],[602,277],b=>shop(188,227,1.12)+coin(190,303)+
  p('M263 329C603 391 241 70 623 83','none',patina,4)+
  r(4,i=>person(361+18*i,318-i*57,.42))+
  (b?shop(620,156,.88,clay)+coin(622,220,.78):p('M500 231L584 125L629 188L664 144L748 231Z',hatch)))

 bxScene('cm-264-4',["Two rescuers", "שני מצילים"],["Attempt without effect", "ניסיון ללא תועלת"],["Kept afloat until help", "החזיקו מעל המים עד לעזרה"],[394,301],b=>r(6,i=>p(`M78 ${266+21*i}q42 -18 84 0t84 0t84 0t84 0t84 0t84 0t84 0t84 0`,'none',patina,2))+
  p('M68 352L109 191H269L293 312M505 312L543 191H702L735 352',hatch)+person(184,149,1.2)+person(617,149,1.2,clay)+
  p(b?'M194 131L339 217Q391 317 455 229L620 131':'M194 131Q293 224 304 345M455 293L620 131','none',pale,4)+
  engrave(392,b?210:279,oval(-9,26,79,36,shade)+
   p('M24 26L41 -36L36 -78Q53 -79 57 -49L68 -79Q84 -72 70 -35L103 -12Q107 15 65 4L52 37Z',shade)+
   ring(65,-19,5,pale,paper)+p('M-84 14Q-115 20 -103 54M60 -35L92 3','none',brass,3))+
  r(2,i=>p(`M301 ${b?284+i*20:308+i*20}q25 -13 50 0t50 0t50 0t50 0`,'none','#a5dcce',3)))
})()
