'use strict'
// The 17 unresolved OC questions keep their original text and gloss.
// Only views explicitly answering the original question count as answers.
function externalStudies(){
 return library.meta.externalStudies.filter(c=>c.s!==4||c.k!==13).map(openQuestionStudy)
}
function washParallels(){
 return questionParallels(library.meta.externalStudies.find(c=>c.s===4&&c.k===13))
}
function questionParallels(c){
 return c.parallels.map(p=>{
  const related={part:'oc',s:p.s,k:p.k}
  const label=cite(related,true)
  return {id:'parallel-'+p.s+'-'+p.k,kind:'context',related,name:label,
   basis:t('Parallel passage','סעיף מקביל'),action:t('For comparison','להשוואה'),
   grounds:t('A related question in Orach Chayim','שאלה קרובה באורח חיים'),
   note:t(p.en,p.he),refs:[{label,url:sefaria('oc',p.s,p.k)}],rows:c.rows,focus:[]}
 })
}
function openQuestionStudy(c){
 const {s,k,keys}=c
 const address=s+'.'+k
 const labels=c.english.map((en,i)=>t(en,keys[i]))
 if(s===263)labels[5]=t('Two households rather than three','שני בעלי בתים ולא שלושה')
 if(s===83)labels[0]=t('Said “and this house” without “also”','אמר ״ובית זה״ בלי ״גם״')
 const worked={
  '4.12':t('The hands were immersed three times in a flowing river. Can the current take the place of pouring?', 'הידיים נטבלו שלוש פעמים בנהר זורם. האם הזרם יכול לבוא במקום עירוי?'),
  '4.14':t('Someone washed before dawn, then fell asleep again. Is another washing required at daybreak?', 'אדם נטל את ידיו לפני עלות השחר ושב לישון. האם עליו ליטול שוב כשיאיר היום?'),
  '4.15':t('The nap lasted less than sixty breaths. Must water be poured over the hands three times?', 'שנת היום נמשכה פחות משישים נשימות. האם צריך לערות מים על הידיים שלוש פעמים?'),
  '9.4':t('Two threads match the fabric of the garment and two are wool. Do the four together fulfill the obligation?', 'שני חוטים ממין הבגד ושניים מצמר. האם ארבעתם יחד פוטרים את הבגד?'),
  '15.5':t('A wool corner tore from the hole to the edge. Both sides are intact and a patch is unavailable. Can it be sewn with another material before tying the fringe?', 'כנף של צמר נקרעה מהנקב עד השפה. הצדדים שלמים ואין טלאי. האם אפשר לתפור בחוט ממין אחר לפני הטלת הציצית?'),
  '151.12':t('The upstairs room sits directly over the ark. Does that change the guidance for ordinary use?', 'החדר בקומה העליונה נמצא ממש מעל ארון הקודש. מה משתנה לגבי שימוש רגיל?'),
  '159.15':t('The hands were already immersed in forty se’ah of flowing rainwater. What follows on the stricter view of the preceding passage?', 'הידיים כבר נטבלו בארבעים סאה של מי גשמים זוחלים. מה הדין לפי השיטה המחמירה שבסעיף הקודם?'),
  '185.5':t('A necessary check was overlooked. Excrement was discovered within four cubits before the food was digested. Must Grace after Meals be repeated?', 'לא בדק במקום שהיה צריך לבדוק. לפני עיכול המזון נמצאה צואה בתוך ארבע אמות. האם לחזור ולברך ברכת המזון?'),
  '263.8':t('Two households light branches of a shared lamp in succession. The first has blessed and the second adds light. May both bless?', 'שני בעלי בתים מדליקים קנים במנורה אחת בזה אחר זה. הראשון כבר בירך והשני מוסיף אור. האם שניהם יכולים לברך?'),
  '303.18':t('A woman wears a signet ring into a karmelit without an eruv. How does the custom of wearing it affect this case?', 'אישה יוצאת בטבעת חותם לכרמלית בלי עירוב. מה השפעת מנהג הענידה על מקרה זה?'),
  '308.51':t('An hourglass occupies a needed space. May it be moved on Shabbat?', 'שעון חול מונח במקום שצריכים להשתמש בו. האם מותר לטלטלו בשבת?'),
  '339.4':t('A wedding ran late. The groom has yet to fulfill the duty of procreation. Further delay would cause substantial loss and embarrassment. How narrow is the exception?', 'החופה התאחרה והחתן טרם קיים פרייה ורבייה. דחייה נוספת תגרום להפסד רב ולביוש. מהו היקף ההיתר בשעת הדחק?'),
  '404.1':t('A traveler is more than ten handbreadths above water without a broad walking surface. What changes at sea?', 'אדם נמצא למעלה מעשרה טפחים מעל המים בלי משטח הליכה רחב. מה משתנה בים?'),
  '562.8':t('One undertaking covers fasts on Monday, Thursday and the next Monday. Should each be accepted again at Mincha?', 'קבלה אחת לתעניות שני וחמישי ושני. האם ראוי לקבל כל אחת מחדש במנחה?'),
  '632.4':t('Two strips of invalid roofing lie close together. Repair is impossible and no other sukkah is available. How does the doubt affect the blessing?', 'שתי רצועות סכך פסול סמוכות זו לזו. אי אפשר לתקן ואין סוכה אחרת. מה השפעת הספק על הברכה?')
 }
 const authors={mb:'Mishnah Berurah',ma:'Magen Avraham',taz:'Taz',gra:'Vilna Gaon',
  kaf:'Kaf HaChayim',er:'Eliyah Rabbah',ahs:'Arukh HaShulchan',pm:'Peri Megadim',
  bach:'Bach',chokhmat_shlomo:'Chokhmat Shlomo',artzot_hachayim:'Artzot HaChayim',
  chayei_adam:'Chayei Adam',levush:'Lenient view cited by Levush',rabbeinu_yerucham:'Rabbeinu Yerucham'}
 const works={
  'Mishnah Berurah':'משנה ברורה','Turei Zahav':'ט״ז','Arukh HaShulchan':'ערוך השולחן',
  'Magen Avraham':'מגן אברהם','Kaf HaChayim':'כף החיים','Eliyah Rabbah':'אליה רבה',
  'Beur HaGra':'ביאור הגר״א','Chokhmat Shlomo':'חכמת שלמה','Biur Halacha':'ביאור הלכה',
  'Peri Megadim':'פרי מגדים, אשל אברהם'}
 const actions={
  '-':t('Open question','שאלה פתוחה'),yes:t('Strips combine','הרצועות מצטרפות'),
  valid:s===562?t('One undertaking suffices','די בקבלה אחת'):t('Valid','כשר'),
  invalid:t('Ineffective','אינו מועיל'),forbidden:t('Forbidden','אסור'),permitted:t('Permitted','מותר'),
  required:s===4?t('Wash again','נטילה נוספת'):t('Repeat the blessing','חזרה על הברכה'),
  exempt:s===4?t('No threefold wash required','אין חובת עירוי משולש'):t('No repetition required','אין חובה לחזור'),
  fulfilled:t('Effective','מועיל'),wash_three_unblessed:t('Wash three times without a blessing','שלוש נטילות בלי ברכה'),
  repeat_at_dawn:t('Wash again at dawn','חזרה עם אור היום'),repeat_pouring:t('Repeat by pouring','חזרה בעירוי'),
  avoid:t('Avoid this use','להימנע משימוש'),avoid_delay:t('Avoid delay','להימנע מדחייה'),
  avoid_wearing:t('Avoid wearing','להימנע מלבישה'),complete_tear:t('A complete tear','קרע שלם'),
  conditional_permission:t('Conditional permission','היתר לפי שיטה מסוימת'),
  no_repeat:t('No need to renew','אין צורך בקבלה חוזרת'),no_repeat_for_prayer:t('No repeat for prayer','אין חזרה מצד תפילה'),
  repair:t('Repair the roof','תיקון הסכך'),single_blessing:t('One blessing','ברכה אחת'),
  accept_each:t('Accept each fast','קבלה לכל יום'),rewash_without_blessing:t('Wash again without a blessing','נטילה נוספת בלי ברכה'),
  sit_without_blessing:t('Sit without a blessing','ישיבה בלי ברכה'),
  measurement_restricted:t('Measuring is restricted','הגבלת מדידה'),limits_apply:t('Travel limit applies','תחומין חלים')
 }
 const basis={direct:t('Direct view','עמדה מפורשת'),reported:t('Reported view','עמדה מובאת'),inference:t('Project inference','הסקת המיזם')}
 const force={answer:t('Conclusion','הכרעה'),advice:t('Practical guidance','הנחיה למעשה'),scope:t('Clarifies scope','בירור תחולה'),open:t('Left unresolved','ספק')}
 const {draw,marks}=externalEngraving(address)
 const start=bits=>[...bits].map(x=>x==='1')
 const initial=start(c.initial),example=start(c.example)
 const question=t(...c.question)
 const refs=(x)=>x.citations.map((citation,i)=>{
  const [work,loc]=citation.match(/^(.+?) (\d+(?::\d+)+)$/).slice(1)
  const short=work.split(/ on |, /)[0]
  const label=t(short+' '+loc,works[short]+' '+loc.split(':').map(n=>heb(+n)).join(' '))
  return {label,url:x.urls[i]}
 })
 const instances={}
 const positions=c.views.map(x=>{
  const authorKey=x.authority
  const n=instances[authorKey]=(instances[authorKey]||0)+1
  const id=authorKey+(n===1?'':'-'+n)
  const scope=x.target==='shared_lamp'?t('Shared lamp','מנורה משותפת'):x.target==='extreme_intoxication'?t('Extreme intoxication','שכרות של לוט'):''
  const controls=x.terms.flatMap(expr=>expr.split('+').flatMap(group=>group.replace(/^!/,'').split('~')
   .map(key=>({i:keys.indexOf(key),neg:group.startsWith('!')})).filter(a=>a.i>=0)))
  const grounds=controls.map(({i,neg})=>neg?t('No','לא')+' · '+labels[i]:labels[i]).join(' · ')||t('Throughout this question','בכל תחום השאלה')
  const qualification=scope||({advice:t('Guidance','הנחיה'),scope:t('Scope','תחולה')})[x.status]
  return {id,authorKey,terms:x.terms,status:x.status,attribution:x.attribution,
   name:t(authors[authorKey],authorKey==='mb'?'משנה ברורה':x.name),
   basis:basis[x.attribution]+(qualification?' · '+qualification:''),
   force:scope?t('Separate question','שאלה נפרדת')+' · '+scope:force[x.status],grounds,
   conclusion:x.conclusion,answers:x.target==='question'&&x.status==='answer',target:x.target,
   result:x.conclusion==='-'&&x.status==='scope'?t('Custom explained','ביאור המנהג'):actions[x.conclusion],
   note:t(x.en,x.note),refs:refs(x),rows:c.rows,focus:controls.map(a=>a.i).filter(i=>i in marks)}
 })
 const parallels=questionParallels(c)
 function evaluate(v){
  const facts={...c.fixed}
  keys.forEach((key,i)=>{
   if(key==='בעלי בתים=2')facts['בעלי בתים']=v[i]?2:3
   else facts[key]=v[i]
  })
  const matches=expr=>ruleEngine.matches(expr,facts)===true
  const domain=c.triggers.some(matches)&&!c.exclude.some(matches)
  const text=s===339?t('Rema’s gloss','הגהת הרמ״א'):t('Shulchan Aruch','שולחן ערוך')
  const base={id:'base',name:text,basis:t('Base text','נוסח הסעיף'),action:actions['-'],
   force:force.open,grounds:question,note:t(...c.context),rows:c.sourceRows,focus:[],
   refs:[{label:cite({part:'oc',s,k}),url:sefaria('oc',s,k)}]}
  if(!domain){
   base.action=t('Outside the question','מחוץ לשאלה')
   base.force=t('Different case','מקרה אחר')
   base.note=t('This case falls outside the question tested here. The cited views concern the circumstances described in the worked example.',
    'המקרה מחוץ לתחום השאלה שנבדקה. העמדות המובאות עוסקות בנסיבות המתוארות בדוגמה.')
   if(s===83){
    base.rows=[1]
    base.action=t('Both houses designated','שני הבתים יועדו')
    base.note=t('The speaker adds “also”. The first clause gives both houses the same designation.',
     'הדובר הוסיף ״גם״. ברישא של הסעיף דין שני הבתים שווה.')
   }else if(s===15){
    base.rows=[2]
    base.action=t('Valid in the text','כשר בסעיף')
    base.note=t('A shred of wool remains attached. Repair before tying the fringes falls under an explicit ruling of validity.','נותר חיבור כלשהו בבגד צמר. תפירה לפני הטלת הציצית נכללת בהכשר המפורש בסעיף.')
   }
  }
  const readings=positions.map(a=>{
   const applies=domain&&a.terms.some(matches)
   return {...a,applies,action:applies?a.result:t('Outside this reading','מחוץ לתחום הקריאה')}
  })
  const answers=readings.filter(a=>a.applies&&a.answers)
  const summary=!domain?base.action:
   new Set(answers.map(a=>a.conclusion)).size>1?t('The readings disagree','הקריאות חלוקות'):
   answers.length?t('External reading','פירוש חיצוני')+' · '+answers[0].action:
   readings.some(a=>a.applies&&a.target==='shared_lamp')?t('A separate dispute over one lamp','מחלוקת נפרדת על מנורה אחת'):
   readings.some(a=>a.applies&&a.target==='extreme_intoxication')?t('A separate ruling for extreme intoxication','דין נפרד בשכרות של לוט'):
   t('The original question remains open','השאלה המקורית נותרה פתוחה')
  return {summary,voices:[base,...readings,...parallels]}
 }
 function toggle(v,i){
  const next=v.slice()
  next[i]=!next[i]
  const exclude=indices=>{
   if(next[i]&&indices.includes(i))for(const j of indices)if(j!==i)next[j]=false
  }
  if(address==='4.12')exclude([0,1])
  if(s===9){
   exclude([0,1])
   if(i===2&&next[2]){next[0]=true;next[1]=false}
   if(!next[0])next[2]=false
  }
  if(s===263){exclude([0,6]);exclude([1,2])}
  if(s===308)exclude([0,2,3])
  if(s===404)exclude([1,2])
  return next
 }
 const active=evaluate(example).voices.filter(a=>a.applies)
 const traceIds=active.filter(a=>a.answers||a.target!=='question').map(a=>a.id)
 return {id:'open-'+s+'-'+k,part:'oc',s,k,title:t(...c.title),question,exampleText:worked[address]||question,
  initial,example,labels,keys,marks,draw,evaluate,toggle,
  exampleLabel:t('Explore a worked case','עיון בדוגמה'),traceIds:traceIds.length?traceIds:active.slice(0,2).map(a=>a.id),
  context:v=>[question,...labels.filter((_,i)=>v[i])].join(' · ')}
}
