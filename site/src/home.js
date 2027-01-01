'use strict'

const projectRepo='https://github.com/matanpaul/lean-shulchan-aruch'
const companionSite='https://matanpaul.github.io/lean-israel-law/'
const companionRepo='https://github.com/matanpaul/lean-israel-law'

const homeRoute=(n,compare)=>compare?'home/'+n+'/readings':n===9?'home':'home/'+n
function homePage(start,compare=false){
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
   <div class="court-actions">
    <button id="home-compare" aria-controls="home-readings"></button>
    <a id="home-case" class="home-case"></a>
   </div>
   <div id="home-readings" hidden></div>
  </figure>
 </section>
 <a class="trace-invite" href="${href('trace')}">
  <span class="micro">${t('Discoveries','תגליות')} · ${library.meta.traces.length}</span>
  <div><h2>${t('From the Tanakh to the Shulchan Aruch','מהתנ״ך לשולחן ערוך')}</h2>
  <p>${t('What connects Jethro’s judges to the ten scouts? Follow '+library.meta.traces.length+' questions through the sources and test the connections in Lean.','מה הקשר בין דייני יתרו לעשרת המרגלים? עקבו אחרי '+library.meta.traces.length+' שאלות במקורות ובדקו את הקשרים בעזרת Lean.')}</p></div>
  ${icon('arrow',26)}
 </a>
 <a class="trace-invite mk-invite" href="${href('machloket')}">
  <span class="micro">${t('Machloket Engine','מנוע המחלוקות')} · ${library.meta.machloket.length}</span>
  <div><h2>${t('Which fact makes the readings diverge?','איזה פרט יוצר את המחלוקת?')}</h2>
  <p>${t('Change one fact at a time. Compare the answers and read the passages behind them.','שנו פרט אחד בכל פעם. השוו בין התוצאות ועיינו במקורות לכל דעה.')}</p></div>
  ${icon('arrow',26)}
 </a>
 <a class="trace-invite cb-invite" href="${href('cross')}">
  <span class="micro">${t('Across books','בין החלקים')} · ${library.meta.cross.count}</span>
  <div><h2>${t('When must intent be spoken?','מתי צריך לבטא את הכוונה?')}</h2>
  <p>${t('Compare a fast, a vow, a betrothal and a sale. Test the same question in all four books.','השוו תענית, נדר, קידושין ומכר. בדקו אותה שאלה בכל ארבעת החלקים.')}</p></div>
  ${icon('arrow',26)}
 </a>
 <a class="trace-invite dp-invite" href="${href('dependencies')}">
  <span class="micro">${t('Dependency graph','מפת התלויות')} · ${library.meta.dependencies}</span>
  <div><h2>${t('Which conclusions depend on one principle?','אילו מסקנות תלויות בעיקרון אחד?')}</h2>
  <p>${t('Change a rule while holding the facts fixed. Follow the effect through all four books.','שנו כלל בלי לשנות את העובדות ועקבו אחרי התוצאות בארבעת החלקים.')}</p></div>
  ${icon('arrow',26)}
 </a>
 <section class="book-shelf" aria-label="${t('Explore by book','עיון לפי חלק')}">
  ${['oc','yd','eh','cm'].map(p=>`<article>
   <a href="${href(readPath(p,1,1))}"><h2>${book(p)}</h2><small>${books[p].count.toLocaleString('en')} ${t('passages','סעיפים')}</small></a>
   <a href="${href(galleryPath(p))}">${t('Guided cases','ניסויים מודרכים')}</a>
   <a href="${href('beyond/illustrated/'+p)}">${t('Beyond the Example','מעבר לדוגמה')}</a>
   <a href="${href('study/'+p)}">${t('Commentators','מפרשים')} ${icon('arrow',15)}</a>
   ${books[p].pairs?`<a href="${href('compare/'+p)}">${t('Compare readings','השוואת קריאות')} · ${books[p].pairs}</a>`:''}
  </article>`).join('')}
 </section>
 ${homeResearch()}
 ${homeCommunity()}
 <section class="home-method">
  <div><h2>${t('Why Lean?','למה Lean?')}</h2>
   <p>${t('Lean is a programming language and proof assistant. To test a reading, we have to specify the facts it needs and the conclusion it gives. Lean can then check a proof or show us a case where a claim fails.','Lean היא שפת תכנות ומערכת לבדיקת הוכחות. כדי לבחון קריאה עלינו לפרט אילו עובדות נדרשות ומה נובע מהן. כך אפשר לבדוק הוכחה או להציג מקרה שבו הטענה אינה מתקיימת.')}</p>
   <p>${t('Does a majority in the larger courtyard suffice, or can only one person stand in the smaller one? Both readings fit all three examples in the passage. Move one person from an even split to the larger courtyard. With six on one side and four on the other, the readings part ways.','האם די ברוב בחצר הגדולה, או שרק אדם אחד יכול לעמוד בקטנה? שתי הקריאות מתאימות לשלוש הדוגמאות שבסעיף. התחילו בחמישה בכל חצר והעבירו אדם אחד לחצר הגדולה. כשיש שישה בגדולה וארבעה בקטנה, הקריאות חלוקות.')}</p>
   <a href="${href('play/courts/5/readings')}">${t('Compare 6 in the large courtyard and 4 in the small one','השוו בין הקריאות כששישה בחצר הגדולה וארבעה בקטנה')}${icon('arrow',17)}</a>
   ${courtCredit()}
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
  if(commit){
   route=homeRoute(n,compare)
   history.replaceState(null,'',href(route))
   chrome()
  }
  $('#home-art').innerHTML=guidedDrawing('courts',[n])
  const art=$('#home-art svg')
  bindObjectPreview(art,'[data-n]',hit=>{
   const next=+hit.dataset.n
   const anchor=hit.classList.contains('brass-mark')?hit:art.querySelector('.brass-mark[data-n="'+next+'"]')
   const change=next<n?t('Move to the small courtyard','מעבר לחצר הקטנה'):t('Move to the large courtyard','מעבר לחצר הגדולה')
   return {key:String(next),anchor,html:transitionText(change,n+' / '+(10-n),next+' / '+(10-next),false,compare?courtPreview(c.states[next-1]):''),apply:()=>show(next,true)}
  },item=>{
   for(const el of art.querySelectorAll('[data-n]'))el.classList.toggle('lit',el.dataset.n===item?.key)
  })
  $('#home-large').textContent=n
  $('#home-small').textContent=10-n
  $('#home-less').disabled=n===1
  $('#home-more').disabled=n===9
  $('#home-less').onclick=()=>show(n-1,true)
  $('#home-more').onclick=()=>show(n+1,true)
  const toggle=$('#home-compare')
  toggle.setAttribute('aria-expanded',String(compare))
  toggle.innerHTML=icon('list',17)+(compare?t('Hide comparison','הסתרת ההשוואה'):t('Compare readings','השוואת קריאות'))
  toggle.onclick=()=>{
   compare=!compare
   show(n,true)
   if(compare)$('#home-readings').scrollIntoView({block:'nearest'})
  }
  const readings=$('#home-readings')
  $('.home-method .court-credit').hidden=compare
  readings.hidden=!compare
  readings.innerHTML=compare?courtRows(state)+courtCredit():''
  $('.home-demo figcaption').innerHTML=`<span class="sr-only"><bdi>${n} / ${10-n}</bdi> </span><span class="court-label">${t('Printed examples','הדוגמאות בסעיף')}</span>${courtPrinted(state)}${compare?'<span class="sr-only"> · '+courtPreview(state)+'</span>':''}`
  $('#home-case').href=href(guidedPath('courts',n-1,compare))
  $('#home-case').innerHTML=(compare?t('Explore the sources','למקורות ההשוואה'):t('Explore this split','בדקו את החלוקה'))+icon('arrow',16)
 }
 show(start,false)
 updateHomeCommunity()
}

