'use strict'
const studyCatalog=new Map()
function studyList(){
 if(studyCatalog.has(lang))return studyCatalog.get(lang)
 const lamp=lampStudy(),sukkah=sukkahStudy(),wash=washStudy()
 const pairs=comparisons.map(ocPairedStudy)
 const pair=pairs.find(d=>d.comparison==='276-1-1-4')
 // Preserve the original study URLs while adding the other tests at each address.
 lamp.comparison=pair.comparison
 for(const d of [lamp,sukkah,wash]){
  const evaluate=d.evaluate
  d.evaluate=v=>{
   const result=evaluate(v)
   const extra=d===wash?washParallels():d===lamp?pair.evaluate(v).voices.filter(a=>a.kind):ocNotes(640,1,[1,2,3])
   return {...result,voices:[...result.voices,...extra]}
  }
 }
 const studies=[lamp,sukkah,wash,...pairs.filter(d=>d!==pair),...ocSupplements(),...externalStudies(),...ydStudies(),...bookStudies()]
 const members=new Map()
 for(const d of studies){
  const key=[d.part,d.s,d.k].join('/')
  if(!members.has(key))members.set(key,[])
  d.siblings=members.get(key)
  d.siblings.push(d)
  d.topic=d===lamp?t('Different conclusions','מחלוקת למעשה'):
   d===sukkah?t('Different grounds','טעמים שונים'):
   d===wash||d.part==='eh'||d.id.startsWith('open-')?t('Open question','שאלה פתוחה'):
   d.id.startsWith('note-')?t('Text & commentary','נוסח ופירוש'):
   d.id.endsWith('-gap')?t('Coverage gap','פער במודל'):t('Compare readings','השוואת קריאות')
 }
 studyCatalog.set(lang,studies)
 return studies
}
function studyById(id){return studyList().find(d=>d.id===id)}
function passageStudy(p,s,k,id){
 const first=studyList().find(d=>d.part===p&&d.s===s&&d.k===k)
 return first?.siblings.find(d=>d.id===id)||first
}
function studyPicker(d,state,reader){
 if(d.siblings.length===1)return ''
 return `<label class="study-picker">${t('Cases in this passage','מקרים בסעיף זה')} · ${d.siblings.length}
 <select data-sibling>${d.siblings.map(other=>{
  const st=d===other?state:studyState(other,...(studyPositions.get(other.id)||[]))
  const path=reader?marginPath(other,st):studyPath(other,st)
  return `<option value="${href(path)}" ${d===other?'selected':''}>${esc(other.title)}</option>`
 }).join('')}</select></label>`
}
function bindStudyPicker(){
 for(const sel of app.querySelectorAll('[data-sibling]'))sel.onchange=()=>location.hash=sel.value
}
function comparisonStudyLink(c,facts){
 const d=studyList().find(x=>x.comparison===c.id)
 if(!d)return ''
 const bits=studyBits(d.initial.map((value,i)=>i<Object.keys(c.labels).length?facts[Object.keys(c.labels)[i]]:value))
 return `<a class="open study-jump" href="${href('study/'+d.id+'/'+bits+'/all')}">${icon('book',17)}${t('Compare the commentators','השוואת המפרשים')}</a>`
}
function studyArt(d,v,compact=false){
 const marks=compact?'':Object.entries(d.pins?.(v)||d.marks).map(([i,xy])=>brassMark(xy,`data-hot="${i}"`)).join('')
 return engravedPlate(d.id,d.title,d.draw(v),v,i=>d.labels[i],marks,compact)
}
function indexedVoices(d){
 return d.evaluate(d.initial).voices.filter(a=>a.id!=='base'&&(!a.kind||a.kind==='note'))
}
function commentatorIndex(studies){
 const people=new Map()
 for(const d of studies){
  for(const a of indexedVoices(d)){
   const name=a.name
   if(!people.has(name))people.set(name,new Map())
   const group=people.get(name)
   if(group.has(d.id))continue
   const state=studyState(d,studyBits(d.initial),a.id)
   group.set(d.id,`<a href="${href(marginPath(d,state))}">${cite(d,true)} · ${esc(d.title)}</a>`)
  }
 }
 return `<details class="study-index"><summary>${icon('book',18)}${t('Read by commentator','עיון לפי מפרש')}</summary>
 <div class="study-people">${[...people].sort(([a],[b])=>a.localeCompare(b,lang)).map(([name,links])=>`<details><summary>${esc(name)} <bdi>${links.size}</bdi></summary>${[...links.values()].join('')}</details>`).join('')}</div></details>`
}
function studyGallery(){
 const studies=studyList(),saved=history.state
 const part=location.hash.split('/')[2]
 const parts=[...new Set(studies.map(d=>d.part))]
 let volume=parts.includes(part)?part:''
 const filters=['',...parts].map(p=>`<button data-book="${p}" aria-pressed="${p===volume}">${p?book(p):t('All','הכול')} <bdi>${studies.filter(d=>!p||p===d.part).length}</bdi></button>`).join('')
 const catalog=studies.map(d=>({
  d,words:normal([d.title,d.question,cite(d),cite(d,true),d.s+':'+d.k,...indexedVoices(d).map(a=>a.name)].join(' ')),
  state:studyState(d,...(studyPositions.get(d.id)||[]))
 }))
 document.title=t('Commentators · Shulchan Aruch Lab','מפרשים · מעבדת שולחן ערוך')
 app.innerHTML=`<section class="gallery studies">${reviewNav(volume,true)}
 <div class="gallery-head"><div><h1>${t('Commentators','מפרשים')}</h1>
 <p>${t('Choose a case to compare readings of the same facts.','בחרו מקרה להשוואת פירושים על סמך אותם הנתונים.')}</p></div>
 <div class="volumes">${filters}</div></div>
 <div class="study-search"><label>${icon('search',19)}<input type="search" id="study-search" dir="auto" aria-label="${t('Search studies','חיפוש בעיונים')}" placeholder="${t('Case, commentator or citation','מקרה, מפרש או מראה מקום')}"></label><span id="study-count" role="status"></span></div>
 <div id="catalog-authors"></div>
 <div class="plates"></div>
 <p class="study-credit">${t('Bilingual study summaries by the project. Citations link to Sefaria, Wikisource and the other editions used.','תמציות לימוד בשתי שפות מאת המיזם. מראי המקום מקשרים לספריא, לוויקיטקסט ולמהדורות נוספות.')}</p></section>`
 const input=$('#study-search')
 input.value=saved?.search||''
 const observer=new IntersectionObserver(entries=>{
  for(const e of entries)if(e.isIntersecting){
   const el=e.target
   if(el.isConnected)el.paint(false)
   observer.unobserve(el)
  }
 },{rootMargin:'520px'})
 function paint(){
  observer.disconnect()
  const terms=normal(input.value).split(' ')
  const matches=catalog.filter(({d,words})=>(!volume||d.part===volume)&&terms.every(q=>words.includes(q)))
  $('#study-count').textContent=matches.length+' '+t(matches.length===1?'study':'studies','עיונים')
  $('#catalog-authors').innerHTML=matches.length?commentatorIndex(matches.map(m=>m.d)):''
  $('.plates').innerHTML=matches.map(({d,state},i)=>`<a class="plate" data-study="${d.id}" href="${href(studyPath(d,state))}">
   <span class="plate-art" dir="ltr" aria-hidden="true"></span><span class="plate-no" aria-hidden="true">${String(i+1).padStart(2,'0')}</span>
   <div class="plate-caption"><div><small class="micro">${d.topic}</small><h2>${esc(d.title)}</h2><span>${cite(d)}</span></div>${icon('arrow',22)}</div></a>`).join('')||`<p>${t('No studies match this search.','לא נמצאו עיונים מתאימים.')}</p>`
  app.querySelectorAll('[data-study]').forEach((a,i)=>{
   const {d,state:{v}}=matches[i],art=a.querySelector('.plate-art')
   a.paint=on=>{art.innerHTML=studyArt(d,on?studyToggle(d,v,+Object.keys(d.marks)[0]):v,true)}
   const preview=on=>{if(!matchMedia('(prefers-reduced-motion: reduce)').matches)a.paint(on)}
   if(i<6)a.paint(false)
   else observer.observe(a)
   a.onpointerenter=e=>{if(e.pointerType==='mouse')preview(true)}
   a.onfocus=()=>{if(a.matches(':focus-visible'))preview(true)}
   a.onblur=a.onpointerleave=()=>preview(false)
   a.onclick=()=>history.replaceState({study:d.id,search:input.value},'')
  })
 }
 function setRoute(){
  route='study'+(volume?'/'+volume:'')
  history.replaceState({search:input.value},'',href(route))
  chrome()
 }
 app.querySelectorAll('[data-book]').forEach(b=>b.onclick=()=>{
  volume=b.dataset.book
  app.querySelectorAll('[data-book]').forEach(e=>e.setAttribute('aria-pressed',e===b))
  setRoute()
  paint()
 })
 input.oninput=()=>{history.replaceState({search:input.value},'');paint()}
 if(volume)setRoute()
 paint()
 const chosen=Array.from(app.querySelectorAll('[data-study]')).find(a=>a.dataset.study===saved?.study)
 if(chosen){chosen.focus({preventScroll:true});chosen.scrollIntoView({block:'nearest'})}
}

