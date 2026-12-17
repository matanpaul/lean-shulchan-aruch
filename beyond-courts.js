'use strict'
;(()=>{
 // Seals show who made a statement or signed a paper, never a verdict.
 const metal='url(#metal)',shade='url(#shade)',cross='url(#cross)',hatch='url(#hatch)'
 const clay='#b9754d',teal='#28605a',ice='#a3daca'
 const path=(d,fill='none',c=brass,w=1.8)=>traced(d,c,w,fill)
 const box=(x,y,w,h,f=shade,c=brass,z=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${z}" stroke="${c}" fill="${f}" stroke-width="1.7"/>`
 const at=engrave,g=group,r=repeat
 const oval=(x,y,w,h,f=shade,c=brass)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${f}" stroke="${c}" stroke-width="2"/>`
 const seal=(x,y,c)=>at(x,y,path('M-14 10L-22 47 -5 39 0 45 6 32 20 46 15 11Z',c)+ring(0,0,23,pale,c,2)+rosette(0,0,16))
 const signature=(x,y)=>at(x,y,path('M-24 8C-12 4 2 -21 -9 -18S-28 20 -9 8Q12 -21 4 1T18 0L31 6','none',pale,2.4))
 const page=(x,y,s=1,sign=false)=>g(x,y,s,box(-79,-100,158,200)+box(-71,-92,142,184,paper,patina)+
  path('M-36 -73H36',metal,pale,3)+r(7,i=>path(`M54 ${-48+13*i}h-${i%3===2?79:110}`,'none',brass,1.5))+
  (sign?signature(-31,66)+seal(37,64,clay):''))
 const person=(x,y,s=1,c=teal)=>g(x,y,s,
  path('M-48 74Q-44 4 -13 3H13Q44 4 48 74Z',shade)+
  path('M-29 13Q0 57 29 13L18 6Q0 26 -18 6Z',c)+
  path('M-25 46V72M25 46V72M0 36V72')+rosette(0,39,7)+
  oval(0,-29,27,33,paper)+path('M-30 -34Q-27 -84 16 -60Q30 -51 30 -34Q0 -43 -30 -34Z',c)+
  path('M-25 -46Q0 -54 25 -46M-8 -26h2M8 -26h2M-4 -12h8', 'none',pale,2))
 const bench=(x,y,w)=>at(x,y,box(-w/2,0,w,75,shade)+box(-w/2-6,-7,w+12,14,metal)+box(-w/2+12,15,w-24,47,cross)+rosette(0,39,22))
 const building=(x,y,s=1)=>g(x,y,s,path('M-114 -49L0 -111 114 -49Z',shade)+rosette(0,-75,19)+box(-105,-48,210,16,metal)+
   r(4,i=>at(i*57-85,-32,box(-10,0,20,118,shade)+path('M-4 3V114M4 3V114')+box(-16,0,32,8,metal)+box(-16,110,32,8,metal)))+box(-110,86,220,13,metal))
 const coin=(x,y,s=1,n='')=>g(x,y,s,ring(0,0,41,pale,metal,2)+ring(0,0,35,brass,shade)+ring(0,0,29,patina)+(n?lettering(0,9,n,24):rosette(0,0,21)))
 const arrow=(x,y,w)=>at(x,y,path(`M0 0h${w}l-17 -11m17 11l-17 11`,'none',pale,3))
 const gate=(x,y)=>at(x,y,path('M-65 75V-20A65 65 0 0 1 65 -20V75H44V-20A44 44 0 0 0 -44 -20V75Z',shade)+
   r(5,i=>path(`M-65 ${i*18-17}h20m90 0h20`))+rosette(0,-72,11))
 const bubble=(x,y,s=1)=>g(x,y,s,path('M-47 0q0 -30 47 -30T47 0Q47 25 12 29L-10 51 -7 29Q-47 26 -47 0Z',shade)+r(3,i=>ring(-20+i*20,0,3,pale,metal)))
 const rule=(x,y)=>at(x,y,path('M0 -36V36M-40 -26H40M-24 36H24M-36 -26l-18 43h36ZM36 -26L18 17h36Z',shade)+rosette(0,-25,8))
 const bag=(x,y,s=1)=>g(x,y,s,path('M-20 -37L-39 -72H39L20 -37Q78 -2 60 54Q0 85 -60 54Q-78 -2 -20 -37Z',shade)+
  path('M-55 21H55V41H-55Z',cross)+box(-25,-43,50,10,metal)+rosette(0,27,19))
 const votes=(n,values=false)=>r(n,i=>{
  const x=400+(i-(n-1)/2)*119,first=i<=Math.floor(n/2),c=first?teal:clay
  return person(x,153,.84,c)+(values?coin(x,275,1,first?'100':'200'):seal(x,273,c))
 })

 bxScene('cm-3-1',["A larger bench","הרחבת ההרכב"],["Three novices","שלושה חסרי ידע"],["Five novices","חמישה חסרי ידע"],[648,124],v=>r(v?5:3,i=>person(400+(i-(v?2:1))*119,182,1.04))+bench(400,245,632)+rule(400,74))

 bxScene('cm-7-8',["A silent observer","משקיף שותק"],["Both judge","שניהם דנים"],["One only observes","אחד רק משקיף"],[606,137],v=>person(235,203,1.12)+bubble(287,87,.91)+
  person(v?593:527,203,1.12,clay)+(v?path('M483 95V328','none',patina,2)+box(535,284,115,14,metal):bubble(577,87,.91))+
  bench(v?275:381,257,v?344:520)+rule(382,181))

 bxScene('cm-11-3',["The route home","הדרך הביתה"],["Road past the court","דרך ליד בית הדין"],["Known detour","מעקף ידוע"],[398,275],v=>building(400,143,.83)+person(127,210,.85)+gate(665,177)+
  (v?path('M128 295Q399 402 664 271','none',ice,6)+box(312,237,176,24,hatch)+r(2,i=>box(332+125*i,261,7,31,metal)):
   path('M128 295Q405 175 664 271','none',ice,6))+
  page(194,136,.4,true))

 bxScene('cm-18-1',["The deciding vote","הקול המכריע"],["Three against two","שלושה מול שניים"],["Two against one","שניים מול אחד"],[400,227],v=>votes(v?3:5)+path('M105 330H695')+r(2,i=>rosette(104+i*592,330,10)))

 bxScene('cm-28-25',["Before departure","לפני הנסיעה"],["Witnesses staying","העדים נשארים"],["Leaving tomorrow","נוסעים מחר"],[537,182],v=>building(200,213,1.12)+person(v?491:391,223,.9)+person(v?601:495,223,.9,clay)+
  (v?arrow(419,111,194)+bag(673,253,.59)+path('M327 308H718M355 328H721'):bench(449,284,257)))

 bxScene('cm-29-3',["Who stood beside him?","מי עמד לידו?"],["Casual companion","מלווה מזדמן"],["Designated witness","עד מיועד"],[555,276],v=>person(174,208,1.38)+page(400,215,1.35)+signature(356,292)+person(625,208,1.38,clay)+
  (v?seal(627,284,clay)+signature(442,292)+path('M478 292H585','none',pale,2):'')+bubble(241,85,.8))

 bxScene('cm-35-14',["An unexpected quarrel","קטטה פתאומית"],["Unattended courtyard","חצר ללא שמירה"],["Regular watch","שמירה קבועה"],[213,107],v=>gate(196,193)+gate(604,193)+path('M98 302H702M148 318H652')+
  path('M410 81L361 157H395L382 209L438 131H404Z',metal)+
  person(339,245,.75,clay)+person(461,245,.75,teal)+
  (v?r(2,i=>at(196+i*408,213,person(0,0,.79)+path('M39 74V-94L29 -75H49L39 -94',metal))):''))

 bxScene('cm-41-1',["One debt, two copies","חוב אחד ושני עותקים"],["Original torn","המקור נקרע"],["Original held by court","המקור שמור בבית הדין"],[233,303],v=>page(562,212,1.21,true)+arrow(375,204,61)+
  (v?building(221,147,.91)+page(221,203,.63,true)+bench(221,258,213)+box(204,277,34,42,metal)+ring(221,295,6,brass,paper):
   path('M139 111H212L193 154 217 189 186 225 197 302H139Z',shade)+path('M247 111H312V302H232L221 225 252 189 228 154Z',shade)+
   r(7,i=>path(`M149 ${141+i*19}h32m84 0h39`))+signature(269,281)))

 bxScene('cm-46-11',["The second signature","החתימה השנייה"],["One outside witness","עד חיצוני אחד"],["Two outside witnesses","שני עדים חיצוניים"],[609,289],v=>page(352,183,1.21)+signature(304,262)+signature(397,262)+
  person(148,198,.99)+path('M187 247L271 261M181 265Q234 355 384 275')+
  person(580,188,.91,clay)+path('M550 220L436 258')+
  (v?person(679,188,.91,clay)+path('M660 245Q634 278 436 268'):''))

 bxScene('cm-67-20',["A letter to the court","מכתב לבית הדין"],["Oral declaration","מסירה בעל פה"],["Signed letter","מכתב חתום"],[308,126],v=>building(555,216,1.19)+person(169,238,1.2)+
  arrow(251,222,130)+(v?page(315,144,.55,true):bubble(294,131,1.22)))

 const parcel=(x,y)=>at(x,y,box(-82,-54,164,108,cross)+box(-82,-9,164,18,metal)+box(-9,-54,18,108,metal)+rosette(0,0,19))
 bxScene('cm-72-15',["A delayed replacement","תחליף שמתעכב"],["In stock","במלאי"],["Delivery next month","אספקה בחודש הבא"],[534,116],v=>parcel(201,223)+coin(315,289,.88)+
  box(415,104,250,190)+r(8,i=>box(417+i*31,100,28,35,i%2?clay:shade))+box(403,296,274,12,metal)+
  (v?at(541,215,box(-63,-55,126,110,paper)+box(-63,-55,126,21,clay)+lettering(0,24,'+1',56)):parcel(541,219)))

 bxScene('cm-81-1',["A joint admission","הודאה משותפת"],["One debtor","חייב אחד"],["Three private partners","שלושה שותפים פרטיים"],[490,157],v=>page(226,211,1.18,true)+
  r(v?3:1,i=>person(535+(i-(v?1:0))*113,239,1.08))+
  bubble(535,100,1.7)+path('M355 324H716'))

 bxScene('cm-91-2',["The only claim","תביעה יחידה"],["Shopkeeper died","החנוני מת"],["Shopkeeper waived payment","החנוני ויתר"],[534,148],v=>r(2,i=>person(144+i*92,241,.85))+
  at(197,134,path('M-56 3L49 -28 59 -3 -44 27Z',metal)+path('M-6 6L14 68',metal,brass,9))+
  coin(366,237,1.17)+box(488,127,194,155)+r(7,i=>box(487+i*28,105,28,51,i%2?teal:shade))+
  (v?person(580,211,.69)+page(665,253,.57,true):box(510,167,151,107,hatch)+path('M510 168L661 274M661 168L510 274',metal,pale,4))+
  bench(585,281,235))

 bxScene('cm-97-2',["Passing the borrower","מפגש עם הלווה"],["A choice of roads","אפשר לבחור בדרך"],["Only one road","דרך אחת בלבד"],[403,97],v=>gate(124,176)+gate(673,176)+path('M124 270Q399 359 673 270','none',ice,5)+
  (v?'':path('M124 270Q360 26 673 270','none',brass,5))+
  person(298,247,.83)+person(483,v?247:97,.83,clay)+bag(v?551:550,v?277:112,.42))

 bxScene('cm-103-2',["Valuing the field","שומת השדה"],["Two to one","שניים מול אחד"],["Three to two","שלושה מול שניים"],[630,224],v=>votes(v?5:3,true)+path('M107 338H693M119 349H681')+rosette(400,343,15))

 bxScene('cm-104-5',["Marked coins","מטבעות מסומנים"],["Indistinguishable coins","מטבעות ללא סימן"],["A register of marks","פנקס סימנים"],[510,182],v=>bag(158,233,1.18)+
  r(3,i=>coin(315+92*(i%2),i===2?259:154,.98,v?String(i+1):''))+
  (v?at(587,211,box(-84,-125,168,250)+box(-70,-115,140,230,paper)+signature(14,89)+
    r(3,i=>at(-37,-72+i*55,coin(0,0,.51,String(i+1))+path('M31 0h53m-53 6h38')))):''))

 bxScene('cm-121-1',["A changing route","דרך שהשתנתה"],["Danger before dispatch","סכנה לפני השליחה"],["Danger arose en route","סכנה התעוררה בדרך"],[397,86],v=>gate(126,172)+gate(673,172)+path('M126 264H673M126 316H673')+
  r(12,i=>path(`M${151+i*44} 290h11`,'none',patina,3))+
  person(v?411:224,202,.8)+bag(v?469:282,233,.43)+arrow(342,290,119)+
  at(v?561:359,165,path('M-65 90L-32 15 -6 34 22 -8 56 90Z',hatch)+path('M28 -112L-22 -48H8L-14 1 53 -65H20Z',metal)))

 bxScene('cm-129-2',["Reliance on a promise","הסתמכות על הבטחה"],["Before commitment","לפני ההתחייבות"],["After binding commitment","אחרי התחייבות מחייבת"],[390,181],v=>path('M106 287H694')+arrow(344,287,108)+
  page(404,209,.57,true)+seal(402,286,clay)+
  person(v?575:220,219,.85)+bubble(v?575:220,98,1.15)+
  coin(674,264,.85)+r(6,i=>ring(122+i*106,287,5,brass,metal)))
})()