function homeResearch(){
 const total=library.meta.beyond.length
 const differing=research.counts.disagreements
 const groups=research.keys.filter(key=>key!=='disagreements'&&research.counts[key])
 return `<section class="home-research" aria-labelledby="home-research-title">
  <div class="micro">${t('Beyond the Example','מעבר לדוגמה')}</div>
  <div class="home-community-head">
   <h2 id="home-research-title">${t('Research findings','ממצאי המחקר')}</h2>
   <a href="${href('beyond/ahs')}">${t(`Arukh HaShulchan · ${total} questions`,`ערוך השולחן · ${total} שאלות`)}${icon('arrow',18)}</a>
  </div>
  <p>${t('We checked each question against Arukh HaShulchan and other sources. How closely do they address the proposed change?', 'בדקנו כל שאלה מול ערוך השולחן ומקורות נוספים. עד כמה המקורות מתייחסים לשינוי שהצענו בדוגמה?')}</p>
  <div class="home-findings">
   ${groups.map(key=>{
    const count=research.counts[key],overlap=research.overlap[key]
    const marks=Array.from({length:count},(_,i)=>i<overlap?'<i class="home-diamond"></i>':'<i></i>').join('')
    return `<a href="${href('beyond/research-'+key)}">
     <span class="home-figures">
      <bdi>${count}</bdi><span class="home-marks" aria-hidden="true">${marks}</span>${icon('arrow',19)}
     </span>
     <h3>${esc(research.label(key))}</h3>
     <p>${esc(research.description(key))}</p>
     <small><i class="home-diamond" aria-hidden="true"></i>${t(`Differing views in ${overlap} of these`,`ב־${overlap} מהן מצאנו דעות שונות`)}</small>
    </a>`
   }).join('')}
   <a href="${href('beyond/focus')}">
    <span class="home-figures"><bdi>5</bdi>${icon('arrow',19)}</span>
    <h3>${t('Five questions revisited','חמש שאלות בעיון חוזר')}</h3>
    <p>${t('Explore the pool, stain, mikvaot, doorway and ladder with additional responsa and scans of HeAtid.','עיינו בתשובות נוספות בסוגיות הבריכה, הכתם, המקוואות, הפתח והסולם ובסריקות ערוך השולחן העתיד.')}</p>
    <small>${t('Included in the findings','כלולות בממצאים')}</small>
   </a>
  </div>
  <a class="home-disagreements" href="${href('beyond/research-disagreements')}">
   <bdi>${differing}</bdi>
   <div><h3>${esc(research.label('disagreements'))}</h3>
    <p>${t('These questions are already included in the totals.','שאלות אלו כבר נכללות בסיכום.')} ${esc(research.description('disagreements'))}</p>
   </div>
   ${icon('arrow',19)}
  </a>
 </section>`
}

