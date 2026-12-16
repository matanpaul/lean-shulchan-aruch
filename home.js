'use strict'

const projectRepo='https://github.com/matanpaul/lean-shulchan-aruch'
const companionSite='https://matanpaul.github.io/lean-israel-law/'
const companionRepo='https://github.com/matanpaul/lean-israel-law'

function homePage(start){
 const c=cases.courts
 const source=readPath(c.part,c.s,c.k)
 const paths=[
  ['book',t('Read the source','עיון במקור'),t('Browse all four volumes. Select a phrase to see the readings tied to it, with English alongside the Hebrew where available.','עיינו בארבעת חלקי השולחן ערוך. בחרו קטע כדי לראות את הקריאות הקשורות אליו ואת התרגום לאנגלית, כשישנו.'),source],
  ['play',t('Test a case','ניסוי במקרה אחד'),t('Move a person, change the height of a sukkah or count the lights on Hanukkah. Predict the result, then check it against the model.','העבירו אדם בין החצרות, שנו את גובה הסוכה או ספרו נרות חנוכה. נסו לצפות את התוצאה ואז בדקו אותה במודל.'),'play'],
  ['list',t('Compare commentators','השוואת מפרשים'),t('Keep the facts fixed. See where commentators disagree and where they reach the same conclusion for different reasons.','השאירו את העובדות קבועות. בדקו היכן המפרשים חולקים ומתי הם מגיעים לאותה מסקנה מטעמים שונים.'),'study']
 ]
 document.title=t('Shulchan Aruch Lab · A study in Lean 4','מעבדת שולחן ערוך · עיון בעזרת Lean 4')
 app.innerHTML=`<div class="home">
 <section class="home-hero">
  <div class="home-copy">
   <div class="micro">${t('The Shulchan Aruch in Lean 4','שולחן ערוך ב־Lean 4')}</div>
   <h1>${t('Ten people.<br>Two courtyards.<br><em>One minyan?</em>','עשרה אנשים.<br>שתי חצרות.<br><em>מניין אחד?</em>')}</h1>
   <p>${t('We turn readings of the Shulchan Aruch into rules that a computer can check. Change one fact and trace the result back to the words of the text.','אנחנו מנסחים קריאות בשולחן ערוך ככללים שמחשב יכול לבדוק. שנו פרט אחד במקרה וחזרו מן התוצאה אל מילות הסעיף.')}</p>
   <div class="home-actions"><a class="home-enter" href="${href('play')}">${t('Open playground','לניסויים')}${icon('arrow',19)}</a>
    <a href="${href(source)}">${icon('book',18)}${t('Read the passage','לעיון בסעיף')}</a></div>
  </div>
  <figure class="home-demo">
   <a class="incipit" href="${href(source)}">${cite(c)}</a>
   <p>${t('The small courtyard opens fully into the large one. Select a light to move one person across.','החצר הקטנה פתוחה במלואה לגדולה. בחרו נקודת אור כדי להעביר אדם לחצר השנייה.')}</p>
   <div dir="ltr" id="home-art"></div>
   <div class="home-split" dir="ltr">
    <button id="home-less" aria-label="${t('Move one person to the small courtyard','העברת אדם לחצר הקטנה')}">${icon('arrow',19)}</button>
    <div><strong id="home-large"></strong>${t('Large courtyard','חצר גדולה')}</div>
    <div><strong id="home-small"></strong>${t('Small courtyard','חצר קטנה')}</div>
    <button id="home-more" aria-label="${t('Move one person to the large courtyard','העברת אדם לחצר הגדולה')}">${icon('arrow',19)}</button>
   </div>
   <figcaption aria-live="polite" aria-atomic="true"></figcaption>
   <a id="home-case" class="home-case"></a>
  </figure>
 </section>
 <section class="home-method">
  <div><h2>${t('Why Lean?','למה Lean?')}</h2>
   <p>${t('Lean is a programming language and proof assistant. To test a reading, we have to specify the facts it needs and the conclusion it gives. Lean can then check a proof or show us a case where a claim fails.','Lean היא שפת תכנות ומערכת לבדיקת הוכחות. כדי לבחון קריאה עלינו לפרט אילו עובדות נדרשות ומה נובע מהן. כך אפשר לבדוק הוכחה או להציג מקרה שבו הטענה אינה מתקיימת.')}</p>
   <p>${t('In the courtyard passage, nine in the larger courtyard and one in the smaller count together. Five in each do not. The text mentions a majority. Does that cover six and four? The model of the explicit examples leaves that question open.','בסעיף החצרות, תשעה בגדולה ואחד בקטנה מצטרפים. חמישה בכל חצר אינם מצטרפים. הסעיף מזכיר רוב. האם הטעם חל גם על שישה וארבעה? המודל של הדוגמאות המפורשות משאיר את השאלה פתוחה.')}</p>
   <a href="${href('play/courts/5')}">${t('Try 6 in the large courtyard and 4 in the small one','נסו שישה בחצר הגדולה וארבעה בחצר הקטנה')}${icon('arrow',17)}</a>
  </div>
  <div><h2>${t('What we want to learn','מה אנחנו מבקשים לברר')}</h2>
   <p>${t('Which words support a rule? When do two readings yield different answers? What remains uncertain even when all the facts are known? Our goal is to make each of those questions easy to inspect and challenge.','על אילו מילים נשען כל כלל? מתי שתי קריאות מובילות לתוצאות שונות? מה נשאר בספק גם כשכל העובדות ידועות? המטרה היא לאפשר לכל קורא לבדוק את השאלות האלה ולהציע תיקונים.')}</p>
   <p>${t('We keep the printed text and its glosses separate from commentary and our own assumptions. A proof checks the consequences of those assumptions. Judging whether they express the text faithfully still takes a reader.','אנחנו מבחינים בין נוסח הדפוס וההגהות שבו לבין דברי המפרשים וההנחות שהוספנו. הוכחה בודקת מה נובע מן ההנחות. את נאמנותן למקור על הקוראים לבחון בעצמם.')}</p>
   <a class="home-remote" href="${projectRepo}" target="_blank" rel="noopener noreferrer">${t('Inspect the project on GitHub','לקוד ולמקורות ב־GitHub')}${icon('open',16)}</a>
  </div>
 </section>
 <section class="home-paths">${paths.map(([symbol,heading,text,path])=>`<a href="${href(path)}"><div>${icon(symbol,23)}${icon('arrow',18)}</div><h2>${heading}</h2><p>${text}</p></a>`).join('')}</section>
 <section class="home-companion"><div><div class="micro">${t('Companion project','מיזם מקביל')}</div><h2 lang="en" dir="ltr">Lean Israel Law</h2></div>
 <div><p>${t('How would a proposed amendment change an Israeli law? Lean Israel Law connects legislation, citations and proposed changes. Both projects let you follow a formal claim back to a particular passage and examine the assumptions behind it.','איך תשנה הצעת תיקון את החוק בישראל? מיזם Lean Israel Law מקשר בין דברי חקיקה, הפניות והצעות לשינוי החוק. בשני המיזמים אפשר לחזור מטענה פורמלית לסעיף מסוים ולבחון את ההנחות שביסודה.')}</p>
 <div class="home-actions">${external(companionSite,t('Explore Israeli legislation','לעיון בחקיקה הישראלית'))}${external(companionRepo,t('Source on GitHub','קוד המקור ב־GitHub'))}</div></div></section>
 </div>`
 function show(n,commit){
  const state=c.states[n-1]
  if(!state)return
  const row=state.matches[0]
  if(commit){
   route='home/'+n
   history.replaceState(null,'',href(route))
   chrome()
  }
  $('#home-art').innerHTML=guidedDrawing('courts',[n])
  const art=$('#home-art svg')
  bindObjectPreview(art,'[data-n]',hit=>{
   const next=+hit.dataset.n
   const anchor=hit.classList.contains('brass-mark')?hit:art.querySelector('.brass-mark[data-n="'+next+'"]')
   const change=next<n?t('Move to the small courtyard','מעבר לחצר הקטנה'):t('Move to the large courtyard','מעבר לחצר הגדולה')
   return {key:String(next),anchor,html:transitionText(change,n+' / '+(10-n),next+' / '+(10-next),false),apply:()=>show(next,true)}
  },item=>{
   for(const el of art.querySelectorAll('[data-n]'))el.classList.toggle('lit',el.dataset.n===item?.key)
  })
  $('#home-large').textContent=n
  $('#home-small').textContent=10-n
  $('#home-less').disabled=n===1
  $('#home-more').disabled=n===9
  $('#home-less').onclick=()=>show(n-1,true)
  $('#home-more').onclick=()=>show(n+1,true)
  const outcome=row==null?t('No matching example','אין דוגמה מתאימה'):
   t(english[c.page.rows[row].outcome],c.page.rows[row].outcome)
  $('.home-demo figcaption').innerHTML=`<span class="sr-only">${n} / ${10-n}</span>${esc(outcome)}`
  $('#home-case').href=href('play/courts/'+(n-1))
  $('#home-case').innerHTML=t('Explore this arrangement','בדקו את החלוקה הזאת')+icon('arrow',16)
 }
 show(start,false)
}
