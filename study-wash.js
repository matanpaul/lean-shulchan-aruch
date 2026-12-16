'use strict'

// OC 4:13 fixes a sleepless night. These are the two additional facts
// in rules/external/oc/views.tsv. The water depicts the Rema's gloss.
function washingScene([bathroom,touched]){
 const line=(d,w=1.5,color=brass)=>traced(d,color,w)
 const fill=(d,texture='shade',w=1.7)=>traced(d,pale,w,'url(#'+texture+')')
 const metal=d=>fill(d,'metal',1.2)
 const oval=(x,y,a,b,stroke=brass,bg='none',w=1.5)=>
  `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" stroke="${stroke}" fill="${bg}" stroke-width="${w}"/>`
 const glint=(x,y,s)=>group(x,y,s,beam(0,0,31)+traced('M0 -17L3 -3L13 0L3 3L0 17L-3 3L-13 0L-3 -3Z',pale,1,pale))
 const dawn=engrave(504,178,beam(0,0,124)+
  repeat(29,i=>rotated(0,0,(i-14)*6,line(`M0 -50v-${i%3?32:i%2?65:85}`,i%3?1:1.5,i%3?patina:brass)))+
  fill('M-42 0A42 42 0 0 1 42 0Z','hatch')+line('M-103 0H99M-82 7H52M59 7H80M-26 14H64',1.3,pale)+
  repeat(4,i=>line(`M${i%2?-7:-21} ${22+i*7}h${46-i*8}`,1,patina)))+
  glint(205,55,.65)+glint(143,69,.4)+glint(634,62,.43)

 // A narrow, hinged door with a crescent cut into the upper panel.
 const arch=engrave(127,328,
  fill('M-71 0V-134Q-71 -190 0 -227Q71 -190 71 -134V0Z','hatch')+
  traced('M-59 0V-134Q-59 -181 0 -213Q59 -181 59 -134V0Z',brass,2,paper)+
  (bathroom?beam(24,-73,66)+line('M-29 -4L26 -73L47 -5M-5 -7L26 -73',1,patina):'')+
  `<g transform="translate(-58 0) scale(${bathroom?.39:1} ${bathroom?.88:1})">`+
   fill('M0 0V-135Q0 -180 58 -212Q116 -180 116 -135V0Z')+
   line('M11 -12V-132Q11 -178 58 -199Q105 -178 105 -132V-12ZM11 -98H105M11 -87H105')+
   traced('M61 -171A26 26 0 1 0 81 -134Q48 -138 61 -171Z',pale,1,paper)+
   repeat(4,i=>line(`M${26+i*20} -86v73`,1,patina))+
   ring(88,-91,7,pale,'url(#metal)')+'</g>'+
  metal('M-80 0H80V8H-80Z')+line('M-92 15H92',2)+hitBox(-80,-228,160,245))

 const hand=engrave(668,235,
  fill('M-26 84Q-29 63 -49 42L-88 -8Q-95 -30 -77 -24L-44 3L-61 -84Q-63 -106 -44 -100L-19 -33L-30 -113Q-28 -135 -11 -124L4 -34L3 -106Q9 -124 22 -111L28 -29L43 -82Q55 -96 60 -78L50 -9Q42 26 36 81Z')+
  line('M-43 3Q2 15 -12 62M-35 -3Q-8 -26 32 -11M-4 51Q16 21 37 20M-56 -64L-44 -68M-22 -80L-8 -82M10 -74L21 -75M45 -52L53 -49')+
  fill('M-35 73Q0 82 44 72V107H-35Z','cross')+metal('M-35 99H44V107H-35Z')+
  (touched?traced('M-22 -19Q1 -20 6 -38L12 -21Q38 -22 30 -8L21 -6Q32 19 13 16L2 30Q-27 12 -22 -19Z',brass,1.5,paper)+
   [[-18,-24],[5,-21],[12,-11],[25,-26],[17,4],[-8,1],[-12,-10],[-23,6],[2,12],[30,8],[1,19],[-4,-14]]
    .map(([x,y],i)=>ring(x,y,i%3+1,brass,brass)).join('')+
   line('M-51 -91l7 14M-21 -116l4 16M15 -103v14',6,paper):
   glint(1,5,1.2)+glint(37,-24,.6))+hitBox(-91,-132,155,244))

 const basin=engrave(404,298,
  oval(0,71,117,9,patina,paper)+metal('M-67 53H67L84 69Q0 79 -84 69Z')+
  fill('M-165 -1Q-147 76 0 63Q147 76 165 -1Z')+
  fill('M-152 25Q0 70 152 25L131 42Q0 84 -131 42Z','cross',1)+
  oval(0,0,166,30,pale,'url(#metal)')+oval(0,0,157,24,paper,'#19353a')+
  repeat(4,i=>oval(60,0,13+i*22,3+i*5,i%2?patina:pale))+
  line('M-124 -2H-70M-100 6H-47M-62 -8H-25',1.5,patina)+rosette(0,46,15))
 const cup=rotated(352,141,54,
  repeat(2,i=>`<g transform="scale(${i?1:-1} 1)">`+
   line('M58 -47C120 -98 147 21 48 43',16,pale)+
   line('M58 -47C120 -98 147 21 48 43',10,'#84653c')+'</g>')+
  fill('M-70 -75H70L52 68Q0 81 -52 68Z')+
  fill('M-66 -45Q0 -32 66 -45L55 40Q0 53 -55 40Z','cross')+
  metal('M-59 59Q0 71 59 59V74Q0 86 -59 74ZM-75 -78H75V-64Q0 -50 -75 -64Z')+
  oval(0,-78,75,12,pale,paper)+oval(0,-76,67,8,patina,'#225257')+
  rosette(0,0,34)+line('M-66 -54Q0 -40 66 -54M-54 50Q0 62 54 50'))
 const water=traced('M448 145C484 169 456 228 474 295Q466 301 456 295C439 222 472 170 440 144Z',pale,1.5,'#386361')+
  line('M449 150C474 177 447 218 461 285M456 148C490 183 464 226 480 272',1.7,pale)+
  line('M452 291Q429 260 424 281M474 289Q502 242 507 268',2,patina)+
  glint(462,219,.66)+glint(495,273,.42)
 return dawn+hot(0,arch)+hot(1,hand)+basin+cup+water
}

