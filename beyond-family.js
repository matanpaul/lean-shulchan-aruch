'use strict'
;(()=>{
 // Each plate changes one circumstance. The brass marker belongs to that fact.
 const gold='url(#metal)',shade='url(#shade)',hatch='url(#hatch)',lace='url(#cross)'
 const blue='#25474f',rust='#8e4631',leaf='#397260',aqua='#9ed6cc'
 const p=(d,f='none',c=brass,w=1.8)=>traced(d,c,w,f)
 const oval=(x,y,a,b,f=shade,c=brass,w=1.8)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${c}" stroke-width="${w}"/>`
 const box=(x,y,w,h,f=shade,c=brass,r=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" stroke="${c}" stroke-width="1.8" rx="${r}"/>`
 const g=group,a=engrave,m=repeat
 const tiles=(x,y,w,n)=>a(x,y,m(n,i=>p(`M${w*i} 0l${w/2} -6 ${w/2} 6 -${w/2} 6Z`,i%2?blue:rust)))
 const stone=(x,y,w)=>a(x,y,box(-w/2,-6,w,12,gold)+box(10-w/2,6,w-20,12,hatch))
 const person=(x,y,s=1,c=blue)=>g(x,y,s,p('M-38 92L-31 22Q-28 -8 0 -12Q28 -8 31 22L38 92Z',c)+
  p('M-28 13L0 42 28 13M0 42V88M-36 77H36')+p('M-20 23L-13 67M20 23L13 67',gold)+
  ring(0,-37,25,pale,shade,2)+p('M-28 -41Q0 -92 28 -41Z',hatch)+p('M-28 -41H28',gold,pale,4)+rosette(0,44,8))
 const house=(x,y,s=1,c=blue)=>g(x,y,s,box(-90,-39,180,145,shade)+box(-74,-27,148,118,c)+
  p('M-107 -40L0 -119L107 -40Z',hatch)+p('M-82 -48L0 -106L82 -48Z',paper)+rosette(0,-69,18)+
  p('M-31 104V24Q-31 -11 0 -15Q31 -11 31 24V104Z',shade)+p('M0 -14V104M-30 34H30M-30 47H30')+
  m(2,i=>a(i?52:-52,20,box(-12,-18,24,44,paper)+p('M0 -18V26M-12 4H12')))+stone(0,106,204))
 const paperSheet=(x,y,s=1)=>g(x,y,s,p('M-74 -103H75Q62 0 77 103H-73Q-84 0 -74 -103Z',shade)+
  p('M-70 -91H67M-66 92H69',gold)+m(10,i=>p(`M${-56+i%3*8} ${-71+13*i}H54`,'none',i%4?brass:pale,2))+
  p('M-54 74q26 -25 34 -7t25 -4l-38 16')+rosette(46,69,19))
 const feast=(x,y,s=1,covered=false)=>g(x,y,s,oval(0,0,96,25,shade)+oval(0,0,85,17,gold)+
  (covered?p('M-82 0Q-69 -67 0 -69Q69 -67 82 0Q0 17 -82 0Z',shade)+rosette(0,-72,11)+
    p('M-72 -10Q0 3 72 -10M-57 -30Q-41 -56 -16 -59','none',pale,3):
   m(3,i=>a((i-1)*35,-14+(i===1?7:0),oval(0,0,27,18,rust)+m(3,j=>p(`M${-18+10*j} -8l8 12`,gold,pale,2.4))))))
 const coin=(x,y,n)=>a(x,y,m(n,i=>a(0,-12*i,oval(0,8,48,12,gold)+box(-48,0,96,8,gold)+oval(0,0,48,12,shade)+oval(0,0,37,8,hatch))))
 const banner=(x,y,c)=>a(x,y,p('M0 78V-77','none',pale,4)+ring(0,-81,6,pale,gold)+p('M0 -66H79L56 -44L79 -22H0Z',c)+rosette(25,-44,14))
 const podium=(x,y)=>a(x,y,box(-79,-24,158,35,gold)+box(-61,11,122,43,shade)+tiles(-60,33,20,6)+stone(0,56,166))
 const medal=(x,y,n)=>a(x,y,ring(0,0,36,pale,shade,2)+ring(0,0,31,brass)+lettering(0,11,n,33))

 bxScene("eh-1-9",["Four turns a month", "ארבע עונות בחודש"],["Weekly duty", "עונה מדי שבוע"],["Twice weekly", "פעמיים בשבוע"],[594,213],b=>ring(362,210,163,patina)+ring(362,210,142,brass,shade,2)+
  m(28,i=>turn(i*360/28,ring(362,86,8,i%7===0||b&&i%7===3?pale:patina,i%7===0||b&&i%7===3?gold:paper),362,210))+
  m(4,i=>turn(i*90,p('M362 113V126M362 294V307'),362,210))+
  p('M288 226Q365 103 435 226Q363 300 288 226Z',lace)+rosette(362,205,35)+medal(589,147,b?2:1)+medal(589,282,5))

 bxScene("eh-2-11",["A border between families", "גבול בין משפחות"],["Different states", "מדינות שונות"],["One ruler, restricted crossing", "שליט אחד ומעבר מוגבל"],[413,218],b=>house(191,221,.94)+house(610,221,.94,rust)+
  p('M275 318Q398 273 525 318M275 331Q398 288 525 331','none',patina,2)+
  (b?banner(365,112,leaf):banner(165,95,leaf)+banner(583,95,rust))+
  m(2,i=>a(341+i*118,215,box(-13,0,26,98,gold)+rosette(0,0,17)))+
  (b?box(340,235,120,15,hatch)+box(340,273,120,15,hatch)+rosette(400,261,18):
   p('M342 237L253 178M460 237L550 178','none',brass,9)))

 bxScene("eh-12-2",["A second opinion", "דעת מומחה שני"],["One expert", "מומחה אחד"],["Two agreeing experts", "שני מומחים מסכימים"],[569,107],b=>stone(400,319,536)+paperSheet(400,213,.81)+
  person(221,169,1.08)+podium(221,257)+(b?person(580,169,1.08,rust):'')+podium(580,257))

 bxScene("eh-17-26",["A fourth day in the cold", "יום רביעי בקור"],["Third day, frozen", "יום שלישי בקיפאון"],["Fourth day, frozen", "יום רביעי בקיפאון"],[608,181],b=>ring(254,207,129,patina,shade)+
  m(6,i=>turn(i*60,p('M254 208V91M227 110L254 137L281 110M213 138L254 179L295 138','none',aqua,4)+ring(254,95,6,aqua,blue),254,208))+
  rosette(254,207,29)+box(454,90,198,227)+box(454,117,198,34,lace)+
  m(2,i=>box(490+i*102,78,22,36,gold))+m(4,i=>ring(490+42*i,282,12,brass,i===3&&!b?paper:gold))+
  lettering(553,239,b?4:3,83))

 bxScene("eh-22-8",["An unexpected visit", "ביקור לא צפוי"],["Her own home", "ביתה"],["Another home, location unknown to him", "בית אחר שאינו יודע עליו"],[406,266],b=>house(225,193,1.13)+house(573,193,1.13,rust)+
  p('M223 344H573m-19 -9l19 9 -19 9','none',patina,2)+person(129,287,.7)+
  beam(b?575:227,247,80)+person(b?575:227,244,.76,leaf)+medal(400,173,b?'?':'•'))

 bxScene("eh-31-3",["The nearer market", "השוק הקרוב"],["Spoils in transit", "מתקלקל בדרך"],["Arrives fresh", "מגיע טרי"],[440,277],b=>house(143,196,.69)+house(b?485:667,196,.72,rust)+
  p(`M145 296H${b?485:667}`,'none',patina,2)+m(b?5:8,i=>ring(155+65*i,296,5,pale,gold))+
  a(333,184,p('M-61 17L0 89L61 17Z',hatch)+m(4,i=>turn(-60+i*40,p('M0 25Q-52 -26 0 -86Q52 -26 0 25Z',b?leaf:rust)+p('M0 25V-68'),0,25)))+
  medal(b?487:664,320,'פ'))

 bxScene("eh-38-10",["A protest within earshot", "מחאה באוזני החתן"],["Groom far away", "החתן רחוק"],["Groom beside him", "החתן לידו"],[387,128],b=>house(147,158,.64)+
  p('M137 255Q209 345 330 326H690','none',patina,2)+m(6,i=>ring(277+69*i,324,4,brass,gold))+
  person(288,202,1.2,leaf)+person(b?453:671,202,1.2,rust)+
  m(3,i=>a(329+i*14,152,p(`M0 ${-11-i*9}q${11+i*8} ${11+i*9} 0 ${22+i*18}`,'none',aqua,2.5)))+
  (b?'':m(4,i=>a(482+i*38,263,p('M-21 14L0 -121L24 14Z',shade)+p('M0 14V59','none',brass,4)))))

 bxScene("eh-50-3",["Twice the usual feast", "סעודה במחיר כפול"],["Customary expense", "הוצאה מקובלת"],["Double the expense", "הוצאה כפולה"],[573,176],b=>podium(245,279)+feast(245,245,1.48,true)+
  m(2,i=>a(435+i*100,290,coin(0,0,i&& !b?0:7)+stone(0,29,104)))+
  medal(480,126,b?'×2':'×1'))

 const canopy=(x,y,s,c)=>g(x,y,s,m(2,i=>a(i?89:-89,0,p('M0 127V-94','none',brass,5)+rosette(0,-98,10)+stone(0,132,31)))+
  box(-103,-91,206,30,c)+tiles(-96,-76,24,8)+m(4,i=>a(-90+i*45,-61,p('M0 0Q22 40 45 0Z',shade))))
 bxScene("eh-62-2",["One banquet, two brides", "סעודה אחת לשתי כלות"],["Joint ceremony", "חופה משותפת"],["Separate ceremonies, shared meal", "חופות נפרדות וסעודה משותפת"],[398,115],b=>(b?canopy(238,155,.93,blue)+canopy(566,155,.93,leaf):canopy(400,165,1.18,blue))+
  m(2,i=>person((b?238:347)+i*(b?328:106),200,.76,i?leaf:blue))+
  oval(400,321,290,45,shade)+oval(400,315,279,36,hatch)+feast(280,313,.93)+feast(520,313,.93)+rosette(400,311,23))

 const candle=(x,y)=>a(x,y,p('M-20 77H20L6 59V20H-6V59Z',gold)+box(-7,-36,14,56,shade)+
  beam(0,-53,49)+p('M0 -40Q-24 -51 0 -83Q22 -49 0 -40Z',gold))
 bxScene("eh-64-3",["Ready before Shabbat", "מוכן לפני שבת"],["Sunday feast still to prepare", "סעודת יום ראשון טרם הוכנה"],["Everything ready by Friday", "הכול מוכן ביום שישי"],[526,188],b=>stone(399,304,494)+candle(197,217)+candle(256,217)+
  a(478,235,oval(0,19,153,33,shade)+(b?feast(0,2,1.35,true):m(3,i=>a(-71+i*72,i%2?0:10,
   p('M-29 -58H29L19 0H-19Z',lace)+oval(0,-58,30,8,paper)+m(3,j=>ring(-13+j*13,-64-j%2*9,12,brass,j%2?rust:leaf)))))+
  p('M-126 62V43H126V62','none',brass,4))+m(7,i=>ring(257+47*i,75,13,brass,i===(b?5:0)?gold:paper)))

 const volume=(x,y,s=1)=>g(x,y,s,p('M-101 -66Q-46 -83 0 -49Q46 -83 101 -66V62Q49 43 0 78Q-49 43 -101 62Z',shade)+
  p('M0 -49V78M-106 -60V69Q-43 54 0 85Q43 54 106 69V-60')+
  m(9,i=>p(`M-85 ${-50+11*i}q34 -6 72 13m26 0q38 -19 72 -13`,'none',i%3?pale:brass,1.5)))
 bxScene("eh-71-2",["Food and tuition", "מזונות ושכר לימוד"],["Food costs", "דמי מזונות"],["Teacher’s wages", "שכר מלמד"],[497,167],b=>stone(400,313,505)+paperSheet(238,189,.93)+coin(279,280,5)+
  (b?volume(526,206,1.15):feast(526,234,1.27))+rosette(399,303,25))

 const jug=(x,y,c)=>a(x,y,p('M32 -36Q96 -55 59 13L38 40','none',brass,6)+p('M-31 -79H31Q23 -25 43 -9Q84 30 37 89H-37Q-84 30 -43 -9Q-23 -25 -31 -79Z',c)+
  oval(0,-79,34,8,gold)+box(-29,-61,58,11,lace)+p('M-48 1Q0 18 48 1M-46 69Q0 85 46 69')+rosette(0,40,24))
 bxScene("eh-88-3",["A third heirloom", "כלי שלישי מבית אביה"],["Two equal vessels, value doubled", "שני כלים שווים שהכפילו ערכם"],["Three equal vessels, value tripled", "שלושה כלים שווים ששילשו ערכם"],[596,124],b=>stone(401,304,b?555:387)+m(b?3:2,i=>jug((b?208:306)+i*192,201,i?blue:leaf))+
  m(b?3:2,i=>ring((b?208:306)+i*192,334,12,brass,i?gold:shade)))

 bxScene("eh-101-2",["A meal or its price", "ארוחה או דמיה"],["Meals delivered in person", "מזון מוכן מידיהם"],["Money delivered in person", "כסף מידיהם"],[418,189],b=>house(624,192,.84)+person(170,208,1.18,leaf)+
  p('M128 329H693M261 308H501l-19 -9m19 9l-19 9','none',patina,2)+
  oval(371,258,135,24,hatch)+(b?coin(372,237,8):feast(371,236,1.17,true)))

 bxScene("eh-119-7",["Two entrances", "שתי כניסות"],["Shared courtyard", "חצר משותפת"],["Separate entrances", "כניסות נפרדות"],[400,282],b=>house(255,147,.83)+house(545,147,.83,rust)+
  p('M103 251H699V338H103Z',shade)+(b?box(392,93,16,245,hatch)+
    p('M255 247V361m-10 -13 10 13 10 -13M545 247V361m-10 -13 10 13 10 -13','none',pale,3):
    p('M255 247V289H545V247M400 289V360m-10 -13 10 13 10 -13','none',pale,3))+
  m(6,i=>box(112+i*113,313,10,26,gold)))

 bxScene("eh-120-3",["One spelling, two sounds", "כתיב אחד ושתי הגיות"],["Same spelling and sound", "כתיב והגייה זהים"],["Same spelling, different sound", "כתיב זהה והגייה שונה"],[564,139],b=>m(2,i=>a(250+i*300,226,paperSheet(0,0,.96)+
  m(11,j=>box(-85+j*16,-165-(9+13*Math.abs(Math.sin(j*(i&&b?1.52:.78))))/2,8,
   18+26*Math.abs(Math.sin(j*(i&&b?1.52:.78))),gold))+box(-52,-68,104,31,blue)+
  lettering(0,-45,'שלמה',22)))+ring(400,213,48,brass,paper)+lettering(400,231,'=',61))

 bxScene("eh-139-10",["The footprint of a bed", "מקום כרעי המיטה"],["Narrow legs", "כרעיים צרות"],["Broad solid base", "בסיס מלא ורחב"],[468,296],b=>stone(391,354,559)+
  a(397,222,(b?box(-188,33,376,92,lace):
    m(2,i=>box(-180+i*341,22,19,105,gold)))+
   box(-202,-1,404,44,shade)+box(-205,-33,410,40,hatch)+
   box(-197,-76,111,42,shade,brass,19)+
   m(2,i=>a(-210+420*i,19,box(-11,-117,22,137,gold)+rosette(0,-122,17)))+
   m(9,i=>rosette(-168+i*42,23,10)))+paperSheet(442,136,.46)+
   p('M128 202V349m-10 0h20M118 202h20')+lettering(95,281,10,24))

 const physician=(x,y)=>a(x,y,person(0,-45,.96,leaf)+paperSheet(54,-14,.46)+
  p('M-35 70H88',gold,pale,3)+p('M0 -23v46M-12 -11Q24 -23 12 -4L-7 7Q-13 16 5 17','none',pale,2))
 bxScene("eh-145-9",["A second assessment", "חוות דעת שנייה"],["One physician", "רופא אחד"],["Two independent physicians", "שני רופאים בלתי תלויים"],[587,126],b=>paperSheet(194,211,1.12)+stone(488,293,403)+
  physician(381,210)+(b?physician(574,210):'')+m(2,i=>rosette(411+i*156,334,12)))

 bxScene("eh-169-12",["A staff for standing", "מקל לעמידה"],["Cannot stand", "אינו יכול לעמוד"],["Can stand with a staff", "יכול לעמוד בעזרת מקל"],[484,221],b=>stone(401,321,382)+
  box(255,211,95,17,hatch)+box(255,140,16,82,gold)+m(2,i=>box(261+63*i,228,12,81,gold))+
  (b?person(413,165,1.16)+p('M383 267V306h-21M441 267V306h21M443 178L492 162M491 307V146Q491 120 513 122Q539 125 527 149','none',pale,7):
  person(309,143,.82)+p('M324 214H395V305H422M303 214L355 222V307H378','none',pale,8))+
  a(567,254,p('M-29 -45H9L12 -16Q15 8 52 15L64 33H-34Z',shade)+p('M-34 26H59M-25 -29L8 -11M-25 -16L18 1')))
})()