function homeCommunity(){
 return `<section class="home-community" aria-labelledby="home-community-title">
  <div class="micro">GitHub</div>
  <div class="home-community-head">
   <h2 id="home-community-title">${t('Community activity','פעילות הקהילה')}</h2>
   <a href="${href('beyond/open')}">${t('Help find sources','עזרו למצוא מקורות')}${icon('arrow',18)}</a>
  </div>
  <p>${t('Only questions with a linked GitHub discussion count here. Each status tracks the review of a community contribution.','כאן נספרות רק שאלות שיש להן דיון מקושר ב־GitHub. כל תווית מציינת באיזה שלב נמצאת בדיקת ההצעה של חברי הקהילה.')}</p>
  <div class="home-tally">
   ${community.keys.map(key=>`<a href="${href('beyond/community-'+key)}" title="${esc(community.description(key))}">
    ${community.badge(key)}<bdi id="home-count-${key}">—</bdi>${icon('arrow',15)}
   </a>`).join('')}
  </div>
  <div class="home-community-head">
   <h3 id="home-activity-title">${t('Recent discussions','דיונים אחרונים')}</h3>
   <div class="home-sync"><span id="home-sync-status" role="status"></span>
    <button id="home-refresh" type="button" aria-controls="home-activity">${icon('reset',16)}${t('Refresh','רענון')}</button>
   </div>
  </div>
  <ol id="home-activity" aria-labelledby="home-activity-title"></ol>
  <div class="home-issue-all">${icon('github',17)}${external(projectRepo+'/issues?q=is%3Aissue+sort%3Aupdated-desc',t('All issues on GitHub','כל הדיונים ב־GitHub'))}</div>
 </section>`
}