// Sources and conditions follow results/consistency/oc/external/studies.jsonl.
// An answer about spiritual impurity alone never answers the prayer question.
function washStudy(){
 const ref=(en,he,path)=>({label:t(en,he),url:'https://www.sefaria.org/'+path})
 const mb=[28,29,30].map((n,i)=>ref('Mishnah Berurah 4:'+n,'משנה ברורה ד׳ '+['כ״ח','כ״ט','ל׳'][i],'Mishnah_Berurah.4.'+n))
 const biur=ref('Biur Halacha 4:13:3','ביאור הלכה ד׳ י״ג ג׳','Biur_Halacha.4.13.3')
 const kaf=ref('Kaf HaChayim 4:47:1','כף החיים ד׳ מ״ז א׳','Kaf_HaChayim_on_Shulchan_Arukh,_Orach_Chayim.4.47.1')
 const direct=t('Direct view','עמדה מפורשת')
 const reported=t('Reported view','עמדה מובאת')
 const plain=t('Wash without a blessing','נטילה בלי ברכה')
 const advice=t('Practical guidance','הנחיה למעשה')
 const open=t('Open question','שאלה פתוחה')
 const labels=[t('Used the bathroom before prayer','עשה צרכיו לפני התפילה'),t('Touched an unclean place','נגע במקום מטונף')]
 return {
  id:'wash',part:'oc',s:4,k:13,title:t('Awake all night','ער כל הלילה'),
  traceIds:['mb'],
  exampleText:t('Someone stayed awake all night and used the bathroom before prayer. What changes about the blessing?','אדם היה ער כל הלילה ועשה צרכיו לפני התפילה. מה משתנה בדין הברכה?'),
  question:t('After a sleepless night, is washing the hands required at dawn?',
   'האם מי שניעור כל הלילה צריך ליטול את ידיו בבוקר?'),
  labels,initial:[false,false],example:[true,false],
  exampleLabel:t('See when the blessing changes','מתי משתנה דין הברכה?'),
  draw:washingScene,marks:{0:[192,189],1:[729,217]},
  evaluate([bathroom,touched]){
   const alone=!bathroom&&!touched
   const summary=bathroom?t('A separate reason to bless','טעם נוסף לברכה'):
    touched?t('Two readings no longer apply','שתי קריאות אינן חלות עוד'):
    t('The obligation remains open in the text','בסעיף עצמו החיוב נשאר בספק')
   const outside={action:t('Outside this reading','מחוץ לתחום הקריאה'),force:t('No result here','אין כאן הכרעה'),
    grounds:bathroom?labels[0]:labels[1],
    note:t('This reading covers a sleepless night alone. An added circumstance takes the case beyond its scope.',
     'קריאה זו עוסקת בלילה ללא שינה לבדו. הנסיבה הנוספת מוציאה את המקרה מתחומה.')}
   const mishnah=bathroom?{
    action:t('Wash and bless','נטילה בברכה'),force:t('A separate case','מקרה נפרד'),grounds:labels[0],
    note:t('The Mishnah Berurah records a ruling to wash with a blessing after using the bathroom before prayer. The sleepless night alone remains a question.',
     'המשנה ברורה מביא הכרעה ליטול ולברך למי שעשה צרכיו לפני התפילה. הספק על הלילה לבדו נותר בעינו.')}:
    touched?outside:{
     action:t('Wash three times without a blessing','שלוש נטילות בלי ברכה'),force:advice,
     grounds:t('Doubt about two purposes','ספק בשני טעמי הנטילה'),
     note:t('The Mishnah Berurah reads the Rema as prescribing three pourings out of doubt. He distinguishes preparation for prayer from removing spiritual impurity and records disagreement over the blessing.',
      'המשנה ברורה מפרש את דברי הרמ״א כשלוש נטילות מספק. הוא מבחין בין הכנה לתפילה להסרת רוח רעה ומביא מחלוקת על הברכה.')}
   return {summary,voices:[
    {id:'base',name:t('Shulchan Aruch','שולחן ערוך'),basis:t('Text and gloss','גוף והגהה'),
     action:plain,force:t('Rema’s guidance','הנחיית הרמ״א'),grounds:t('Prayer and spiritual impurity','תפילה ורוח רעה'),
     note:t('The text asks whether staying awake all night creates a duty to wash. The Rema advises washing without a blessing while the question itself remains open.',
      'גוף הסעיף מסתפק אם מי שניעור כל הלילה חייב בנטילה. הרמ״א מורה ליטול בלי ברכה והספק עצמו נשאר פתוח.'),
     refs:[{label:t('Orach Chayim 4:13','אורח חיים ד׳ י״ג'),url:sefaria('oc',4,13)}],rows:[1,2],focus:[]},
    {id:'mb',name:t('Mishnah Berurah','משנה ברורה'),basis:direct,...mishnah,
     refs:bathroom?[mb[2],biur]:mb,rows:[1,2],focus:bathroom?[0]:[0,1]},
    {id:'taz',name:t('Taz','ט״ז'),basis:direct,
     ...(alone?{action:plain,force:advice,grounds:t('Clean hands or morning gratitude','נקיות הידיים או הודאת השחר'),
      note:t('The Taz distinguishes clean hands for prayer from the morning act of gratitude. Washing without a blessing leaves the reason undecided.',
       'הט״ז מבחין בין נקיות הידיים לתפילה ובין תקנת ההודאה בשחרית. הנטילה בלי ברכה משאירה את הטעם בספק.')}:outside),
     refs:[ref('Taz 4:9','ט״ז ד׳ ט׳','Turei_Zahav_on_Shulchan_Arukh,_Orach_Chayim.4.9')],rows:[1,2],focus:[0,1]},
    {id:'kaf',name:t('Kaf HaChayim','כף החיים'),basis:direct,action:t('No decision','ללא הכרעה'),force:open,
     grounds:t('Disputed effects of a sleepless night','מחלוקת על לילה ללא שינה'),
     note:t('Kaf HaChayim records differing views. He quotes Yad Aharon on pouring water and R. Hayim HaKohen on spiritual impurity.',
      'כף החיים מביא דעות שונות. הוא מצטט את יד אהרן בעניין העירוי ואת רבי חיים הכהן בעניין רוח רעה.'),
     refs:[kaf],rows:[1],focus:[]},
    {id:'yad_aharon',name:t('Yad Aharon citing the Ari','יד אהרן בשם האר״י'),basis:reported,
     action:t('Pour water three times','עירוי שלוש פעמים'),force:t('Required','חיוב'),grounds:t('Reason unspecified','הטעם לא פורש'),
     note:t('Kaf HaChayim reports that Yad Aharon cites the Ari requiring three pourings even after a sleepless night. This leaves the blessing undecided.',
      'כף החיים מוסר שיד אהרן מביא בשם האר״י חיוב לערות שלוש פעמים גם לאחר לילה ללא שינה. אין כאן הכרעה בברכה.'),
     refs:[kaf],rows:[1],focus:[]},
    {id:'hayim_kohen',name:t('R. Hayim HaKohen','רבי חיים הכהן'),basis:reported,
     action:t('No spiritual impurity','אין רוח רעה'),force:t('A separate question','שאלה נפרדת'),grounds:t('No sleep overnight','לילה ללא שינה'),
     note:t('Kaf HaChayim quotes R. Hayim HaKohen on spiritual impurity alone. Whether the hands need washing for prayer remains open.',
      'כף החיים מביא את דברי רבי חיים הכהן בעניין רוח רעה בלבד. שאלת הנטילה לתפילה נשארת פתוחה.'),
     refs:[kaf],rows:[1],focus:[]}
   ]}
  }
 }
}
