'use strict'
// CM 7:11. Each answer comes from the downloadable Lean file. The town
// and the private case are parallel examples, never one court proceeding.
const traceJethro=(()=>{
 const yes=x=>x?t('Yes','כן'):t('No','לא')
 const tr=pair=>esc(t(...pair))
 const presets=['001','101','111','100']
 const step=(n,text)=>`<button class="jt-step" data-source="${n}">${text} ${icon('arrow',14)}</button>`
 function bridge(n){
  return `<div class="jt-bridge">
   <div dir="ltr">${originArt('well','midian')}</div>
   <div class="micro">${t('From Midian to the court','ממדין לבית הדין')}</div>
   <p>${t('Rambam explains Jethro’s “people of courage” through the day Moses stood up for the daughters of the priest of Midian.','מיהם ״אנשי חיל״ בעיני הרמב״ם? הוא מפנה לרגע שבו משה קם להגן על בנות כהן מדין.')}</p>
   <div class="jt-steps">
    <button data-origin="${n===0?1:0}">${n===0?t('Jethro’s words','דברי יתרו'):t('At the well','ליד הבאר')} ${icon('arrow',14)}</button>
    ${step(1,t('Rambam returns to the well','הרמב״ם חוזר לבאר'))}
    ${step(2,t('Rashba echoes Jethro','הד לדברי יתרו ברשב״א'))}
   </div>
  </div>`
 }
 const switcher=(i,label)=>`<label class="jt-switch"><input type="checkbox" data-fact="${i}"><span>${label}</span></label>`
 const go=(n,label)=>`<button class="jt-go" data-jump="${n}">${label} ${icon('arrow',14)}</button>`
 function experiment(d){
  return `<section class="jt-lab">
   <div class="micro">${t('Lean · Choshen Mishpat 22:1','Lean · חושן משפט כב, א')}</div>
   <h2>${t('One judge in place of three','דיין אחד במקום שלושה')}</h2>
   <p>${t('A litigant accepts one person as a member of a court, or in place of the whole court. Can the litigant change their mind? Compare an otherwise qualified judge with a disqualified one.','בעל דין מקבל עליו אדם אחד כדיין בהרכב או במקום בית דין שלם. האם יוכל לחזור בו? השוו בין דיין שכשר לשבת בהרכב לבין דיין פסול.')}</p>
   <div class="jt-controls">
    ${switcher(5,t('One person replaces three','אדם אחד במקום שלושה'))}
    ${switcher(6,t('Kinyan (formal commitment)','נעשה קניין'))}
    ${switcher(7,t('Judgment delivered','נגמר הדין'))}
    <button class="jt-reset">${t('Show both disagreements','הצגת שתי המחלוקות')}</button>
   </div>
   <div class="jt-comparison">
    <div aria-live="polite" aria-atomic="true" class="jt-trials"></div>
    <div class="jt-result">
     <div class="micro">${t('What Lean proves','מה הוכחנו ב־Lean')}</div>
     <p>${tr(d.discovery)}</p>
     <p>${t('With a disqualified judge, both ways of counting defects agree. To uncover the second disagreement, try a qualified judge instead.','כשהדיין פסול, שתי דרכי הספירה של הפגמים מסכימות. כדי לחשוף את המחלוקת השנייה צריך לבדוק דווקא דיין כשר.')}</p>
    </div>
   </div>
   <div class="jt-note">
    <p>${t('The first model extends the Shulchan Aruch’s rule of finality. The other two apply the dissent reported by Rema. Sema counts distinct kinds of defect. Shakh suggests that two missing judges could themselves count as two defects. He leaves the practical ruling open, so the third row is a hypothesis.','המודל הראשון מרחיב את כלל סופיות הדין של השולחן ערוך. בשני המודלים האחרים מחילים את הדעה החולקת שמביא הרמ״א. הסמ״ע מונה סוגים שונים של פגמים. הש״ך מעלה אפשרות שחסרונם של שני דיינים ייחשב כשני פגמים. הוא משאיר את ההכרעה למעשה בצריך עיון, ולכן השורה השלישית היא השערה.')}</p>
    <p>${tr(d.limit)}</p>
    <div class="jt-steps">${go(6,t('Shulchan Aruch','שולחן ערוך'))}${go(7,t('Rema','רמ״א'))}${go(9,t('Sema','סמ״ע'))}${go(10,t('Shakh','ש״ך'))}</div>
   </div>
  </section>`
 }
 function town(){
  return `<section class="tr-check jt-town">
    <div class="micro">${t('Public appointment · CM 7–8','מינוי ציבורי · חו״מ ז–ח')}</div>
    <h2>${t('A town without judges','עיר בלי דיינים')}</h2>
    <p>${t('Jethro names four qualities. The Midrash adds three from Deuteronomy and asks what happens if no candidate has all seven. It allows a search for four, then three, even one. Rambam’s list differs. A count alone cannot tell us which standards may give way.','יתרו מונה ארבע מידות. המדרש מצרף שלוש מספר דברים. אם אין אדם שניחן בכל השבע, מחפשים ארבע, שלוש ואפילו אחת. רשימת הרמב״ם שונה. המספר לבדו אינו מלמד על איזו דרישה אפשר לוותר.')}</p>
    <h3>${t('The ordinary appointment test','מינוי בדרך הרגילה')}</h3>
    ${switcher(0,t('Upright conduct','מעשיו הגונים'))}
    ${switcher(1,t('Sufficient Torah learning','בקיא בתורה במידה הנדרשת'))}
    <div class="jt-ordinary" aria-live="polite"></div>
    <p>${t('For Sema either deficiency is enough to block an ordinary appointment. Passing these two checks does not establish all seven qualities.','לפי הסמ״ע די בחיסרון אחד כדי לאסור מינוי רגיל. עמידה בשתי הבדיקות אינה מוכיחה שיש במועמד את כל שבע המידות.')}</p>
    ${go(8,t('Read Sema on CM 8:1','לסמ״ע בחו״מ ח, א'))}
    <h3>${t('What can the town accept?','את מי רשאי הציבור לקבל?')}</h3>
    <p>${t('Consider a town that needs its own court to avoid turning to outside courts. Rashba still calls for a search for upright and discerning people, echoing Jethro. Another reply allows communal acceptance without repeating the shortage condition.','נניח שהעיר זקוקה לבית דין כדי למנוע פנייה לערכאות. הרשב״א עדיין דורש לחפש אנשים הגונים ונבונים, בלשון המזכירה את יתרו. בתשובה אחרת הוא מתיר קבלה של הציבור בלי לחזור על תנאי המחסור.')}</p>
    ${switcher(2,t('No qualified local judges','אין בעיר דיינים מתאימים'))}
    ${switcher(3,t('Town sought the best upright candidates','העיר חיפשה את המועמדים ההגונים והמתאימים ביותר'))}
    ${switcher(4,t('Community accepted the court','הציבור קיבל עליו את בית הדין'))}
    <div class="jt-public" aria-live="polite"></div>
    <p>${t('The narrower reading is our hypothesis. Shakh on CM 3:1 links both chapters. Public authorization can overcome a lack of learning. His example gives us no basis to excuse misconduct or decide whether an individual can retract.','הקריאה המצמצמת היא השערה שלנו. הש״ך בחו״מ ג, א קושר בין שני הסימנים. הסמכת הציבור יכולה לגשר על פער בידע. אין בדוגמה שלו בסיס להכשיר התנהגות פסולה או להכריע אם בעל דין יחיד יכול לחזור בו.')}</p>
    <div class="jt-steps">${go(2,t('Rashba','רשב״א'))}${go(5,t('Rema','רמ״א'))}${go(11,t('Shakh connects both chapters','הש״ך מחבר בין הסימנים'))}</div>
   </section>`
 }
 function trials(d,bits){
  const match=(rows,key)=>rows.find(r=>r.slice(0,key.length).map(Number).join('')===key)
  const rows=['1','0'].map(v=>match(d.trials,v+bits))
  const counts=['1','0'].map(v=>match(d.variants,v+bits[0]))
  const titles=[t('Finality rule','סופיות הדין'),t('Dissent · Sema’s count','דעה חולקת · מניין הסמ״ע'),t('Hypothesis · Shakh’s count','השערה · מניין הש״ך')]
  const mixed=rows.some(r=>new Set(r.slice(4)).size>1)
  const labels=[t('Disqualified','דיין פסול'),t('Qualified','דיין כשר')]
  return `<table class="jt-table">
   <caption>${t('Can the litigant withdraw consent?','האם בעל הדין יכול לחזור בו?')}</caption>
   <thead><tr><th scope="col">${t('Our models','המודלים שלנו')}</th>${labels.map(l=>`<th scope="col">${l}</th>`).join('')}</tr></thead>
   <tbody>${titles.map((title,i)=>`<tr><th scope="row">${title}</th>${rows.map(r=>`<td class="${r[4+i]?'jt-locked':'jt-free'}">${yes(!r[4+i])}</td>`).join('')}</tr>`).join('')}</tbody>
   </table>
   <p class="jt-status">${mixed?t('The first case tests the rule. The second tests what counts as two defects.','המקרה הראשון בודק את הכלל. השני בודק מה נחשב לשני פגמים.'):
    bits[1]==='1'?t('The kinyan bars withdrawal in every model.','הקניין מונע חזרה בכל המודלים.'):
    bits[2]==='0'?t('Before judgment and without a kinyan all three models allow withdrawal.','לפני גמר הדין ובלי קניין כל המודלים מאפשרים חזרה.'):
    t('One ordinary seat. Neither way of counting finds two defects.','מושב אחד בהרכב רגיל. בשתי שיטות הספירה אין שני פגמים.')}</p>
    <details><summary>${t('How are the defects counted?','כיצד סופרים את הפגמים?')}</summary>
     <table class="jt-table"><caption>${t('Two defects or more?','שני פגמים או יותר?')}</caption><thead><tr><th>${t('Reading','שיטה')}</th>${labels.map(l=>`<th scope="col">${l}</th>`).join('')}</tr></thead>
     <tbody>${[t('Sema','סמ״ע'),t('Shakh','ש״ך')].map((l,i)=>`<tr><th scope="row">${l}</th>${counts.map(r=>`<td>${yes(r[2+i])}</td>`).join('')}</tr>`).join('')}</tbody></table>
    </details>`
 }
 function wire(d,i,custom,change){
  const facts=Array.from({length:8},(_,n)=>$('.tr-case [data-fact="'+n+'"]'))
  const line=(label,v)=>`<div class="jt-line"><span>${label}</span><strong>${yes(v)}</strong></div>`
  const bits=()=>facts.map(x=>Number(x.checked)).join('')
  function update(){
   const key=bits(),r=d.choices.find(row=>row.slice(0,8).map(Number).join('')===key)
   $('.jt-ordinary').innerHTML=line(t('Passes both of Sema’s checks','עומד בשני תנאי הסמ״ע'),r[8])
   $('.jt-public').innerHTML=line(t('Shortage and search established','מחסור וחיפוש מועמדים'),r[9])+
    line(t('Broad reading · consent alone','קריאה רחבה · קבלת הציבור בלבד'),r[10])+
    line(t('Narrow reading · all three conditions','קריאה מצמצמת · כל שלושת התנאים'),r[11])+
    `<p class="jt-status">${r[14]?t('Only the broad test is met. The community consented, but at least one earlier condition is absent.','רק המבחן הרחב מתקיים. הציבור הסכים אך לפחות אחד התנאים המוקדמים חסר.'):
     r[9]?t('If there is a shortage and a search, changing consent can never distinguish the readings. Try removing the shortage.','כשיש מחסור ונערך חיפוש, שינוי ההסכמה לעולם לא יבחין בין הקריאות. נסו לבטל את המחסור.'):
     t('Without consent neither test succeeds. Try adding consent.','בלי הסכמה אף מבחן אינו מתקיים. נסו להוסיף הסכמה.')}</p>`
   const open=$('.jt-trials details')?.open
   $('.jt-trials').innerHTML=trials(d,key.slice(5))
   if(open)$('.jt-trials details').open=true
   return {key,answers:r.slice(12,14)}
  }
  function set(value){
   facts.forEach((f,j)=>f.checked=value[j]==='1')
   return update()
  }
  function apply({key,answers},target){
   change(presets.indexOf(key.slice(5)),key,target,answers)
  }
  const initial=set(custom||'10111'+presets[i])
  if(custom)apply(initial,'')
  for(const f of facts)f.onchange=()=>apply(update(),f.closest('.jt-town')?'/town':'/test')
  $('.jt-reset').onclick=()=>apply(set(bits().slice(0,5)+presets[1]),'/test')
  for(const b of document.querySelectorAll('.jt-go'))b.onclick=()=>{
   const source=$('.tt-line [data-source="'+b.dataset.jump+'"]')
   source.click()
   $('.tt-read').scrollIntoView({block:'center'})
   $('.tt-read h3 a').focus({preventScroll:true})
  }
  return n=>set(bits().slice(0,5)+presets[n]).key
 }
 return {bridge,experiment,town,wire}
})()
