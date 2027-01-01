'use strict'
// Groups are reading stages. A path means two texts appear in one study.
// It does not assert that one author read, endorsed or cited another.
const traceTime=(()=>{
 const topics={
  'cm-190-7':['Abraham’s field','שדה אברהם'],
  'eh-31-3':['Kiddushin','קידושין'],
  'cm-7-11':['Jethro’s judges','דייני יתרו'],
  'oc-47-2':['Torah blessings','ברכות התורה'],
  'oc-55-1':['Ten scouts','עשרת המרגלים'],
  'oc-55-6':['Silent in prayer','מי שאינם עונים'],
  'oc-55-16':['Two courtyards','שתי חצרות'],
  'cm-276-2':['Five daughters','בנות צלפחד'],
  'oc-671-2':['Hanukkah lights','נרות חנוכה'],
  'oc-640-4':['Sukkah distress','צער בסוכה'],
  'yd-381-3':['Mourning','רחיצה באבלות'],
  'oc-630-9':['Sukkah wall','דופן הסוכה'],
  'yd-286-6':['Doorposts','מזוזה'],
  'yd-110-3':['Ten shops','עשר חנויות'],
  'cm-232-1':['Missing nuts','אגוזים חסרים'],
  'cm-227-12':['Overcharging','אונאה'],
  'cm-363-7':['Free lodging','מגורים בחינם'],
  'oc-197-2':['Zimmun','זימון']
 }
 // Short editorial prompts for the cited notes, in the same order as the excerpts.
 const changes={
  'oc-55-6':[
   ['Can someone who cannot answer complete ten?','האם מי שאינו עונה משלים לעשרה?'],
   ['How far does the analogy to a child go?','עד היכן מגיעה ההשוואה לקטן?'],
   ['Does sleep resemble silent prayer?','האם שינה דומה לתפילה בלחש?'],
   ['The text describes one person. Is one the limit?','בסעיף נזכר אחד. האם זה הגבול?'],
   ['Can someone asleep still listen?','האם הישן יכול להקשיב?'],
   ['What if three or four cannot answer?','מה אם שלושה או ארבעה אינם עונים?'],
   ['One sleeper or up to four still praying.','ישן אחד או עד ארבעה שעוד מתפללים.']],
  'oc-47-2':[
   ['Which study needs the blessing?','איזה לימוד טעון ברכה?'],
   ['Midrash stands close to Scripture.','המדרש קרוב למקרא.'],
   ['Each genre expounds the verses.','כל סוג לימוד מפרש את הפסוקים.'],
   ['Four genres, and a thought of Sinai.','ארבעה סוגי לימוד, וכוונה על מעמד הר סיני.'],
   ['Three genres are named. No reason is given.','נמנים שלושה סוגים. הטעם אינו מפורש.'],
   ['The gloss adds Midrash.','ההגהה מוסיפה מדרש.'],
   ['What if the words stay in thought?','ומה אם הדברים נשארים בהרהור?'],
   ['A reason is stated. All of it was given at Sinai.','הטעם מפורש. הכול ניתן מסיני.'],
   ['Does the reason stop at law?','האם הטעם מוגבל לדינים?'],
   ['Under the other reasons aggadah counts too.','לפי הטעמים האחרים גם אגדה בכלל.']],
  'oc-640-4':[
   ['What spoiled Rav Yosef’s meal?','מה קלקל לרב יוסף את הסעודה?'],
   ['Bits of roofing fell into the food.','פיסות סכך נפלו לתוך האוכל.'],
   ['What usually causes distress?','ממה רגילים להצטער?'],
   ['Did the problem arise unexpectedly?','האם הצער בא במקרה?'],
   ['Would leaving help?','האם היציאה תועיל?'],
   ['Which group counts?','לפי איזו קבוצה בודקים?'],
   ['Would all sensitive peers share the reaction?','האם כל אניני הדעת מצטערים בזה?']],
  'yd-381-3':[
   ['Why does the first night matter?','מדוע הלילה הראשון חשוב?'],
   ['Which verse concerns mourning by day?','על איזה פסוק נסמך הדיון באנינות ביום?'],
   ['Does washing relieve distress or give pleasure?','האם הרחיצה מפיגה צער או גורמת הנאה?'],
   ['Does illness have to mean danger?','האם צריך חשש לסכנה ממש?'],
   ['What evidence supports a claim of sensitivity?','מה מבסס את טענת האסטניס?']],
  'cm-7-11':[
   ['Who should judge in the community?','מי ראוי לדון בעירו?'],
   ['Why does Rambam take us back to the well?','למה הרמב״ם מחזיר אותנו לבאר?'],
   ['When scholars are scarce, whom must the town still seek?','כשאין חכמים, את מי עדיין צריך לחפש?'],
   ['Seven qualities in each judge. Where does the cross-reference lead?','שבע מידות בכל דיין. לאן מפנה הסעיף?'],
   ['Who bears responsibility for an unfit appointment?','מי נושא באחריות למינוי פסול?'],
   ['Does public consent require a shortage?','האם קבלת הציבור תלויה במחסור?'],
   ['Can a litigant withdraw after judgment?','האם אפשר לחזור מההסכמה אחרי גמר הדין?'],
   ['What if one disqualified judge takes the place of three?','מה אם דיין פסול אחד בא במקום שלושה?'],
   ['Can good conduct compensate for missing knowledge?','האם הגינות יכולה לפצות על חוסר ידע?'],
   ['How many kinds of defect are there?','כמה סוגי פגם יש כאן?'],
   ['Can two missing judges count as two defects?','האם חסרונם של שני דיינים נחשב לשני פגמים?'],
   ['Shakh links public authority to both chapters.','הש״ך קושר את סמכות הציבור לשני הסימנים.']],
  'oc-55-1':[
   ['Two verbal links lead to a group of ten.','שני קשרים לשוניים מובילים לעשרה.'],
   ['Who can be counted among the ten?','מי נכלל בעשרה?'],
   ['All ten must meet the conditions together.','התנאים נדרשים באותם עשרה.'],
   ['What do two separate counts miss?','מה נעלם כשסופרים בנפרד?']],
  'cm-276-2':[
   ['How far down a family line do we look?','עד היכן מחפשים צאצאים?'],
   ['What if Zelophehad had a granddaughter through a son?','מה אילו הייתה לצלפחד בת בן?'],
   ['A descendant can stand in for a deceased parent.','צאצא יכול לעמוד במקום הורה שנפטר.'],
   ['Follow the branch before moving to the next.','בודקים את הענף לפני שעוברים לבא אחריו.'],
   ['Does distance alone ever end the search?','האם מרחק הדורות לבדו מסיים את החיפוש?']],
  'cm-190-7':[
   ['A verse in Jeremiah brings money and writing together.','פסוק בירמיהו מצרף כסף וכתיבה.'],
   ['Why might the buyer wait for a deed?','מדוע ימתין הקונה לשטר?'],
   ['Local practice changes the effect of payment.','מנהג המקום משנה את תוצאת התשלום.'],
   ['Where are deeds customary?','היכן נהוג לכתוב שטר?'],
   ['Can a higher price replace a missing deed?','האם מחיר גבוה יותר מחליף שטר חסר?']],
  'oc-55-16':[
   ['Nine here and one there. Does the direction matter?','תשעה כאן ואחד שם. האם משנה באיזו חצר?'],
   ['An even split is excluded. What about eight and two?','חמישה וחמישה אינם מצטרפים. ומה עם שמונה ושניים?'],
   ['The majority in the larger court explains the example.','הרוב בחצר הגדולה מסביר את הדוגמה.'],
   ['Three examples appear alongside the reason.','לצד הנימוק מופיעות שלוש דוגמאות.'],
   ['Six and four are explicitly included.','גם שישה וארבעה מצטרפים במפורש.']],
  'oc-197-2':[
   ['Six is a majority. Is it conspicuous enough?','שישה הם רוב. האם זה רוב ניכר?'],
   ['Seven qualify. Six fall short.','שבעה מספיקים. שישה אינם מספיקים.'],
   ['Eight disappears from the list of examples.','שמונה נעלם מרשימת הדוגמאות.'],
   ['Nine, seven and six pin down one threshold in our model.','במודל שלנו, תשעה, שבעה ושישה קובעים סף יחיד.']],
  'oc-671-2':[
   ['Add a light each night. Start with a house or a person?','מוסיפים נר בכל לילה. מתחילים בבית או באדם?'],
   ['If everyone counts, can a passerby tell the night?','אם סופרים את כולם, איך יזהה עובר אורח את הלילה?'],
   ['Multiply the night number by the household size.','מכפילים את מספר הלילה במספר בני הבית.'],
   ['Two readings meet. What can the viewer recognize?','שתי הקריאות נפגשות. מה יוכל הצופה לזהות?'],
   ['One count for the whole household.','מניין נרות אחד לכל בני הבית.'],
   ['Each person lights in a distinct place.','כל אחד מדליק במקום נפרד.'],
   ['Could two ends of one lamp be far enough apart?','האם שני קצוות של מנורה אחת רחוקים דיים?']],
  'oc-630-9':[
   ['Can lavud close two gaps at once?','האם לבוד סוגר שני רווחים בבת אחת?'],
   ['Fix the height at ten handbreadths.','קובעים את הגובה לעשרה טפחים בדיוק.'],
   ['What does “in the middle” add?','מה מוסיפה המילה ״באמצע״?'],
   ['The phrase stays. We try unequal gaps.','הלשון נשמרת. אנחנו בודקים רווחים לא שווים.'],
   ['Measure the gap at each end separately.','מודדים את הרווח בכל קצה בנפרד.']],
  'yd-110-3':[
   ['The very same shops yield different answers for a purchase and a find.','אותן חנויות, דין שונה ללקיחה ולמציאה.'],
   ['A fixed source counts as an even split.','מקור קבוע נחשב כמחצה על מחצה.'],
   ['When did the doubt arise?','מתי נולד הספק?'],
   ['Where does the Torah rule end and the rabbinic restriction begin?','היכן מסתיים דין תורה ומתחיל איסור חכמים?']],
  'yd-286-6':[
   ['A post might serve only to hold up the roof.','ייתכן שהעמוד נועד רק לתמוך בגג.'],
   ['What were the posts built for?','לשם מה הוקמו העמודים?'],
   ['Picture three walls and two posts on the fourth side.','שלושה כתלים ושני עמודים בצד הרביעי.'],
   ['Even a low fourth partition changes the question.','גם מחיצה רביעית נמוכה משנה את השאלה.'],
   ['The purpose of the posts meets the shape of the opening.','ייעוד העמודים וצורת הפתח נידונים יחד.']],
  'eh-31-3':[
   ['Could a date be worth a perutah somewhere else?','אולי התמר שווה פרוטה במקום אחר?'],
   ['Can the food survive the journey?','האם המאכל ישרוד את הדרך?'],
   ['The Tur attributes this limit to Rambam.','הטור מביא את הסייג בשם הרמב״ם.'],
   ['The exception appears as “some say.”','הסייג מובא בלשון ״יש אומרים״.'],
   ['What if a visitor travels instead of the food?','ומה אם דווקא אורח מגיע מאותו שוק?']],
  'cm-232-1':[
   ['A counting error matters even when it is tiny.','גם טעות קטנה במניין משנה.'],
   ['Count again and correct the sale quantity.','מתקנים את המניין והמכירה קיימת.'],
   ['Did the parties agree on this specific sack?','האם סיכמו על השק המסוים הזה?'],
   ['The wording names a quantity and price.','הלשון מציינת כמות ומחיר.'],
   ['The correction extends to larger errors too.','התיקון חל במפורש גם על טעות גדולה יותר.']],
  'cm-227-12':[
   ['After the price rises, who can withdraw?','אחרי שהמחיר עלה, מי יכול לחזור בו?'],
   ['At exactly a sixth, return the overcharge.','בשתות בדיוק מחזירים את האונאה.'],
   ['Two remedies compete. Rashbam prefers Rava’s.','בין שתי דרכי התיקון הרשב״ם מעדיף את שיטת רבא.'],
   ['Both five for six and seven for six count as a sixth.','גם חמש בשש וגם שבע בשש נחשבות לשתות.'],
   ['Separate withdrawal from the original refund.','מפרידים בין ביטול העסקה להחזר המקורי.'],
   ['The buyer keeps the increase in value.','עליית הערך שייכת לקונה.'],
   ['What changes if the price reaches seven instead of eight?','מה משתנה אם המחיר עולה לשבע במקום לשמונה?']],
  'cm-363-7':[
   ['Would the owner rent out the courtyard? Would the occupant pay elsewhere?','האם הבעלים משכיר את החצר? האם הדייר היה שוכר במקום אחר?'],
   ['Darkened walls introduce a loss.','השחרת הכתלים מוסיפה חיסרון לבעלים.'],
   ['Another home might have been available for free.','אולי עמדה לרשותו דירה אחרת בחינם.'],
   ['A small loss can bring the full benefit into account.','חיסרון קל עשוי להביא בחשבון את מלוא ההנאה.'],
   ['What if the occupant does not usually rent?','ומה אם הדייר אינו רגיל לשכור?'],
   ['The full-benefit rule appears as one opinion.','החיוב לפי מלוא ההנאה מובא כדעה אחת.'],
   ['The gloss links exemption to lack of benefit and records dissent.','ההגהה קושרת את הפטור להיעדר הנאה ומביאה מחלוקת.']]
 }
 // 'later' is the index of the excerpt in which these names appear.
 // Each target links to the actual passage, even for two Bavli texts at one node.
 const citations={
  'cm-7-11':{later:10,targets:[9],label:['Shakh challenges Sema','הש״ך חולק על הסמ״ע']},
  'oc-640-4':{later:4,targets:[2],label:['Rema cites the Tur','הרמ״א מביא את הטור']},
  'oc-47-2':{later:9,targets:[7],label:['Arukh HaShulchan cites Shulchan Arukh HaRav','ערוך השולחן מביא את שולחן ערוך הרב']},
  'oc-671-2':{later:3,targets:[2],label:['Beit Yosef reads Rambam','בית יוסף מפרש את הרמב״ם']},
  'eh-31-3':{later:2,targets:[1],label:['Tur cites Rambam','הטור מביא את הרמב״ם']},
  'cm-363-7':{later:4,targets:[3],label:['Beit Yosef cites Rashba','בית יוסף מביא את הרשב״א']},
  'cm-227-12':{later:2,targets:[0,1],label:['Rashbam prefers Rava over Rav Ḥisda','הרשב״ם פוסק כרבא ולא כרב חסדא']}
 }
 const names={
  Tosafot:['Tosafot','תוספות'], Rashi:['Rashi','רש״י'], Rambam:['Rambam','רמב״ם'],
  Rashbam:['Rashbam','רשב״ם'], Rashba:['Rashba','רשב״א'],
  'Rabbeinu Yonah':['Rabbeinu Yonah','רבינו יונה'],
  Tur:['Tur','טור'], 'Beit Yosef':['Beit Yosef','בית יוסף'],
  'Shulchan Aruch':['Shulchan Aruch','שולחן ערוך'], Rema:['Rema','רמ״א'],
  Taz:['Taz','ט״ז'], 'Magen Avraham':['Magen Avraham','מגן אברהם'],
  'Mishnah Berurah':['Mishnah Berurah','משנה ברורה'],
  'Arukh HaShulchan':['Arukh HaShulchan','ערוך השולחן'],
  'Machatzit HaShekel':['Machatzit HaShekel','מחצית השקל'],
  'Beit Shmuel':['Beit Shmuel','בית שמואל'], Sema:['Sema','סמ״ע'], Shakh:['Shakh','ש״ך'],
  'Shulchan Arukh HaRav':['Shulchan Arukh HaRav','שולחן ערוך הרב']
 }
 const stages=['gemara','rishon','bridge','code','later']
 const periods=[
  ['c. 450–550','בקירוב 450–550'],['11th–14th c.','מאות 11–14'],
  ['14th–16th c.','מאות 14–16'],['16th c.','המאה ה־16'],['17th–20th c.','מאות 17–20']
 ]
 const headings=[['Bavli','תלמוד בבלי'],['Rishonim','ראשונים'],['Tur & Beit Yosef','טור ובית יוסף'],['Code & glosses','פסיקה והגהות'],['Later readings','אחרונים']]
 const tr=pair=>t(...pair)
 const period=i=>tr(periods[i]).replace(/\d+–\d+/,num=>`<bdi dir="ltr">${num}</bdi>`)
 const topic=d=>tr(topics[d.id])
 // The two passages of Bavli in a study share a starting point on the map.
 function key(d,s){
  if(s.kind==='gemara')return d.id
  const name=Object.keys(names).find(n=>s.ref[0].startsWith(n))
  if(!name)throw Error('Unknown source in timeline: '+s.ref[0])
  return name
 }
 function network(studies){
  const columns=stages.map(()=>new Map())
  const edges=new Map()
  for(const id of Object.keys(topics)){
   const d=studies.find(d=>d.id===id)
   let previous=[]
   for(const [i,kind] of stages.entries()){
    const group=columns[i]
    const here=[...new Set(d.sources.filter(s=>s.kind===kind).map(s=>key(d,s)))]
    for(const k of here){
     if(!group.has(k))group.set(k,{k,i,studies:[]})
     group.get(k).studies.push(d)
     for(const a of previous){
      const pair=a+'|'+k
      if(!edges.has(pair))edges.set(pair,{from:columns[i-1].get(a),to:group.get(k),studies:[]})
      edges.get(pair).studies.push(d)
     }
    }
    previous=here
   }
  }
  return {bible:traceOrigins.books(studies),columns:columns.map((c,i)=>{
   const nodes=[...c.values()]
   // Arrange simultaneous voices vertically, in topic order.
   nodes.sort((a,b)=>i===0?0:Object.keys(names).indexOf(a.k)-Object.keys(names).indexOf(b.k))
   nodes.forEach((n,j)=>{
    n.x=[155,352,558,755,918][i]
    n.y= i===0?(j+.5)*400/nodes.length : 42+j*296/Math.max(1,nodes.length-1)
    if(i===2||i===3)n.y=j===0?120:260
   })
   return nodes
  }),edges:[...edges.values()]}
 }
 function citeKeys(d){
  const ref=citations[d.id]
  return ref?[ref.later,...ref.targets].map(i=>key(d,d.sources[i])):[]
 }
 function passages(d,k,index){
  const group=d.sources.map((s,j)=>({s,j})).filter(({s})=>key(d,s)===k)
  if(group.length<2)return ''
  return `<div class="tt-passages">${group.map(({s,j})=>
   `<button data-source="${j}" aria-pressed="${j===index}">${esc(tr(s.ref).split(t(', comments',', ס״ק'))[0])}</button>`).join('')}</div>`
 }
 function connectionInfo(studies,nodes,d,index,jump,principle){
  const current=key(d,d.sources[index]), node=nodes.get(current)
  const hubs=[...nodes.values()].filter(n=>n.studies.length>1&&n.studies.includes(d))
  const shared=node.studies.length>1?node:hubs[0]
  const ids=principle?library.traces.principles[principle].ids:[]
  const citation=citations[d.id]
  const count=n=>t(n+' studies',n+' עיונים')
  const evidence=(q,i)=>`<div class="ti-excerpt">
    <a href="${href(url(q.id,i))}" data-other="${q.id}" data-index="${i}">${topic(q)} · ${esc(tr(q.sources[i].ref))} ${icon('arrow',13)}</a>
    <blockquote dir="rtl" lang="he">${esc(q.sources[i].quote)}</blockquote>${traceOrigins.credit(q,'sources',i)}
    <p>${esc(tr(q.sources[i].note))}</p></div>`
  function sharedPanel(){
   const name=tr(names[shared.k])
   const excerpts=shared.studies.length>4?
    `<div class="tt-links">${shared.studies.map(q=>jump(q,q.sources.findIndex(s=>key(q,s)===shared.k))).join('')}</div>`:
    `<div class="ti-excerpts">${shared.studies.map(q=>evidence(q,q.sources.findIndex(s=>key(q,s)===shared.k))).join('')}</div>`
   const karo=shared.k==='Beit Yosef'?'Shulchan Aruch':shared.k==='Shulchan Aruch'?'Beit Yosef':null
   const other=karo&&nodes.get(karo).studies.includes(d)?karo:null
   return `<h3>${name} · ${count(shared.studies.length)}</h3>
    <p>${t('The number counts questions in this collection that use this author or work. Each passage can make a different argument.',
     'המספר מונה שאלות באוסף שבהן מופיע המחבר או החיבור הזה. בכל קטע יכול להופיע נימוק אחר.')}</p>
    ${karo?`<p>${t('R. Yosef Karo wrote both Beit Yosef and the Shulchan Aruch. Each work has its own count. Glosses by Rema are separate.',
     'רבי יוסף קארו חיבר גם את בית יוסף וגם את השולחן ערוך. כל חיבור נספר בנפרד, והגהות הרמ״א מוצגות בנפרד.')}
     ${other?`<button class="ti-link" data-source="${d.sources.findIndex(s=>key(d,s)===other)}">${tr(names[other])} ${icon('arrow',14)}</button>`:''}</p>`:''}
    ${passages(d,shared.k,index)}
    ${excerpts}
    <div class="tt-links">${hubs.filter(n=>n!==shared).map(n=>`<button class="ti-link" data-source="${d.sources.findIndex(s=>key(d,s)===n.k)}">${tr(names[n.k])} · ${count(n.studies.length)}</button>`).join('')}</div>`
  }
  function sourcePanel(){
   return `${citation?`<h3>${tr(citation.label)}</h3>
     <p>${t('The arrow points from the earlier voice to the writer who names it. The later writer may disagree.','החץ מצביע מן הדעה המוקדמת אל מי שמזכיר אותה. הכותב המאוחר עשוי לחלוק עליה.')}</p>
     <div class="ti-excerpts">${[...citation.targets,citation.later].map(i=>evidence(d,i)).join('')}</div>`:
     `<p>${t('We have not marked a named reference between these excerpts. The reading order alone cannot establish influence.','לא סימנו אזכור מפורש בין המובאות האלה. סדר הקריאה לבדו אינו מוכיח השפעה.')}</p>`}
     <div class="tt-links">${studies.filter(q=>q!==d&&citations[q.id]).map(q=>jump(q,citations[q.id].later,tr(citations[q.id].label))).join('')}</div>`
  }
  function modelPanel(){
   const links=ids.map(id=>studies.find(q=>q.id===id)).map(q=>q===d?`<strong>${topic(d)}</strong>`:jump(q,0)).join('')
   return tracePrinciples.render(principle,links)+
    `<div class="tt-links ti-more">${Object.entries(library.traces.principles).filter(([k])=>k!==principle).map(([k,p])=>jump(studies.find(q=>q.id===p.ids[0]),0,tr(tracePrinciples.copy[k].title),k)).join('')}</div>`
  }
  const options=[
   ['shared',t('Shared author or work','מחבר או חיבור משותף'),tr(names[shared.k])+' · '+count(shared.studies.length),sharedPanel],
   ['citation',t('Explicit reference','אזכור מפורש'),citation?tr(citation.label):t('See examples in other studies','לדוגמאות מעיונים אחרים'),sourcePanel],
   // A study outside every shared comparison shows no third option.
   ...(principle?[['principle',t('Shared principle · Lean','עיקרון משותף · Lean'),tr(tracePrinciples.copy[principle].title),modelPanel]]:[])
  ]
  return {options,shared,principle}
 }
 function ribbon(info,panel){
  return `<div class="ti-options">${info.options.map(([id,label,summary])=>`<button class="ti-${id}" data-panel="${id}" aria-expanded="${panel===id}" aria-controls="ti-evidence"><span>${label}</span><strong>${summary}</strong></button>`).join('')}</div>
   <section id="ti-evidence" ${panel?'':'hidden'}>${panel?info.options.find(([id])=>panel===id)[3]():''}</section>`
 }
 function branches(edges,d){
  const [later,...prior]=citeKeys(d)
  // Two later commentators can cite each other within one column.
  const peers=later&&[...new Set(edges.flatMap(e=>[e.from,e.to]))].filter(n=>n.k===later||prior.includes(n.k))
  const sameEra=peers?.length===2&&peers[0].i===peers[1].i
  const arc=sameEra?(()=>{const b=peers.find(n=>n.k===later),a=peers.find(n=>n!==b)
   return `<path class="ti-arrow" data-panel="citation" d="M${a.x} ${a.y} c-42 0 -42 ${b.y-a.y} 0 ${b.y-a.y}"/><path class="ti-head" data-panel="citation" transform="translate(${a.x-31.5} ${(a.y+b.y)/2}) rotate(${b.y>a.y?90:-90})" d="M-6 -5 L6 0 L-6 5 Z"/>`
  })():''
  return edges.slice().sort((a,b)=>Number(a.studies.includes(d))-Number(b.studies.includes(d))).map(({from:a,to:b,studies})=>{
   const active=studies.includes(d)
   const dx=(b.x-a.x)*.5
   const path='M'+a.x+' '+a.y+' C'+(a.x+dx)+' '+a.y+' '+(b.x-dx)+' '+b.y+' '+b.x+' '+b.y
   const named=active&&b.k===later&&prior.includes(a.k)
   const arrow=named?`<path class="ti-arrow" data-panel="citation" d="${path}"/><path class="ti-head" data-panel="citation" transform="translate(${(a.x+b.x)/2},${(a.y+b.y)/2}) rotate(${Math.atan2(b.y-a.y,dx)*180/Math.PI})" d="M-7 -6 L7 0 L-7 6 Z"/>`:''
   return `<path d="${path}" data-paths="${studies.map(q=>q.id).join(' ')}" class="${active?'tt-lit':''}" stroke-width="${active?2.3:1+Math.sqrt(studies.length)*.8}" pathLength="1"/>${arrow}`
  }).join('')+arc
 }
 function diagram(net,d,s,origin,principle){
  const current=key(d,s)
  const ids=principle?library.traces.principles[principle].ids:[]
  const ys=net.columns[0].filter(n=>ids.includes(n.k)).map(n=>n.y)
  const spine=!ys.length?'':`<path class="ti-spine" d="M10 ${ys[0]} V${ys.at(-1)}"/>${ys.map(y=>`<path class="ti-diamond" data-panel="principle" d="M10 ${y-5} l5 5 -5 5 -5 -5 Z"/>`).join('')}`
  return `<div class="tt-network">
   <svg aria-hidden="true" viewBox="0 0 1190 400" preserveAspectRatio="none">${traceOrigins.lines(net.bible,net.columns[0],d,origin)}<g transform="translate(190 0)">${branches(net.edges,d)}${spine}</g></svg>
   ${traceOrigins.buttons(net.bible,d,origin)}<div class="or-later">
   ${net.columns.map((nodes,i)=>`<div class="tt-era" style="inset-inline-start:${i?nodes[0].x/10:8}%"><b>${tr(headings[i])}</b><small>${period(i)}</small></div>`+
    nodes.map(n=>{
     const selected=n.k===current,inside=n.studies.includes(d)
     const name=tr(names[n.k]||topics[n.k])
     const count=n.studies.length
     const hint=count>1?t(name+' appears in '+count+' studies',name+' מופיע ב־'+count+' עיונים'):name
     return `<button type="button" title="${hint}" class="tt-node ${i?'':'tt-root'} ${inside?'tt-in':''} ${ids.includes(n.k)?'ti-related':''}" style="inset-inline-start:${n.x/10}%;top:${n.y/4}%" data-hub="${n.k}" aria-pressed="${selected}" aria-label="${hint}">
      <i></i><span>${name}${n.studies.length>1?` <bdi>${n.studies.length}</bdi>`:''}</span></button>`
    }).join('')).join('')}
   </div></div>`
 }
 const url=(id,index)=>'trace/map/'+id+'/'+index
 function mount(studies,d,index,share,detail=false,initial=''){
  const root=$('.tt'), net=network(studies)
  const nodes=new Map(net.columns.flat().map(n=>[n.k,n]))
  let [panel,preferred,settings]=initial.slice(1).split('-')
  const suffix=(q,choice)=>{
   if(!panel||(panel==='principle'&&!tracePrinciples.groups(q.id).length))return ''
   const extra=panel==='principle'&&tracePrinciples.group(q.id,choice)!==tracePrinciples.group(q.id)
   const state=panel==='principle'&&settings&&choice===preferred&&tracePrinciples.groups(q.id).includes(choice)
   return '/'+panel+(state?'-'+choice+'-'+settings:extra?'-'+choice:'')
  }
  const save=()=>share(d,index,suffix(d,preferred))
  let full=true
  function toggle(){
   root.classList.toggle('tt-expanded',full)
   const button=root.querySelector('.tt-toggle')
   button.setAttribute('aria-expanded',full)
   button.textContent=full?t('Show one path','למסלול יחיד'):t('Show flow graph','הצגת תרשים הזרימה')
   root.querySelector('.tt-mode-title').textContent=full?t('Flow graph · '+studies.length+' questions','תרשים זרימה · '+studies.length+' שאלות'):t('Source timeline','ציר הזמן של המקורות')
  }
  function render(focus){
   const x=root.querySelector('.tt-pan')?.scrollLeft||0
   const n=traceOrigins.sourceKey(d,panel)
   if(n<0&&panel.startsWith('root'))panel=''
   const origin=d.origin.sources[n]
   const s=d.sources[index], current=key(d,s)
   const ref=citations[d.id]
   const otherIndex=ref&&(index===ref.later?ref.targets[0]:ref.targets.includes(index)?ref.later:null)
   const citation=otherIndex!=null?`<button class="tt-citation" data-source="${otherIndex}">${tr(ref.label)} · ${t('Read','למקור')} ${esc(tr(d.sources[otherIndex].ref).split(' ·')[0])} ${icon('arrow',14)}</button>`:''
   const last=index===d.sources.length-1
   const example=d.results.findIndex(([a,b])=>a!==b)
   const peers=nodes.get(current).studies.filter(x=>x!==d)
   const principle=tracePrinciples.group(d.id,preferred)
   if(!principle&&panel==='principle')panel=''
   const info=connectionInfo(studies,nodes,d,index,jump,principle)
   function jump(other,i,label=topic(other),choice=principle){
    const target=(detail?'trace/'+other.id+'/0/'+i:url(other.id,i))+(origin?'':suffix(other,choice))
    return `<a href="${href(target)}" data-other="${other.id}" data-group="${choice}" data-index="${i}">${label} ${icon('arrow',13)}</a>`
   }
   const controls=`<div class="tt-step">
    <button data-dir="-1" aria-label="${t('Previous source','המקור הקודם')}" ${n===0?'disabled':''}>${icon('arrow',18)}</button>
    <bdi>${(n<0?d.origin.sources.length+index:n)+1} / ${d.origin.sources.length+d.sources.length}</bdi>
    <button data-dir="1" aria-label="${t('Next source','המקור הבא')}" ${n<0&&index===d.sources.length-1?'disabled':''}>${icon('arrow',18)}</button>
   </div>`
   root.innerHTML=`<div class="tt-top">
    ${detail?`<a class="micro" href="${href(url(d.id,index))}">${t('Discoveries overview','לכל התגליות')} ${icon('arrow',16)}</a>`:
      `<select aria-label="${t('Follow a question','בעקבות שאלה')}">${studies.map(q=>`<option value="${q.id}" ${q===d?'selected':''}>${esc(tr(q.title))}</option>`).join('')}</select>`}
    <div class="tt-voice" aria-live="polite" aria-atomic="true"><b>${origin?esc(tr(origin.ref)):s.kind==='gemara'?esc(tr(s.ref).split(' ·')[0]):tr(names[current])}</b>${origin?'<bdi dir="rtl" lang="he">'+esc(origin.quote)+'</bdi>':esc(tr(changes[d.id][index]))}</div>
    ${controls}</div>
    <div class="ti-legend"><button class="ti-shared" data-panel="shared">${t('Studies per source','מספר עיונים למקור')}</button><button class="ti-citation" data-panel="citation">${t('Earlier voice → later writer','דעה מוקדמת ← כותב מאוחר')}</button>${principle?`<button class="ti-principle" data-panel="principle">${t('Questions compared in Lean','שאלות שהשווינו ב־Lean')}</button>`:''}</div>
    ${d.id==='cm-7-11'?jethroStudy.invite():''}
    <div class="tt-mode"><span class="tt-mode-title"></span><button class="tt-toggle" aria-controls="tt-pan"></button></div>
    <div class="tt-pan" id="tt-pan">${diagram(net,d,s,origin,principle)}</div>
    <small class="tt-swipe">${t('Scroll sideways to follow the paths','גללו לצדדים כדי לעקוב אחר המסלולים')}</small>
    ${traceOrigins.sources(studies,d,n,topic)}
    <div class="tt-line">${stages.map((kind,i)=>{
      const group=d.sources.map((source,j)=>({source,j})).filter(x=>x.source.kind===kind)
      if(!group.length)return ''
      return `<div><small>${period(i)}</small><div>${group.map(({source,j})=>
       `<button data-source="${j}" aria-pressed="${!origin&&index===j}">${source.kind==='gemara'?esc(tr(source.ref).split(' ·')[0]):d.id==='cm-7-11'&&j>=3?esc(tr(source.ref).split(t(', comments',', ס״ק'))[0]):tr(names[key(d,source)])}${nodes.get(key(d,source)).studies.length>1?` <bdi>${nodes.get(key(d,source)).studies.length}</bdi>`:''}${ref?.later===j?` <i class="ti-symbol">${t('→','←')}</i>`:''}</button>`).join('')}</div></div>`
    }).join('')}</div>
    <div class="ti-bar">${ribbon(info,origin?'':panel)}</div>
    <div class="tt-read">
     <div aria-live="polite" aria-atomic="true">${passages(d,current,index)}<h3>${external(s.url,tr(s.ref))} ↗</h3>
      <blockquote lang="he" dir="rtl">${esc(s.quote)}</blockquote>${traceOrigins.credit(d,'sources',index)}<p>${esc(tr(s.note))}</p>${citation}
      ${last?`<div class="tt-today">
       <div class="micro">${t('Today · Our experiment','היום · הניסוי שלנו')}</div>
       <p>${esc(tr(d.predicate))}</p>
       <strong>${esc(tr(d.scenarios[example]))}</strong>
       ${detail?`<button class="tt-lean" data-example="${example}">`:`<a class="tt-lean" href="${href('trace/'+d.id+'/'+example+'/'+index+'/lean')}">`}
       ${t('See why the models differ in Lean','למה המודלים ב־Lean נותנים תשובות שונות?')} ${icon('arrow',16)}
       ${detail?'</button>':'</a>'}</div>`:detail?`<button class="tt-lean">${t('Test this question in Lean','בדיקת השאלה ב־Lean')} ${icon('arrow',16)}</button>`:
       `<a class="tt-lean" href="${href('trace/'+d.id+'/0/'+index)}">${t('Open the study and Lean comparison','לעיון המלא ולבדיקה ב־Lean')} ${icon('arrow',16)}</a>`}
     </div>
     <aside>
      ${peers.length?`<div class="micro">${t('Also in these studies','גם בעיונים האלה')} · ${tr(names[current])}</div>
       <div class="tt-links">${peers.map(q=>jump(q,q.sources.findIndex(a=>key(q,a)===current))).join('')}</div>`:''}
      ${info.principle?`<div class="micro">${t('Same principle · other questions','אותו עיקרון · שאלות נוספות')}</div>
      <p>${tr(tracePrinciples.copy[info.principle].title)}</p>
      <div class="tt-links">${library.traces.principles[info.principle].ids.filter(id=>id!==d.id).map(id=>jump(studies.find(q=>q.id===id),0)).join('')}</div>
      <button class="ti-see" data-panel="principle">${t('See the proof and its limits','להוכחה ולגבולות ההשוואה')} ${icon('arrow',14)}</button>`:''}
     </aside>
    </div>`
   traceCommunity.wire(root,principle&&preferred===principle?settings:'',bits=>{
    preferred=principle
    settings=bits
    save()
   })
   toggle()
   if(full){
    const pan=root.querySelector('.tt-pan')
    pan.scrollLeft=x
    // Keep the current source in view when stepping through a narrow graph.
    if(focus?.includes('data-dir')||focus==='select'){
     const box=pan.getBoundingClientRect()
     const point=pan.querySelector(origin?.book?'.or-book[aria-pressed=true]':'[data-hub][aria-pressed=true]').getBoundingClientRect()
     if(point.left<box.left||point.right>box.right)
      pan.scrollLeft+=(point.left+point.right-box.left-box.right)/2
    }
   }
   if(focus){
    const target=root.querySelector(focus)
    const fallback=root.querySelector('[data-source][aria-pressed=true]')
    const next=target&&!target.disabled?target:fallback
    if(next?.offsetWidth)next.focus({preventScroll:true})
    else root.querySelector('[data-hub][aria-pressed=true]')?.focus({preventScroll:true})
   }
  }
  function move(q,i,focus){
   d=q
   index=i
   save()
   render(focus)
  }
  function highlight(hub){
   const matches=nodes.get(hub)?.studies||net.bible.find(b=>b.book===hub)?.paths||[]
   for(const el of root.querySelectorAll('[data-paths]')){
    el.classList.toggle('tt-near',matches.some(q=>el.dataset.paths.split(' ').includes(q.id)))
   }
   for(const el of root.querySelectorAll('[data-book]')){
    const b=net.bible.find(item=>item.book===el.dataset.book)
    el.classList.toggle('tt-near',matches.some(q=>b.paths.includes(q)))
   }
   for(const el of root.querySelectorAll('[data-hub]')){
    const n=nodes.get(el.dataset.hub)
    el.classList.toggle('tt-near',matches.some(q=>n.studies.includes(q)))
   }
  }
  root.onpointerover=e=>{
   if(full&&e.pointerType==='mouse')highlight(e.target.closest('[data-hub]')?.dataset.hub||e.target.closest('[data-book]')?.dataset.book)
  }
  root.onpointerleave=()=>highlight()
  root.onchange=e=>{
   if(e.target.matches('.tt-top select')){preferred=undefined;panel='root0';move(studies.find(q=>q.id===e.target.value),0,'select')}
  }
  root.onclick=e=>{
   const el=e.target.closest('a,button,[data-panel]')
   if(!el||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
   if(el.matches('.tt-toggle')){
    full=!full
    toggle()
    return
   }
   if(el.dataset.book||el.dataset.origin!==undefined){
    preferred=undefined
    const b=net.bible.find(item=>item.book===el.dataset.book)
    const q=b?(b.paths.includes(d)?d:b.paths[0]):studies.find(q=>q.id===el.dataset.originStudy)||d
    const n=b?q.origin.sources.findIndex(s=>s.book===b.book):Number(el.dataset.origin)
    if(detail&&q!==d){
     location.hash=href('trace/'+q.id+(q.id==='cm-7-11'?'/1':'/0')+'/0/root'+n)
     return
    }
    e.preventDefault()
    panel='root'+n
    move(q,0,'.or-stops button[data-origin="'+n+'"]')
    root.querySelector('.or-roots').scrollIntoView({block:'start'})
    return
   }
   if(el.dataset.panel){
    const id=el.dataset.panel
    panel=panel===id&&!el.matches('.ti-see')?'':id
    save()
    render('.ti-options [data-panel="'+id+'"]')
    root.querySelector('.ti-options').scrollIntoView({block:panel?'start':'nearest'})
    return
   }
   const {dir,source,hub,other}=el.dataset
   if(dir){
    const n=traceOrigins.sourceKey(d,panel)
    const k=(n<0?index:n-d.origin.sources.length)+Number(dir)
    panel=k<0?'root'+(d.origin.sources.length+k):''
    move(d,Math.max(0,k),'[data-dir="'+dir+'"]')
   }
   if(source){
    const jumpToReading=el.matches('.tt-citation,.or-continue,.jt-step,.tt-passages button')
    if(!el.matches('.ti-link'))panel=''
    move(d,Number(source),'.tt-line [data-source="'+source+'"]')
    if(jumpToReading){
     const read=root.querySelector('.tt-read')
     read.scrollIntoView({block:'nearest'})
     read.querySelector('h3 a').focus({preventScroll:true})
    }
   }
   if(hub){
    settings=''
    const choices=nodes.get(hub).studies
    const q=choices.includes(d)?d:choices[0]
    if(choices.length>1)panel='shared'
    else if(panel==='shared'||panel.startsWith('root'))panel=''
    const j=q.sources.findIndex(a=>key(q,a)===hub)
    // A different question needs its own heading, sources and Lean controls.
    if(detail&&q!==d){
     location.hash=href('trace/'+q.id+'/0/'+j+'/flow'+(panel?'/'+panel:''))
     return
    }
    move(q,j,'[data-hub="'+hub+'"]')
   }
   if(other&&(!detail||other===d.id)){
    if(preferred!==el.dataset.group)settings=''
    preferred=tracePrinciples.group(other,el.dataset.group)
    if(el.closest('.ti-excerpt')||panel.startsWith('root'))panel=''
    if(detail&&other===d.id){
     e.preventDefault()
     move(d,Number(el.dataset.index),'.tt-line [data-source="'+el.dataset.index+'"]')
     root.scrollIntoView({block:'start'})
     return
    }
    e.preventDefault()
    move(studies.find(q=>q.id===other),Number(el.dataset.index),'select')
    root.querySelector(panel?'.ti-bar':'.tt-top').scrollIntoView({block:'start'})
   }
   if(el.matches('button.tt-lean')){
    if(el.dataset.example!==undefined)$('#tr-choice').elements[Number(el.dataset.example)].click()
    $('.tr-jump').click()
   }
  }
  render()
  if(detail){
   const showGraph=()=>{
    full=true
    toggle()
    root.scrollIntoView({block:'start'})
    root.querySelector('.tt-toggle').focus({preventScroll:true})
   }
   $('.tr-graph').onclick=showGraph
   return showGraph
  }
 }
 return {mount,url,network,changes,citations,census:studies=>tracePrinciples.directions(studies,topic)}
})()