function homeReply(item,reply){
 const date=new Date(reply.updated).toLocaleString(lang,{dateStyle:'medium',timeStyle:'short'})
 const action=reply.edited?t('Edited reply by','תגובה שעודכנה על ידי'):t('Reply by','תגובה מאת')
 return `<a href="${item.url}#issuecomment-${reply.id}" id="home-reply-${reply.id}" target="_blank" rel="noopener noreferrer">
  <span>${action} <bdi dir="ltr">@${esc(reply.author)}</bdi></span>
  <time datetime="${esc(reply.updated)}">${esc(date)}</time>${icon('open',13)}
 </a>`
}

function homeActivityRow(item){
 const [part,s,k]=item.id.split('-')
 const ref=cite({part,s:+s,k:+k},true)
 const title=beyond.plates()[item.id]?.[0]||ref
 const comments=item.comments===1?t('1 comment','תגובה אחת'):t(item.comments+' comments',item.comments+' תגובות')
 const date=new Date(item.updated).toLocaleString(lang,{dateStyle:'medium',timeStyle:'short'})
 return `<li>
  <div>
   <a class="home-topic" id="home-case-${item.number}" href="${href('beyond/'+item.id+'/1')}">${esc(title)} <small>${esc(ref)}</small></a>
   <div class="home-issue-meta">
    ${item.author?`<span>${t('Opened by','הדיון נפתח על ידי')} <bdi dir="ltr">@${esc(item.author)}</bdi></span>`:''}
    <span>${comments}</span>
    <span>${t('Updated','עודכן')} <time datetime="${esc(item.updated)}">${esc(date)}</time></span>
   </div>
  </div>
  ${community.badge(item.status)}
  <a class="home-issue" id="home-thread-${item.number}" href="${projectRepo}/issues/${item.number}" target="_blank" rel="noopener noreferrer">
   ${item.closed?t('Closed issue','דיון סגור'):t('Issue','דיון')} <bdi dir="ltr">#${item.number}</bdi>${icon('open',15)}
  </a>
  ${item.replies.length?`<div class="home-replies">${item.replies.map(reply=>homeReply(item,reply)).join('')}</div>`:''}
 </li>`
}

function updateHomeCommunity(){
 const feed=$('#home-activity')
 if(!feed)return
 const {state,asOf,busy,items,counts}=community.snapshot()
 const refresh=$('#home-refresh')
 refresh.setAttribute('aria-disabled',String(busy))
 refresh.onclick=()=>{if(!busy)community.refresh(true)}
 for(const key of community.keys)$('#home-count-'+key).textContent=counts[key]
 const stamp=asOf?new Date(asOf).toLocaleString(lang,{dateStyle:'medium',timeStyle:'short'}):''
 const note=busy||state==='loading'?t('Checking GitHub…','בודקים ב־GitHub…'):
  state==='offline'||state==='stale'?t('GitHub unavailable. Saved copy','אין חיבור ל־GitHub. עותק שמור'):
  t('Checked','נבדק לאחרונה')
 $('#home-sync-status').textContent=note+(!busy&&stamp?' · '+stamp:'')
 const empty=state==='loading'?t('Loading discussions…','הדיונים בטעינה…'):
  state==='offline'?t('Open GitHub directly or try refreshing later.','אפשר לעבור ישירות ל־GitHub או לנסות לרענן מאוחר יותר.'):
  t('No discussions yet. Choose a question and make a prediction to suggest a source or correction.','עדיין אין דיונים. בחרו שאלה והעלו השערה כדי להציע מקור או תיקון.')
 const rows=items.slice(0,5).map(homeActivityRow).join('')||`<li class="home-quiet">${empty}</li>`
 // Keep keyboard focus on the same case or thread as new discussions arrive.
 if(feed.rowsHtml===rows)return
 feed.rowsHtml=rows
 const focused=feed.contains(document.activeElement)&&document.activeElement.id
 feed.innerHTML=rows
 if(focused)(document.getElementById(focused)||refresh).focus({preventScroll:true})
}
