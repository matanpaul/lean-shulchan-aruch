'use strict'
// A guided reading of the same citations and Lean outputs as the flow graph.
const jethroStudy=(()=>{
 const chapters=['well','judges','town','court','lean']
 const labels=[['At the well','ליד הבאר'],['Choosing judges','בחירת דיינים'],['The town','הקהילה'],['One for three','אחד במקום שלושה'],['The Lean proof','ההוכחה ב־Lean']]
 const tr=pair=>esc(t(...pair))
 const arrow=()=>icon('arrow',17)
 const initial='00101111101' // scene, reading, five public and four private facts
 const yes=v=>v?t('Yes','כן'):t('No','לא')
 const bits=(row,n)=>row.slice(0,n).map(Number).join('')
 const link=(s)=>external(s.url,t(...s.ref))
 const excerpt=s=>`<figure class="jy-quote"><blockquote lang="he" dir="rtl">${esc(s.quote)}</blockquote><figcaption>${link(s)} ${icon('open',13)}</figcaption></figure>`
 const invite=()=>`<a href="${href('jethro/well')}" class="jy-invite"><span dir="ltr">${originArt('well','invite')}</span>
  <strong>${t('Jethro · From the well to the courtroom','יתרו · מהבאר לבית הדין')}</strong>
  <span>${t('Open the interactive study','לעיון האינטראקטיבי')} ${arrow()}</span></a>`
 function evidence(sources){
  return `<details class="jy-sources"><summary>${icon('book',18)} ${t('Read the sources','לקריאת המקורות')} · ${sources.length}</summary>
   ${sources.map(s=>`<div>${excerpt(s)}<p>${tr(s.note)}</p></div>`).join('')}
   <small>${t('Excerpts from Wikisource, including texts via Sefaria','מובאות מוויקיטקסט, לרבות טקסטים דרך ספריא')} · ${external('https://creativecommons.org/licenses/by-sa/4.0/','CC BY-SA')}</small>
  </details>`
 }
 function options(i,group,selected){
  return `<div class="jy-options">${group.map((l,j)=>`<button data-slot="${i}" data-value="${j}" aria-pressed="${selected===j}">${tr(l)}</button>`).join('')}</div>`
 }
 function toggle(i,l,state){
  return `<label class="jt-switch"><input type="checkbox" data-slot="${i}" ${state[i]==='1'?'checked':''}><span>${l}</span></label>`
 }
 function result(l,v){
  return `<div class="jy-answer"><span>${l}</span><strong data-yes="${v}">${yes(v)}</strong></div>`
 }
 // The three frames have the same horizon. In the last one the scene
 // cited by Rambam appears alongside the judicial bench.
 function engraving(n){
  const art=(id,variant)=>originArt(id,'story'+variant)
  return `<div class="jy-plate jy-frame-${n}" dir="ltr" aria-hidden="true">
   <svg class="jy-arch" viewBox="0 0 640 470" fill="none" stroke="currentColor">
    <defs><radialGradient id="jy-light" cy=".85" r=".82"><stop stop-color="#4e8470" stop-opacity=".46"/><stop offset="1" stop-color="#122b31" stop-opacity=".25"/></radialGradient></defs>
    <path d="M49 422V274Q49 78 320 16Q591 78 591 274V422Z" fill="url(#jy-light)"/>
    <path opacity=".4" d="M39 422V274Q39 70 320 6Q601 70 601 274V422M63 422V274Q63 92 320 30Q577 92 577 274V422M15 422H625M80 435H560"/>
    ${Array.from({length:61},(_,i)=>{const x=87+(i*113)%470,y=64+(i*97)%240
     return y>55+Math.abs(x-320)*.45?`<circle cx="${x}" cy="${y}" r="${i%3===0?1.35:.65}" fill="currentColor" opacity=".48"/>`:''}).join('')}
    <path d="M320 43l4 17 17 4-17 4-4 17-4-17-17-4 17-4Z" fill="#caa66b"/>
    <path d="M304 435l16 -8 16 8-16 8Z" fill="#caa66b"/>
   </svg>
   ${n===2?art('well','memory')+art('cm-7-11','echo'):art(n?'cm-7-11':'well','main')}
  </div>`
 }
 function well(d,state){
  const n=Number(state[0]),o=d.origin.sources
  const scenes=[
   [t('The day Moses stood up','היום שבו משה קם'),
    t('Seven sisters come to a well in Midian to water their father’s flock. Shepherds drive them away. Moses, a stranger here, gets up, defends them and waters the flock himself.','שבע אחיות מגיעות לבאר במדין להשקות את צאן אביהן. רועים מגרשים אותן. משה, זר במקום, קם להגנתן ומשקה בעצמו את הצאן.'),
    t('What does this moment have to do with choosing a judge?','מה הקשר בין הרגע הזה לבחירת דיין?'),o[0]],
   [t('From morning until evening','התור המשתרך לפני משה'),
    t('Years later, Jethro watches Moses judge alone from morning until evening. Both Moses and the people will wear themselves out, he warns. He urges Moses to share the work. Moses listens.','שנים אחר כך יתרו רואה את משה יושב לבדו בדין מבוקר עד ערב. כך יישחקו גם משה וגם העם, הוא מזהיר. יתרו מציע לחלוק את הנטל. משה מקשיב.'),
    t('Jethro asks for anshei ḥayil. What kind of courage does a judge need?','יתרו מבקש ״אנשי חיל״. איזה אומץ צריך דיין?'),o[1]],
   [t('Rambam returns to the well','הרמב״ם חוזר אל הבאר'),
    t('To explain Jethro’s words, Rambam asks us to picture Moses defending the daughters of the priest of Midian. A judge needs the courage to rescue someone from the person oppressing them.','כדי להסביר את דברי יתרו, הרמב״ם מפנה אותנו אל משה המגן על בנות כהן מדין. דיין צריך לב אמיץ כדי להציל עשוק מיד עושקו.'),
    t('Moses had shown Jethro’s family that courage long before Jethro put it into words.','עוד לפני ששמע את עצת יתרו, משה כבר הראה למשפחת יתרו מהי גבורה.'),d.sources[1]]]
  const [headline,story,question,s]=scenes[n]
  return `<div class="jy-spread jy-opening">
   <figure>${engraving(n)}<figcaption>${options(0,[['The well','הבאר'],['Jethro’s advice','עצת יתרו'],['Rambam’s reading','פירוש הרמב״ם']],n)}</figcaption></figure>
   <div class="jy-copy" aria-live="polite"><div class="micro">${t('Jethro · From the well to the courtroom','יתרו · מהבאר לבית הדין')}</div>
    <h1>${headline}</h1><p>${story}</p>${excerpt(s)}<p class="jy-hook">${question}</p>
    ${n<2?`<button class="jy-primary" data-slot="0" data-value="${n+1}">${n?t('Follow Rambam back to the well','בחזרה לבאר עם הרמב״ם'):t('What did Jethro advise?','מה הציע יתרו?')} ${arrow()}</button>`:`<a class="jy-primary" data-chapter="1" href="${href('jethro/judges')}">${t('Who else could judge?','מי עוד ראוי לדון?')} ${arrow()}</a>`}
   </div>
  </div>
  <p class="jy-aside">${t('Jethro, the priest of Midian, is revered in Druze tradition as Nabi Shuʿayb. This study follows his advice through Jewish legal sources.','יתרו, כהן מדין, הוא הנביא שועייב במסורת הדרוזית. בעיון הזה נעקוב אחר גלגולי עצתו במקורות ההלכה היהודית.')} ${external('https://www.gov.il/en/pages/focus-on-israel-the-druze-in-israel',t('Druze tradition','המסורת הדרוזית'))} ↗</p>
  ${evidence([o[0],o[1],d.sources[1]])}`
 }
 function judges(d,state){
  const o=d.origin.sources,s=d.sources,n=Number(state[1])
  const readings=[o[1],o[2],o[3],s[1]]
  const traits=[
   [['Courage','חיל'],['Fear of God','יראת אלוהים'],['Truthfulness','אמת'],['Hatred of dishonest gain','שנאת בצע']],
   [['Wisdom','חכמה'],['Discernment','תבונה'],['Known to the tribes','ידועים לשבטים']]]
  const seven=[['Wisdom','חכמה'],['Humility','ענווה'],['Fear of God','יראה'],['Aversion to money','שנאת ממון'],['Love of truth','אהבת האמת'],['Public esteem','אהבת הבריות להם'],['Good name','שם טוב']]
  const list=[...traits[0],...traits[1]]
  const explanations=[
   t('Jethro names four qualities. Look at the words he uses for an honest judge. They will surface again when a town cannot find one.','יתרו מונה ארבע מידות. שימו לב למילים שבהן הוא מתאר דיין ישר. הן יופיעו שוב כשקהילה תתקשה למצוא דיין.'),
   t('When Moses retells the story in Deuteronomy, he asks the tribes for three things. The Midrash reads both passages together.','כשמשה מספר את המעשה בספר דברים, הוא מבקש מהשבטים שלוש תכונות. המדרש קורא את שני הפסוקים יחד.'),
   t('Why split seven qualities between two passages? Devarim Rabbah sees room for scarcity. Look for seven, then four, then three, even one.','מדוע שבע המידות מפוצלות בין שני פסוקים? דברים רבה מוצא כאן מענה למחסור. מחפשים שבע, ואם אין מוצאים מסתפקים בארבע, בשלוש ואפילו באחת.'),
   t('Rambam counts wisdom and discernment together. He learns humility from Moses. The Shulchan Aruch follows his list and asks for all seven in each judge.','הרמב״ם מונה חכמה ותבונה יחד ולומד ענווה ממשה. השולחן ערוך הולך בעקבותיו ודורש את כל השבע בכל דיין.')]
  return `<div class="jy-spread">
   <div class="jy-copy"><div class="micro">${t('Exodus · Deuteronomy · Midrash','שמות · דברים · מדרש')}</div>
    <h1>${t('Which seven qualities?','אילו שבע מידות?')}</h1>
    <p>${t('The Midrash and Rambam both arrive at seven. Follow the sources to see how the list changes.','המדרש והרמב״ם מגיעים שניהם לשבע מידות. עברו בין המקורות וראו איך הרשימה משתנה.')}</p>
    ${options(1,[['Jethro','יתרו'],['Moses','משה'],['Midrash','מדרש'],['Rambam','רמב״ם']],n)}
    <div aria-live="polite"><p>${explanations[n]}</p>${excerpt(n===3?s[3]:readings[n])}</div>
   </div>
   <section class="jy-card"><div class="micro">${tr(readings[n].ref)}</div>
    <ol class="jy-qualities">${(n===3?seven:list).map((l,j)=>`<li class="${n===0&&j>=4||n===1&&j<4?'jy-dim':''}"><bdi>0${j+1}</bdi> ${tr(l)}</li>`).join('')}</ol>
    <p>${t('What if the town cannot find anyone who meets the standard?','ומה אם אין בעיר מי שעומד בדרישות?')}</p>
   </section>
  </div>${evidence([...o.slice(1),s[0],s[1],s[3]])}`
 }
 function town(d,state){
  const s=d.sources
  const r=d.choices.find(row=>bits(row,5)===state.slice(2,7))
  return `<div class="jy-spread">
   <div class="jy-copy">
    <div class="micro">${t('Choshen Mishpat 7–8','חושן משפט ז–ח')}</div>
    <h1>${t('A town needs a court','עיר זקוקה לבית דין')}</h1>
    <p>${t('The town has no qualified scholars. Without a local court people will turn to outside courts. Can the community choose its best available judges?','אין בעיר חכמים הראויים לדון. בלי בית דין מקומי יפנו התושבים לערכאות. האם הקהילה רשאית לבחור את הטובים ביותר שבנמצא?')}</p>
    ${excerpt(s[2])}
    <p>${t('The Rema draws on two replies by Rashba quoted by Beit Yosef. Rashba still asks the town to seek discerning people who fear God and hate dishonest gain. Listen for Jethro’s words. In a second reply, Rashba allows communal acceptance without mentioning a shortage.','הרמ״א מסתמך על שתי תשובות של הרשב״א שמביא הבית יוסף. הרשב״א עדיין דורש לחפש אנשים מביני מדע, יראי אלוהים ושונאי בצע. שומעים את ההד לדברי יתרו? בתשובה אחרת הרשב״א מתיר קבלה של הציבור בלי להזכיר מחסור.')}</p>
    <details class="jy-insight"><summary>${t('Can integrity make up for missing knowledge?','האם הגינות מפצה על חוסר ידע?')}</summary>
     <p>${t('Sema reads the ordinary prohibition as applying if either conduct or learning is lacking. Try both conditions for a candidate.','הסמ״ע מפרש שאיסור המינוי בדרך הרגילה חל אם חסרה הגינות או אם חסר ידע. בדקו את שני התנאים אצל מועמד אחד.')}</p>
     ${toggle(2,t('Upright conduct','התנהגות הגונה'),state)}${toggle(3,t('Sufficient Torah learning','ידע תורני מספיק'),state)}
     ${result(t('Passes both checks','עומד בשני התנאים'),r[8])}
     <small>${t('This checks two requirements only. Shakh’s example of public authorization concerns lack of learning. It gives no license to waive integrity.','כאן נבדקות רק שתי דרישות. הדוגמה של הש״ך להסמכת הציבור עוסקת בחוסר ידע. אין בה היתר לוותר על יושר.')}</small>
    </details>
   </div>
   <section class="jy-card">
    <div class="micro">${t('Two readings of the Rema · Our test','שתי קריאות ברמ״א · ניסוי שלנו')}</div>
    <h2>${t('Is public consent enough?','האם די בקבלת הציבור?')}</h2>
    <p>${t('Should the shortage and search conditions carry over into the general clause? Change one fact at a time.','האם תנאי המחסור והחיפוש חלים גם בסעיף הכללי? שנו בכל פעם עובדה אחת.')}</p>
    ${toggle(4,t('No qualified local judges','אין דיינים מתאימים בעיר'),state)}
    ${toggle(5,t('The town sought the best upright candidates','העיר חיפשה את המועמדים ההגונים והמתאימים ביותר'),state)}
    ${toggle(6,t('The community accepted the court','הציבור קיבל עליו את בית הדין'),state)}
    <div class="jy-results" aria-live="polite">
     ${result(t('Consent alone · condition met','קבלה בלבד · התנאי מתקיים'),r[10])}
     ${result(t('All three conditions met','כל שלושת התנאים מתקיימים'),r[11])}
     <p>${r[14]?t('The readings diverge. The community accepted the court, but the stricter reading requires both a shortage and a search.','הקריאות נפרדות. הציבור קיבל את בית הדין, אך הקריאה המצמצמת דורשת גם מחסור וגם חיפוש.'):
       r[9]?t('With a shortage and a search, no answer about consent can distinguish the readings. Leave consent on and remove the shortage.','כשיש מחסור ונערך חיפוש, שום תשובה לגבי ההסכמה לא תבחין בין הקריאות. השאירו את ההסכמה ובטלו את המחסור.'):
       t('Without public consent, neither reading permits this route. Turn consent on to see the difference.','בלי קבלת הציבור אף אחת מהקריאות אינה פותחת את הדרך הזאת. הפעילו את הקבלה כדי לראות את ההבדל.')}</p>
    </div>
   </section>
  </div>
  <p class="jy-aside">${t('Shakh points from public authorization to a passage that also deals with private consent. A new question arises. What happens if one litigant accepts a judge for one dispute?','הש״ך מפנה מדין הסמכת הציבור לסעיף שעוסק גם בקבלה פרטית. ומה קורה כשבעל דין יחיד מקבל עליו דיין לסכסוך אחד?')} ${link(s[11])}</p>
  ${evidence([s[2],s[4],s[5],s[8],s[11]])}`
 }
 const modelNames=()=>[t('Finality rule','כלל סופיות הדין'),t('Dissent with Sema’s count','הדעה החולקת לפי מניין הסמ״ע'),t('Hypothesis with Shakh’s count','השערה לפי מניין הש״ך')]
 function court(d,state){
  const s=d.sources
  const trial=d.trials.find(row=>bits(row,4)===state.slice(7))
  const [disqualified,three,kinyan,final]=trial
  const variants=d.variants.find(r=>r[0]===disqualified&&r[1]===three)
  return `<div class="jy-spread">
   <div class="jy-copy"><div class="micro">${t('Choshen Mishpat 22:1','חושן משפט כב, א')}</div>
    <h1>${t('One judge for three','דיין אחד במקום שלושה')}</h1>
    <p>${t('A litigant agrees in court to let one disqualified judge stand in for three. The judge rules. Now the litigant wants to withdraw consent.','בעל דין מסכים בבית הדין שדיין פסול אחד ידון במקום שלושה. הדיין פוסק. עכשיו בעל הדין מבקש לחזור בו מהסכמתו.')}</p>
    <div class="jy-versus">${excerpt(s[6])}${excerpt(s[7])}</div>
    <p>${t('The Shulchan Aruch closes the door at judgment. The Rema records a dissent that keeps it open when there are two defects and no kinyan, a formal act of commitment.','לפי השולחן ערוך, גמר הדין חוסם חזרה. הרמ״א מביא דעה המתירה לחזור גם אז אם יש שני פגמים ולא נעשה קניין, מעשה רשמי של התחייבות.')}</p>
    <p class="jy-hook">${t('What if the judge is qualified, but still takes the place of three?','ומה אם הדיין כשר, אבל עדיין בא במקום שלושה?')}</p>
   </div>
   <section class="jy-card"><div class="micro">${t('Change the facts','שינוי פרטי המקרה')}</div>
    <h2>${t('Can the litigant withdraw?','האם בעל הדין רשאי לחזור בו?')}</h2>
    ${toggle(7,t('Judge personally disqualified','הדיין פסול מצד עצמו'),state)}
    ${toggle(8,t('One judge replaces three','דיין אחד במקום שלושה'),state)}
    ${toggle(9,t('Formal commitment (kinyan)','נעשה קניין'),state)}
    ${toggle(10,t('Judgment already delivered','נגמר הדין'),state)}
    <div class="jy-results" aria-live="polite">
     ${modelNames().map((name,i)=>result(name,!trial[4+i])).join('')}
     <p>${kinyan?t('A kinyan bars withdrawal in all three models.','קניין חוסם חזרה בכל המודלים.'):!final?t('Before judgment all three models allow withdrawal without a kinyan.','לפני גמר הדין ובלי קניין שלושת המודלים מאפשרים חזרה.'):
      !three?t('Only one seat is at stake. Neither count reaches two defects.','מדובר במקום אחד בהרכב. לפי שתי השיטות אין שני פגמים.'):
      variants[2]===variants[3]?t('Both counts find two defects. One is personal disqualification, the other is replacing a panel. The dispute here is about the rule itself.','לשתי השיטות יש שני פגמים. פסול אישי ומילוי תפקידו של הרכב שלם. כאן המחלוקת נוגעת לכלל עצמו.'):
      t('Sema counts one kind of defect. Shakh suggests the two missing judges could count separately. This case tests how to count.','הסמ״ע מונה סוג אחד של פגם. הש״ך מעלה אפשרות למנות בנפרד את שני הדיינים החסרים. המקרה הזה בוחן את שיטת הספירה.')}</p>
    </div>
   </section>
  </div>
  <p class="jy-aside">${t('We extend the Shulchan Aruch’s rule to an otherwise qualified substitute. Sema counts kinds of defect. Shakh asks whether the two missing judges count separately. Applying the dissent with his count is our hypothesis. He leaves the ruling open.','הרחבנו את כלל השולחן ערוך גם למקרה של דיין כשר במקום שלושה. הסמ״ע מונה סוגי פגמים. הש״ך שואל אם שני הדיינים החסרים נמנים בנפרד. החלת הדעה החולקת לפי המניין שלו היא השערה שלנו. הוא משאיר את ההכרעה למעשה בצריך עיון.')} ${tr(d.limit)}</p>
  ${evidence([s[6],s[7],s[9],s[10]])}`
 }
 function lean(d,mask){
  const all=d.trials
  const different=all.filter(r=>new Set(r.slice(4)).size>1).reverse()
  const rest=all.filter(r=>!different.includes(r))
  const selected=r=>Boolean(mask & (1<<all.indexOf(r)))
  const kept=all.filter(selected)
  const names=modelNames()
  const answers=names.map((_,i)=>kept.map(r=>Number(!r[4+i])).join(''))
  const distinct=new Set(answers).size
  const otherCount=rest.filter(selected).length
  const pair=distinct===2?(answers[0]===answers[1]?[0,1]:[1,2]):null
  const switchCase=(r,name)=>`<label class="jy-keep"><input type="checkbox" data-case="${all.indexOf(r)}" ${selected(r)?'checked':''}><span>${name}</span></label>`
  return `<div class="jy-conclusion">
   <div class="micro">${t('The Lean proof · 16 possible cases','ההוכחה ב־Lean · 16 מקרים אפשריים')}</div>
   <h1>${t('Which cases do we actually need?','אילו מקרים באמת נחוצים?')}</h1>
   <p>${t('Each of four facts has two possibilities. Lean checked all 16 combinations. In 14 of them, the three models answer alike. The other two are both indispensable.','לכל אחת מארבע העובדות יש שתי אפשרויות. Lean בדק את כל 16 הצירופים. ב־14 מהם שלושת המודלים נותנים אותה תשובה. שני הנותרים הכרחיים, כל אחד בפני עצמו.')}</p>
  </div>
  <div class="jy-spread jy-final">
   <section class="jy-card">
    <div class="micro">${t('Try removing a case','נסו להסיר מקרה')}</div>
    <p>${t('In both cases one person replaces three judges, judgment is complete and there was no kinyan. Only the judge’s eligibility changes.','בשני המקרים אדם אחד בא במקום שלושה, הדין נגמר ולא נעשה קניין. רק כשרות הדיין משתנה.')}</p>
    <table class="jy-matrix">
     <caption>${t('Can the litigant withdraw?','האם בעל הדין יכול לחזור בו?')}</caption>
     <thead><tr><th scope="col">${t('Model','מודל')}</th>${different.map(r=>`<th scope="col">${switchCase(r,r[0]?t('Disqualified','דיין פסול'):t('Qualified','דיין כשר'))}</th>`).join('')}</tr></thead>
     <tbody>${names.map((name,i)=>`<tr><th scope="row">${name}</th>${different.map(r=>`<td data-yes="${!r[i+4]}">${selected(r)?yes(!r[i+4]):'—'}</td>`).join('')}</tr>`).join('')}</tbody>
    </table>
    <p class="jy-inline" aria-live="polite">${t('Models distinguishable','מודלים שאפשר להבחין ביניהם')} <bdi>${distinct} / 3</bdi></p>
    <div class="jy-presets">
     <button data-mask="all">${t('Use all 16','כל 16 המקרים')}</button>
     <button data-mask="rest">${t('Only the other 14','רק 14 האחרים')}</button>
     <button data-mask="pair">${t('Only the essential two','רק שני ההכרחיים')}</button>
    </div>
    <details class="jy-insight"><summary>${t('Other cases included','מקרים נוספים שנכללו')} · <bdi>${otherCount} / 14</bdi></summary>
     <p>${t('All three models give the answer shown for each case.','בכל אחד מהמקרים שלושת המודלים נותנים את התשובה המוצגת.')}</p>
     ${rest.map(r=>switchCase(r,[
      r[0]?t('Disqualified','פסול'):t('Qualified','כשר'),
      r[1]?t('as three','במקום שלושה'):t('one seat','מקום אחד'),
      r[2]?t('kinyan','קניין'):t('no kinyan','בלי קניין'),
      r[3]?t('after judgment','אחרי פסק'):t('before judgment','לפני פסק')
     ].join(' · ')+' — '+yes(!r[4]))).join('')}
    </details>
   </section>
   <section class="jy-copy">
    <div class="jy-finding" aria-live="polite">
     <div class="micro">${t('Selected cases · '+kept.length,'מקרים שנבחרו · '+kept.length)}</div>
     <h2>${distinct===3?t('All three models are distinguishable','אפשר להבחין בין כל שלושת המודלים'):
      distinct===2?t('Two models still look alike','שני מודלים עדיין נראים זהים'):
      kept.length?t('Every model agrees','כל המודלים מסכימים'):t('Choose a case','בחרו מקרה')}</h2>
     <p>${pair?t('These give identical answers on every selected case.','שני המודלים האלה נותנים תשובות זהות בכל המקרים שבחרתם.')+' '+pair.map(i=>names[i]).join(' · '):
      distinct===3?t('The disqualified judge separates the rules. The qualified judge separates the ways of counting defects.','הדיין הפסול מבחין בין הכללים. הדיין הכשר מבחין בין שיטות הספירה.'):
      t('Even all 14 other cases together cannot separate the models. Try adding one of the two cases above.','אפילו כל 14 המקרים האחרים יחד אינם מבחינים בין המודלים. נסו להוסיף אחד משני המקרים בטבלה.')}</p>
    </div>
    <h2>${t('What did Lean add?','מה הוסיף Lean?')}</h2>
    <p>${t('If we had studied only disqualified judges, we could have missed the dispute about counting. Lean proves that every set of cases that separates these three models must contain this exact pair. No other case can replace either one.','אילו בדקנו רק דיינים פסולים, היינו עלולים להחמיץ את המחלוקת על הספירה. Lean מוכיח שכל קבוצת מקרים שמבחינה בין שלושת המודלים חייבת לכלול בדיוק את הזוג הזה בתוכה. שום מקרה אחר לא יכול להחליף אחד מהם.')}</p>
    <p>${t('We chose the interpretations. Lean checks their consequences. Applying the dissent with Shakh’s count is our hypothesis. Shakh leaves the ruling open.','אנחנו בחרנו את הפרשנויות. Lean בודק מה נובע מהן. החלת הדעה החולקת לפי מניין הש״ך היא השערה שלנו. הש״ך משאיר את ההכרעה פתוחה.')}</p>
   </section>
  </div>
  <p class="jy-aside">${tr(d.limit)} ${t('See the theorem','ראו את המשפט')} <bdi dir="ltr">minimalExperiment</bdi>.</p>
  ${sourceTraces.proof(d.lean,d.id)}
  ${evidence([d.sources[6],d.sources[7],d.sources[9],d.sources[10]])}`
 }
 async function open(parts,turn){
  const chapter=Math.max(0,chapters.indexOf(parts[1]))
  let state=/^[012][0-3][01]{9}$/.test(parts[2])?parts[2]:initial
  route='jethro/'+chapters[chapter]
  lastRead='read/cm/7/11'
  chrome()
  app.innerHTML=`<p class="bx-status">${t('Opening the study…','העיון נטען…')}</p>`
  const data=await loadBook('traces')
  if(turn!==token)return
  const d=data.studies.find(q=>q.id==='cm-7-11')
  const all=(1<<d.trials.length)-1
  const pair=d.trials.reduce((m,r,i)=>new Set(r.slice(4)).size>1?m|(1<<i):m,0)
  let mask=/^[a-f0-9]{1,4}$/.test(parts[3])?parseInt(parts[3],16):pair
  const address=i=>'jethro/'+chapters[i]+(state===initial&&mask===pair?'':'/'+state+'/'+mask.toString(16))
  const jump=(i,label,style='')=>`<a class="${style}" data-chapter="${i}" href="${href(address(i))}" ${i===chapter?'aria-current="step"':''}>${label}</a>`
  document.title=t('Jethro','יתרו')+' · '+tr(labels[chapter])+' · '+t('Shulchan Aruch Lab','מעבדת שולחן ערוך')
  app.innerHTML=`<article class="jy">
   <div class="jy-kicker"><a href="${href('trace/cm-7-11/1/0/flow')}">${icon('gallery',15)} ${t('Back to the flow graph','בחזרה לתרשים הזרימה')}</a>
    <b>${t('Jethro','יתרו')}</b><bdi>0${chapter+1} / 05</bdi></div>
   <div class="jy-path" role="navigation" aria-label="${t('Study chapters','פרקי העיון')}">
    ${labels.map((l,i)=>jump(i,`<bdi>0${i+1}</bdi><span>${tr(l)}</span>`)).join('')}
   </div>
   <div class="jy-body"></div>
   <div class="jy-bottom">${chapter?jump(chapter-1,arrow()+tr(labels[chapter-1]),'jy-prev'):'<span></span>'}
    ${chapter<4?jump(chapter+1,tr(labels[chapter+1])+arrow(),'jy-primary'):`<a class="jy-primary" href="${href('jethro/well')}">${icon('reset',16)} ${t('Start over','להתחלה')}</a>`}</div>
  </article>`
  const article=$('.jy'),body=$('.jy-body')
  if(!chapter)article.querySelector('.jy-bottom').hidden=true
  function display(focus){
   const expanded=[...body.querySelectorAll('details')].map(e=>e.open)
   body.innerHTML=[well,judges,town,court,lean][chapter](d,chapter===4?mask:state)
   body.querySelectorAll('details').forEach((el,i)=>el.open=!!expanded[i])
   if(focus)body.querySelector(focus)?.focus({preventScroll:true})
   route=address(chapter)
   history.replaceState(null,'',href(route))
   $('.lang').href='#'+t('he','en')+'/'+route
   for(const a of article.querySelectorAll('[data-chapter]'))a.href=href(address(+a.dataset.chapter))
  }
  function change(i,v,focus){
   state=state.slice(0,i)+v+state.slice(i+1)
   display(focus)
  }
  body.onchange=e=>{
   const input=e.target
   if(input.dataset.case!==undefined){
    mask^=1<<Number(input.dataset.case)
    display(`[data-case="${input.dataset.case}"]`)
   }else if(input.dataset.slot!==undefined){
    change(+input.dataset.slot,Number(input.checked),`[data-slot="${input.dataset.slot}"]`)
   }
  }
  body.onclick=e=>{
   const button=e.target.closest('button')
   if(!button)return
   const {slot,value,mask:target}=button.dataset
   if(target){
    mask={all,rest:all^pair,pair}[target]
    display(`[data-mask="${target}"]`)
   }else if(slot!==undefined){
    const advance=button.matches('.jy-primary')
    change(+slot,value,`[data-slot="${slot}"][data-value="${value}"]`)
    if(advance)body.scrollIntoView({block:'start'})
   }
  }
  display()
 }
 return {open,invite}
})()
