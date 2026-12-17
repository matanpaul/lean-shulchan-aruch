'use strict'
;(()=>{
 // Illustrate a change in the facts without assigning a verdict.
 const g=group,at=engrave,r=repeat
 const shade='url(#shade)',gold='url(#metal)',cross='url(#cross)',hatch='url(#hatch)'
 const blue='#26565b',clay='#905137',ink='#121f23'
 const path=(d,f='none',c=brass,w=2)=>traced(d,c,w,f)
 const box=(x,y,w,h,f=shade,c=brass)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${f}" stroke="${c}" stroke-width="2"/>`
 const oval=(x,y,rx,ry,f=shade,c=brass)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" stroke="${c}" stroke-width="2"/>`
 const badge=(x,y,n)=>at(x,y,ring(0,0,29,brass,ink,2)+ring(0,0,24,patina)+lettering(0,8,n,25))
 const coin=(x,y)=>at(x,y,ring(0,0,15,pale,gold,2)+ring(0,0,10,ink)+rosette(0,0,7))
 const sheet=(x,y,s=1)=>g(x,y,s,box(-74,-99,148,198)+box(-65,-90,130,180,ink,patina)+
  r(8,i=>path(`M-49 ${-62+i*12}h${i%4===3?70:98}`,'none',brass,2))+path('M-40 63q13 -18 30 -4t30 -10M-26 72l56 -15','none',pale))
 const house=(x,y,s=1)=>g(x,y,s,box(-88,-60,176,140)+path('M-107 -60L0 -135L107 -60Z',hatch)+
  box(-27,-4,54,84,ink)+ring(15,38,3,pale,gold)+r(2,i=>at(i?57:-57,-16,box(-17,-20,34,40,blue)+path('M0 -20v40M-17 0h34'))))
 const figure=(x,y,c=blue,s=1)=>g(x,y,s,path('M-36 65V8Q0 -22 36 8V65Z',c)+path('M-30 12Q0 37 30 12M0 25V61')+
  ring(0,-25,21,pale,shade,2)+path('M-24 -30Q0 -75 24 -30Z',gold))
 const grass=(x,y,s=1)=>g(x,y,s,path('M0 0V-96')+r(5,i=>at(0,-35-13*i,path('M0 0Q-24 0 -20 -19Q-4 -16 0 0Q24 0 20 -19Q4 -16 0 0',gold))))
 const crate=(x,y,s=1)=>g(x,y,s,box(-71,-51,142,102,hatch)+path('M-70 -49L70 50M70 -49L-70 50','none',brass,6)+
  box(-72,-52,144,13,gold)+box(-72,39,144,13,gold)+rosette(0,0,9))
 const bell=(x,y)=>at(x,y,ring(0,-88,14,brass,ink,4)+ring(0,34,16,pale,gold)+
  path('M-75 30Q-50 7 -48 -34A48 48 0 0 1 48 -34Q50 7 75 30Z',gold)+oval(0,30,77,8,shade)+path('M-52 0Q0 16 52 0','none',ink))
 const key=(x,y)=>at(x,y,ring(-38,0,24,pale,'none',7)+path('M-11 0H66V20M47 0V14','none',brass,8))
 const wave=(x,y)=>at(x,y,r(3,i=>path(`M-230 ${i*14}q23 -14 46 0t46 0t46 0t46 0t46 0t46 0t46 0t46 0t46 0t46 0`,'none',patina)))
 const sack=(x,y,s=1)=>g(x,y,s,path('M-26 -80L-43 -115Q0 -101 43 -115L26 -80C37 -56 105 6 67 57Q0 97 -67 57C-105 6 -37 -56 -26 -80Z',shade)+
  path('M-36 -80H36M-37 -73H37','none',brass,5)+path('M-55 55Q0 72 55 55M-25 -68L-46 -18M18 -68L50 -9'))
 const arch=(x,y)=>at(x,y,box(-114,-89,228,178,ink)+r(4,i=>box(-100+i*52,-74,43,143,shade))+path('M-110 -90L0 -145L110 -90Z',hatch)+rosette(0,-109,12))
 bxScene('cm-290-15',["Who can authorize a gift?", "רשות לפסוק צדקה"],["Guardian alone", "אפוטרופוס בלבד"],["Court permission", "רשות בית דין"],[598,313],v=>sack(223,201)+coin(223,212)+r(3,i=>coin(345+44*i,211))+
  (v?arch(586,206)+rosette(586,210,42):figure(585,207,clay,1.34)))
 bxScene('cm-291-8',["Calling for help", "קריאה לעזרה"],["A shout", "צעקה"],["A bell", "פעמון"],[217,313],v=>crate(395,300,.84)+figure(596,185,blue,1.5)+
  (v?bell(211,215):figure(210,205,clay,1.42))+r(4,i=>path(`M${295+i*29} 100q47 54 0 107`,'none',i%2?patina:pale,3)))
 bxScene('cm-292-18',["The falling price", "המחיר היורד"],["A fall expected", "ירידה צפויה"],["The fall begins", "הירידה החלה"],[513,267],v=>crate(184,246)+path('M307 81V303H654M307 123H651','none',patina)+
  path(`M336 123H466L617 254`,'none',brass,4)+coin(v?604:435,v?243:123)+path(`M${v?604:435} ${v?262:143}V300`,'none',pale))
 bxScene('cm-300-1',["Whose purse?", "של מי הכיס?"],["Two labels", "שתי תוויות"],["One label", "תווית אחת"],[272,311],v=>r(2,i=>at(273+i*254,210,sack(0,0,1.18)+lettering(0,31,i?200:100,31)+
  (v&&!i?'':turn(i?-22:22,path('M0 -90L75 -58')+box(43,-71,85,37,paper)+rosette(63,-53,8)+path('M80 -52h36'),0,-90)))))
 bxScene('cm-308-4',["The barley load", "משא השעורים"],["200 litrin each", "מאתיים ליטרין כל אחד"],["180 litrin each", "מאה ושמונים ליטרין כל אחד"],[400,328],v=>r(2,i=>at(260+i*280,219,sack(0,0,v?.94:1.05)+
  r(i?5:3,j=>grass((j-(i?2:1))*24,-65,.67))+badge(0,9,v?180:200)))+lettering(400,230,'=',50))
 bxScene('cm-311-6',["A change on board", "חילוף בספינה"],["A stranger boards", "עולה אדם זר"],["A regular passenger boards", "עולה נוסע קבוע"],[516,97],v=>wave(402,311)+path('M160 236H634L567 300H244Z',shade)+
  path('M351 235V52L223 207H347M355 68Q448 127 465 201H355Z',hatch)+crate(218,203,.62)+
  figure(548,170,v?blue:clay)+figure(620,180,blue,.84)+r(6,i=>ring(263+i*59,264,11,brass,ink))+(v?rosette(548,188,11):lettering(548,200,'?',29)))
 bxScene('cm-312-7',["A replacement tenant", "דייר חלופי"],["Rent still due", "השכר טרם שולם"],["Rent prepaid", "השכר שולם מראש"],[395,316],v=>house(595,230)+sheet(204,196)+key(402,176)+r(3,i=>coin((v?543:152)+i*46,295)))
 bxScene('cm-321-1',["One channel remains", "תעלה אחת נותרה"],["No irrigation", "אין השקיה"],["Partial irrigation", "השקיה חלקית"],[426,300],v=>r(3,i=>box(158,98+i*84,482,61,hatch))+r(2,i=>box(299+155*i,69,28,287,v&&i?blue:ink,patina))+
  r(3,i=>r(4,j=>grass(505+j*35,151+i*84,.51)))+(v?r(5,i=>path(`M465 ${104+47*i}q8 10 0 22`,'none',pale)):''))

 bxScene('cm-333-4',["Part of the harvest", "חלק מן הקציר"],["Half reaped", "חצי נקצר"],["One quarter reaped", "רבע נקצר"],[393,336],v=>r(4,i=>at(207+i*128,264,box(-57,-138,114,165,shade,patina)+
  r(4,j=>i<(v?1:2)?path(`M${-37+j*24} 0v-19`):grass(-37+j*24,0,.94))))+
  r(8,i=>coin(246+44*i,70)))
 bxScene('cm-334-4',["A teacher’s preference", "העדפת המלמד"],["Prefers study", "מעדיף ללמוד"],["Prefers rest", "מעדיף לנוח"],[555,315],v=>sheet(246,201)+path('M133 308H660M162 308v27M633 308v27','none',brass,6)+
  (v?path('M420 230Q550 126 641 220L616 282H441Z',cross)+oval(527,232,76,33,shade):
   figure(526,178,blue,1.5)+path('M526 209Q480 179 430 194V270Q480 255 526 282Q571 255 620 270V194Q571 179 526 209V282',hatch)))
 bxScene('cm-346-12',["Whose hour?", "למי השעה?"],["Reserved for one", "שמורה ליחיד"],["Shared call on the hour", "זכות פנייה משותפת"],[576,273],v=>ring(400,176,105,brass,shade,3)+r(12,i=>turn(i*30,path('M400 82v12','none',pale,3),400,176))+
  path('M400 100V176L453 211','none',pale,6)+rosette(400,176,12)+figure(193,207)+
  (v?figure(606,207,clay):'')+path(v?'M198 290Q400 345 602 290':'M198 290Q278 327 400 299'))
 bxScene('cm-348-1',["Taking it back", "נטילת החפץ בחזרה"],["Another’s object", "חפץ הזולת"],["One’s own object", "חפץ שלו"],[400,313],v=>figure(202,198,blue,1.5)+figure(598,198,clay,1.5)+
  at(400,203,ring(0,0,70,pale,shade)+ring(0,0,58,brass)+rosette(0,0,45))+
  path(v?'M330 202H264M285 185l-21 17 21 17':'M470 202H536M515 185l21 17 -21 17','none',v?pale:brass,5)+
  ring(v?202:598,224,13,brass,gold))
 bxScene('cm-360-5',["Can it come apart?", "האם ניתן לפרק?"],["Boards in a box", "לוחות בתיבה"],["Stones in a wall", "אבנים בקיר"],[530,310],v=>v?r(4,i=>r(4,j=>box(157+112*j+47*(i%2),92+57*i,106,52,i%2?hatch:shade))):
  crate(400,203,2.25)+r(4,i=>ring(i%2?534:266,i<2?100:306,6,pale,paper)))
 bxScene('cm-363-6',["Rooms for family", "חדרים למשפחה"],["Known to be unrented", "ידוע שאינו עומד לשכר"],["Use limited to family", "שימוש לבני הבית בלבד"],[455,322],v=>house(207,225,1.1)+house(585,225,1.1)+
  (v?path('M306 251H486M306 280H486')+box(364,240,70,47,clay)+oval(399,239,42,10,gold)+
    path('M370 232q-15 -22 0 -43t0 -43M401 232q-15 -22 0 -43t0 -43M429 232q-15 -22 0 -43t0 -43','none',patina,3):
    key(397,230)+path('M354 167l92 118','none',clay,6)))
 bxScene('cm-363-7',["A free alternative", "חלופה בחינם"],["Would have paid rent", "היה משלם שכר"],["A free room available", "חדר פנוי בחינם"],[524,279],v=>r(4,i=>r(3,j=>box(126+77*j,96+i*56,72,51,shade)))+
  r(8,i=>traced(`M${164+i*15} 255l${i*3} -88`,ink,10))+
  house(563,206,.91)+(v?key(553,309):r(4,i=>coin(493+i*43,310))))
 bxScene('cm-381-1',["A crowded bench", "ספסל צפוף"],["Five seated first", "חמישה תחילה"],["Four seated first", "ארבעה תחילה"],[401,319],v=>box(104,247,595,31,gold)+box(136,278,34,59)+box(629,278,34,59)+
  r(v?4:5,i=>figure(174+i*92,182,i%2?shade:blue))+figure(645,154,clay,1.43)+
  path(`M622 167H${v?485:571}`,'none',pale,6))
})()