// Each switch varies a single premise. Rows identify the source of the
// question, not a ruling attributed to a later commentator.
function bookStudies(){
 const outside=t('Outside this test','מחוץ לבדיקה')
 const study=(part,review,title,question,label,contexts,draw,readings)=>{
  const [s,k,a,b]=review.split('-').map(Number)
  const context=([v])=>contexts[+v]
  const sources=books[part].diagrams[review]
  const evaluate=([v])=>{
   const voices=readings(v).map(([id,name,action,grounds,note,rows])=>{
    const refs=id==='base'?[{label:cite({part,s,k}),url:sefaria(part,s,k,lang)}]:
     sources[id].map(r=>({url:r.url,edition:r.edition,responsum:r.category==='Responsa',
      label:t(r.ref,(r.ref.startsWith('Bava Kamma')?'בבא קמא':r.ref.startsWith('Beit Shmuel')?'בית שמואל':
       r.ref.startsWith('Chelkat Mechokek')?'חלקת מחוקק':r.ref.startsWith("Be'er")?'באר הגולה':
       r.ref.startsWith("Me'irat")?'סמ״ע':name)+' · '+r.ref.split(' ').at(-1))}))
    return {id,name,action,grounds,note,refs,rows:rows||[a,b],focus:[0],applies:action!==outside,
     basis:id==='base'?t('Source question','שאלת הסעיף'):t('Scope of the reading','תחום הפירוש')}
   })
   return {voices,summary:context([v])}
  }
  return {id:part+'-'+review,part,s,k,review,title,question,labels:[label],initial:[false],example:[true],
   exampleLabel:t('Test the other case','בדיקת המקרה השני'),exampleText:question,context,
   traceIds:Object.keys(sources),marks:{0:[400,341]},draw:([v])=>hot(0,draw(v)+hitBox(107,53,586,300)),evaluate}
 }
 const source=t('Shulchan Aruch','שולחן ערוך')
 const track=v=>traced('M250 305H550',patina,2)+rosette(v?550:250,305,14)
 const ringArt=v=>ring(400,174,109,'url(#metal)','none',20)+ring(400,174,121,pale)+
  repeat(36,i=>turn(i*10,traced('M400 57v15',brass,2),400,174))+
  turn(v?5:140,traced('M400 108V174L439 193',pale,5),400,174)+rosette(400,174,13)+track(v)
 const trustArt=v=>repeat(2,i=>engrave(238+324*i,183,
  traced('M-105 82V-39Q0 -136 105 -39V82Z',brass,2,'url(#shade)')+
  traced('M-105 -39H105M-85 -39V82M85 -39V82M-105 -20H105M-105 63H105',brass,2)+rosette(0,-21,16)+
  (i===+v?repeat(5,j=>ring(-50+j*24,31,20,pale,'url(#metal)')):'')))+track(v)
 const monthArt=v=>ring(400,169,112,patina)+repeat(30,i=>turn(i*12,ring(400,57,8,brass,'url(#metal)'),400,169))+
  lettering(400,165,'30',72)+lettering(400,222,v?'✓':'?',48)+track(v)
 const pitArt=v=>traced('M80 109H195L255 275H545L605 109H720M479 109L451 275',brass,3)+
  traced('M479 109L451 275H545L605 109Z',patina,1,'url(#hatch)')+
  engrave(v?527:267,58,ring(0,0,24,pale,'url(#metal)')+traced('M0 35v105m-14 -14l14 14 14 -14',pale,4))+
  repeat(3,i=>engrave(351+i*35,161,traced('M0 0q-22 21 0 42t0 42',patina,2)))+track(v)
 return [
 study('eh','50-1-1-4',t('A defect discovered','מום שהתגלה'),
  t('No condition was stipulated. Did the groom object immediately on learning of the defect?','לא התנו מראש. האם החתן מחה מיד כששמע על המום?'),
  t('Immediate objection','מחאה מידית'),[t('Silence, then objection','שתיקה ואחריה מחאה'),t('Objection at discovery','מחאה בשעת הגילוי')],ringArt,v=>[
   ['base',source,v?t('Examine the doubt','בירור הספק'):t('Ordinary rule','הדין הרגיל'),
    t('Separate the gift from the exception.','יש להבחין בין המתנה לחריג.'),
    t('The seif mentions doubtful betrothal separately.','הסעיף מזכיר קידושי ספק בנפרד.'),[v?4:1]],
   ['defect_notice',t('Chelkat Mechokek and Beit Shmuel','חלקת מחוקק ובית שמואל'),v?t('Doubtful betrothal','קידושי ספק'):t('Definite betrothal','קידושי ודאי'),
    t('The timing of the objection matters.','מועד המחאה קובע.'),
    t('An objection only after initial silence does not create this doubt.','מחאה לאחר שתיקה תחילה אינה יוצרת ספק זה.')],
   ['sofer',t('Chatam Sofer','חתם סופר'),v?t('Check who must prove the claim','בירור נטל הראיה'):outside,
    t('Money and the need for a get are separate questions.','דין הממון והצורך בגט נידונים בנפרד.'),
    t('Recovery depends on who bears the burden and whether it was met.','ההשבה תלויה בזהות הנושא בנטל הראיה ובשאלה אם עמד בו.'),[4]],
   ['haflaah',t('Haflaah','הפלאה'),v?t('Objection to return','קושי בהשבה'):outside,
    t('He ties retention to the requirement of a get.','הוא קושר את אי ההשבה לצורך בגט.'),
    t('His reading challenges the proof from defects where a get is required.','לשיטתו יש קושי בראיה ממומים כשצריך גט.'),[4]]
 ]),
 study('eh','118-19-14-15',t('The trustee’s hands','בידי השליש'),
  t('The daughter converted during her lifetime. Did a trustee already hold the dowry for the couple?','הבת המירה את דתה בחייה. האם השליש כבר החזיק בנדוניה עבור הזוג?'),
  t('The couple bears the gain and loss','הרווח וההפסד לזוג'),
  [t('Payment due later with no present right','תשלום עתידי ללא זכות כעת'),t('Held for the couple','מוחזק בעבור בני הזוג')],trustArt,v=>[
   ['base',t('Rema','רמ״א'),v?t('Further deliberation','יש להתיישב בדבר'):t('First examine collection','תחילה לברר גבייה'),
    t('Distinguish collecting a debt from reclaiming a dowry.','יש להבחין בין גביית חוב להשבת נדוניה.'),
    t('The conversion clause is qualified. Death is a different event.','דין ההמרה מסויג. מיתה היא מאורע אחר.'),[15]],
   ['trustee',t('Maharil','מהרי״ל'),v?t('May count as received','עשוי להיחשב כגבוי'):t('Still unpaid','עדיין לא נגבה'),
    t('Whose interests does the trustee represent?','לטובת מי פועל השליש?'),
    t('His case concerns death. Applying its custody distinction here is an analogy.','המקרה שלו עוסק במיתה. החלת ההבחנה בעניין השליש כאן היא היקש.')],
   ['case',t('Terumat HaDeshen','תרומת הדשן'),t('No definitive ruling','אין הכרעה מוחלטת'),
    t('Section 267 considers a bearer instrument paid after conversion.','סימן רסז דן בשטר למוכ״ז שנפרע לאחר ההמרה.'),
    t('The author warns against reliance. The two printed readings of the father’s distress are documented separately.','המחבר מזהיר מפני הסתמכות. שני הנוסחים בדבר עגמת נפש האב מתועדים בנפרד.'),[15]]
 ]),
 study('eh','164-6-1-6',t('Thirty days of survival','שהיית שלושים יום'),
  t('Assume a definite eighth-month birth and thirty days of survival. Were the signs verified as incomplete?','בן שמונה ודאי שהתקיים שלושים יום. האם נבדקו הסימנים ונמצאו חסרים?'),
  t('Incomplete signs verified','חסרון הסימנים הוכח'),
  [t('Signs unexamined','הסימנים לא נבדקו'),t('Incomplete signs established','הוכח חסרון הסימנים')],monthArt,v=>[
   ['base',source,v?t('Compare status','השוואת המעמד'):t('Evidence missing','חסרה ראיה'),
    t('The opening and closing clauses raise a scope question.','שאלת התחולה נוגעת לרישא ולסיפא.'),
    t('This experiment isolates status. A get and halitzah require separate analysis.','הניסוי מבודד את שאלת המעמד. גט וחליצה טעונים דיון נפרד.')],
   ['tashbetz242',t('Tashbetz','תשב״ץ'),v?t('Viable','ודאי ילוד'):outside,
    t('Thirty days suffice even with missing signs.','שהייה מועילה גם בחסרון סימנים.'),
    t('This test isolates the explicit interpretation in III 242. The actual evidence in the question differs.','הבדיקה מבודדת את הפירוש המפורש בחלק ג רמב. נתוני השאלה שונים.'),[6]],
   ['meir',t('Beit Meir','בית מאיר'),v?t('Doubt remains','עדיין ספק'):outside,
    t('He also requires completed signs in this case.','כאן הוא מצריך גם גמר סימנים.'),
    t('Failure to establish viability alone leaves the other conclusion unproven.','אי הוכחת חיות לבדה אינה מוכיחה את המסקנה ההפוכה.')],
   ['bach156',t('Bach on Tosafot','ב״ח בדעת התוספות'),v?t('Definite nefel','נפל ודאי'):outside,
    t('Survival cannot change this classification on that reading.','לפי קריאה זו שהייה אינה מוציאה ממעמד זה.'),
    t('Bach distinguishes this reading from his account of Rambam. The unexamined case is outside this test.','הב״ח מבחין בין פירוש זה להסברו ברמב״ם. העדר בדיקה אינו נבדק כאן.'),[1]]
 ]),
 study('cm','410-16-1-5',t('The widened pit','הרחבת הבור'),
  t('An ox dies from the air in a pit. Which side did it fall from?','שור מת מהבל הבור. מאיזה צד נפל?'),
  t('Fall from the widened side','נפל מצד ההרחבה'),
  [t('The original side','הצד המקורי'),t('The widened side','צד ההרחבה')],pitArt,v=>[
   ['base',source,v?t('Two clauses to compare','שתי לשונות להשוואה'):t('Exemption for the second digger','פטור למרחיב'),
    t('Widening reduces the harmful air but brings the pit closer.','ההרחבה ממעטת את ההבל ומקרבת את הנזק.'),
    t('The two clauses are compared before imposing a priority.','משווים את שתי הלשונות לפני קביעת סדר עדיפות.'),v?[1,5]:[1]],
   ['combined',t('Sema and Be’er HaGolah','סמ״ע ובאר הגולה'),v?t('Second digger liable','המרחיב חייב'):t('Second digger exempt','המרחיב פטור'),
    t('First attribute the fall to a side.','תחילה מייחסים את הנפילה לצד מסוים.'),
    t('A fall from the new side can impose liability even where the air caused death.','נפילה מצד ההרחבה עשויה לחייב גם במיתת הבל.')],
   ['side',t('Gra on the alternative view','הגר״א בדעת היש אומרים'),v?t('Second digger liable','המרחיב חייב'):t('Second digger exempt','המרחיב פטור'),
    t('This view uses the side of the fall throughout.','לשיטה זו צד הנפילה קובע בכל המקרים.'),
    t('The views agree on these facts. A death from impact raises another question.','בנתונים אלה הדעות מסכימות. מיתה מחבטה מעוררת שאלה נוספת.')]
 ])]
}
