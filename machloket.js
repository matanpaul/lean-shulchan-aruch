'use strict'
const machloket=(()=>{
 const title=()=>t('Machloket Engine','מנוע המחלוקות')
 const tr=pair=>esc(t(...pair))
 const answer=value=>value==='y'?t('Yes','כן'):value==='n'?t('No','לא'):t('Open','לא הוכרע')
 const verdict=(m,i)=>m.rules.map(r=>r[2][i])
 function kind(m,i){
  const row=verdict(m,i)
  if(row.includes('y')&&row.includes('n'))return t('Opposite answers','תשובות מנוגדות')
  if(row.every(v=>v==='?'))return t('All open','אין הכרעה')
  if(row.includes('?'))return t('Partial evidence','ראיות חלקיות')
  return t('Same answer','תשובה זהה')
 }
 const hasOpen=m=>m.rules.some(r=>r[2].includes('?'))
 const tag=m=>hasOpen(m)?t('Includes open answers','יש תשובות פתוחות'):t('No open answers','כל התשובות ידועות במודל')
 const badge=v=>`<b class="mk-badge" data-answer="${v}">${answer(v)}</b>`
 const path=(id,i=0)=>'machloket/'+id+'/'+i
 const link=(id,i)=>href(path(id,i))
 const filters={q:'',p:'',mode:''}
 const rounds=[
  {mode:'seventh',key:'seventh',label:['Seventh review','עיון שביעי'],panel:'mk-seventh',heading:'mk-seventh-title',marker:'seventh'},
  {mode:'sixth',key:'sixth',label:['Sixth review','עיון שישי'],panel:'mk-sixth',heading:'mk-sixth-title',marker:'sixth'},
  {mode:'fifth',key:'fifth',label:['Fifth review','עיון חמישי'],panel:'mk-fifth',heading:'mk-fifth-title',marker:'fifth'},
  {mode:'fourth',key:'fourth',label:['Fourth review','עיון רביעי'],panel:'mk-fourth',heading:'mk-fourth-title',marker:'fourth'},
  {mode:'third',key:'third',label:['Third review','עיון שלישי'],panel:'mk-third',heading:'mk-third-title',marker:'third'},
  {mode:'deeper',key:'deeper',label:['Further review','עיון נוסף'],past:['Second review','עיון שני'],panel:'mk-followup',heading:'mk-latest',marker:'further'},
  {mode:'review',key:'audit',label:['Open answers revisited','עיון חוזר בתשובות פתוחות'],past:['First review','עיון ראשון'],panel:'mk-findings',heading:'mk-earlier'}
 ]
 const reviewMode=mode=>rounds.find(r=>r.mode===mode)
 const galleryRoute=()=>reviewMode(filters.mode)?'machloket/'+filters.mode:'machloket'
 function matches(m){
  const round=reviewMode(filters.mode)
  if(round)return m[round.key]
  switch(filters.mode){
   case 'open':return hasOpen(m)
   case 'complete':return !hasOpen(m)
   default:return true
  }
 }
 function firstSetting(m){
  const round=reviewMode(filters.mode)
  if(round){
   const notes=m[round.key].notes
   const inferred=round.key!=='audit'&&notes.find(n=>n.answer)
   return (inferred||notes[0]).cells[0][1]
  }
  if(filters.mode==='open')return m.nearest.findIndex((_,i)=>verdict(m,i).includes('?'))
  return 0
 }
 function reviewTerms(layer){
  return layer?[...Object.values(layer.supplement||{}),...layer.sources.flatMap(s=>[s.ref,s.he,s.quote]),
   ...layer.scans.flatMap(s=>[s.en,s.he,s.quote]),...layer.notes.flatMap(n=>[n.en,n.he,...(n.title||[]),...(n.question||[]),...(n.test||[]),...(n.comparison||[]).flat()])]:[]
 }
 function reviewTally(items,models,round){
  let total=0,inferred=0,remaining=0
  for(const d of items){
   const notes=models[d.id][round.key].notes
   if(notes.some(n=>!n.answer))remaining++
   for(const n of notes){
    total+=n.cells.length
    if(n.answer)inferred+=n.cells.length
   }
  }
  const past=round!==rounds[0]
  const period=past?tr(round.past||round.label)+' · '+t('Totals at that stage','סיכום באותו שלב'):tr(round.label)
  return `<strong class="mk-period">${period}</strong>`+
   [[t('Answers reviewed','תשובות שנבדקו'),total],[t('New inferences','הסקות חדשות'),inferred],
   [past?t('Open then','פתוחות אז'):t('Still open','עדיין פתוחות'),total-inferred],[t('Cases with open answers','מקרים עם תשובות פתוחות'),remaining]]
   .map(([label,n])=>`<span><b>${n}</b> ${label}</span>`).join('')
 }
 function gallery(all,models){
  route=galleryRoute()
  chrome()
  const plates=beyond.plates(),openCount=all.filter(d=>hasOpen(models[d.id])).length
  const search=all.map(d=>normal([d.id,cite(d),cite(d,true),plates[d.id][0],...models[d.id].ask,...(d.review.recheck?.scans||[]).flatMap(s=>[s.en,s.he]),models[d.id].extra?.he,
   ...rounds.flatMap(r=>reviewTerms(models[d.id][r.key])),...reviewTerms(models[d.id].residence),...reviewTerms(models[d.id].threshold),
   ...models[d.id].rules.flatMap(r=>r.slice(0,2)),...d.review.sources.map(s=>s.ref+' '+s.he),models[d.id].extra?.ref].join(' ')))
  const prior=library.beyond.filter(d=>d.review?.views.length&&!models[d.id])
  app.innerHTML=`<div class="mk">
   <div class="mk-hero"><div><div class="micro">Lean 4 · ${all.length} ${t('cases','מקרים')}</div>
    <h1>${title()}</h1>
    <p>${t('How little has to change for two readings to give different answers? Try the facts yourself, then compare the Hebrew sources.','מהו השינוי הקטן ביותר שמוביל לתשובות שונות? שנו את עובדות המקרה והשוו בין המקורות.')}</p>
    <p class="mk-note">${t('These are conditional models for study. Some compare explanations of a ruling. An open answer means the evidence here runs out.','אלו מודלים מותנים ללימוד. חלקם משווים בין טעמי הדין. כשאין די ראיות במקורות שנבדקו התשובה נשארת פתוחה.')}</p></div>
    <a></a>
   </div>
   <div class="mk-filter">
    <input type="search" id="mk-query" aria-label="${t('Search cases','חיפוש מקרים')}" placeholder="${t('Topic, source or seif','נושא, מקור או סעיף')}">
    <select id="mk-book" aria-label="${t('Book','חלק')}"><option value="">${t('All four books','כל החלקים')}</option>
     ${['oc','yd','eh','cm'].map(p=>`<option value="${p}">${book(p)} · ${all.filter(d=>d.part===p).length}</option>`).join('')}</select>
    <select id="mk-mode" aria-label="${t('Review and answer status','עיון ומצב התשובות')}"><option value="">${t('All cases','כל המקרים')}</option>
     ${rounds.map(r=>`<option value="${r.mode}">${tr(r.label)} · ${all.filter(d=>models[d.id][r.key]).length}</option>`).join('')}
     <option value="open">${t('Includes open answers','יש תשובות פתוחות')} · ${openCount}</option><option value="complete">${t('No open answers','כל התשובות ידועות במודל')} · ${all.length-openCount}</option></select>
    <output id="mk-count" dir="ltr"></output>
   </div><div class="mk-tally" aria-live="polite"></div><div class="mk-grid"></div>
    <details class="mk-prior"><summary>${t('Other questions with existing Lean experiments','שאלות נוספות עם ניסויי Lean קודמים')} · ${prior.length}</summary>
     <p>${t('These experiments test an earlier example or a source comparison. Each has its own scope.','ניסויים אלה בודקים דוגמה קודמת או משווים בין מקורות. לכל ניסוי גבולות משלו.')}</p>
     ${prior.map(d=>`<a href="${href((library.meta.traces.includes(d.id)?'trace/':'beyond/')+d.id)}">${cite(d,true)} · ${esc(plates[d.id][0])}</a>`).join('')}
    </details></div>`
  function draw(){
   const q=normal(filters.q),round=reviewMode(filters.mode)
   const items=all.filter((d,i)=>(!filters.p||filters.p===d.part)&&search[i].includes(q)&&matches(models[d.id]))
   const first=items[0],sample=$('.mk-hero a')
   sample.hidden=!first
   if(first){
    sample.href=link(first.id,firstSetting(models[first.id]))
    sample.innerHTML=`${beyondArt(first,0)}<span>${t('Try a case','נסו מקרה')} · ${esc(plates[first.id][0])} ${icon('arrow',18)}</span>`
   }
   $('#mk-count').textContent=items.length+' / '+all.length
   $('.mk-tally').innerHTML=round&&items.length?reviewTally(items,models,round):''
   $('.mk-grid').innerHTML=items.map(d=>{
    const m=models[d.id]
    return `<a href="${link(d.id,firstSetting(m))}"><div class="micro">${cite(d,true)} · ${tag(m)}</div><h2>${esc(plates[d.id][0])}</h2>
     <p>${tr(m.ask)}</p><small>${m.rules.map(tr).join(' · ')}</small></a>`
   }).join('')||(filters.mode==='open'&&!openCount?
    `<p>${t('Every answer has a reading under the model’s assumptions.','לכל התשובות יש פירוש לפי הנחות המודל.')} <a href="${link('eh-119-7',3)}">${t('See the limits of the last inference','לגבולות ההסקה האחרונה')} →</a></p>`:
    `<p>${t('No cases match. Try another search.','אין תוצאות. נסו חיפוש אחר.')}</p>`)
  }
  for(const [k,id] of Object.entries({q:'query',p:'book',mode:'mode'})){
   const input=$('#mk-'+id)
   input.value=filters[k]
   input.oninput=()=>{
    filters[k]=input.value
    if(k==='mode'){
     route=galleryRoute()
     history.replaceState(null,'',href(route))
     chrome()
    }
    draw()
   }
  }
  draw()
 }
 function evidence(d,m){
  const r=d.review
  const earlier=r.recheck?.sections?r.sources.slice(0,r.recheck.start):r.sources
  const books=earlier.filter(s=>s.category==='Responsa')
  const other=earlier.filter(s=>s.category!=='Responsa')
  const extra=m.extra
  return `<details class="mk-evidence"><summary>${t('Commentaries, responsa and scans','מפרשים, תשובות וסריקות')}</summary>
   <div class="bx-review">
    ${beyondReview.recheck(r)}
    <section class="bx-compare"><div><h3>${t('Responsa','תשובות')}</h3>
     <p>${t('A responsum may address a premise or an analogous case. Check the scope before applying it to a new combination.','תשובה עשויה לדון בהנחה אחת או במקרה דומה. יש לבדוק את גבולות הדיון לפני החלתו על צירוף חדש.')}</p>
     ${extra?`<p>${tr(extra.note)}</p>`:''}</div>
     ${beyondReview.excerpts(extra?[{...extra,category:'Responsa'}]:books,t('Hebrew excerpts','מובאות'))}</section>
    <section class="bx-compare"><div><h3>${t('The original question','השאלה המקורית')}</h3>
     <p>${esc(t(d.en,d.he))}</p><p>${esc(t(r.en,r.he))}</p></div>
     ${beyondReview.excerpts(other,t('Other sources','מקורות נוספים'))}</section>
    ${beyondReview.focused(r)}${beyondReview.arukh(d)}${beyondReview.printComparison(r)}
   </div></details>`
 }
 function reviewedSettings(m){
  if(!m.audit)return ''
  const cells=m.audit.notes.flatMap(n=>n.cells)
  const masks=[...new Set(cells.map(c=>c[1]))].sort((a,b)=>a-b)
  const layers=rounds.filter(r=>m[r.key])
  function setting(i){
   const reviews=layers.filter(r=>r.marker&&m[r.key].notes.some(n=>n.cells.some(c=>c[1]===i)))
   const markers=reviews.map(r=>` data-${r.marker}="${i}"`).join('')
   const facts=m.facts.filter((_,j)=>i&(1<<j)).map(tr)
   return `<button data-setting="${i}"${markers}>
    ${reviews.length?`<span>${tr(reviews[0].label)}</span>`:''}
    ${facts.join(' · ')||t('All facts cleared','כל האפשרויות כבויות')}</button>`
  }
  const changed=cells.filter(([j,i])=>m.rules[j][2][i]!=='?').length
  return `<section class="mk-audit mk-reviewed">
   <h2>${t('Open answers revisited','עיון חוזר בתשובות פתוחות')}</h2>
   <div class="micro">${t('Reviewed','נבדקו')} · ${cells.length}　${t('Inferences to date','הסקות עד כה')} · ${changed}　${t('Still open','עדיין פתוחות')} · ${cells.length-changed}</div>
   <p>${t('Select a combination to see what the additional sources establish. Each yes or no below follows from our stated assumptions.','בחרו צירוף כדי לראות מה עולה מהמקורות הנוספים. תשובה חיובית או שלילית להלן היא הסקה לפי ההנחות שבמודל.')}</p>
   <div class="mk-settings">${masks.map(setting).join('')}</div>
   ${layers.map(r=>`<h3 id="${r.heading}"></h3>
    <div class="${r.panel}" aria-live="polite" aria-labelledby="${r.heading}"></div>`).join('')}
  </section>`
 }
 function openEffect(m,mask,j){
  const others=verdict(m,mask).filter((_,k)=>k!==j)
  const yes=others.includes('n'),no=others.includes('y')
  const result=yes&&no?t('The other positions already disagree. Either answer preserves that split.','כבר יש מחלוקת בין שאר העמדות. שתי התשובות האפשריות משאירות אותה בעינה.'):
   yes?t('A hypothetical Yes would produce a disagreement here. A No would leave none.','תשובת ״כן״ היפותטית תיצור כאן מחלוקת. בתשובת ״לא״ לא תהיה מחלוקת.'):
   no?t('A hypothetical No would produce a disagreement here. A Yes would leave none.','תשובת ״לא״ היפותטית תיצור כאן מחלוקת. בתשובת ״כן״ לא תהיה מחלוקת.'):
   t('Neither answer alone establishes disagreement.','אף תשובה לבדה אינה יוצרת מחלוקת.')
  return `<p class="mk-effect"><strong>Lean · ${t('What would change?','מה ישתנה?')}</strong> ${result}</p>`
 }
 // These are scope tests for EH 119:7, separate from the two attributed rows.
 function residenceScope(n){
  return `<details class="mk-check mk-residence">
   <summary>${t('What prompted the suspicion?','מה מקור החשד?')}</summary>
   <p>${t('Keep the distant houses and public road fixed. Only the first example supplies the inference above.','בכל הדוגמאות הבתים מרוחקים ורשות הרבים מפרידה ביניהם. רק הדוגמה הראשונה משמשת להסקה שלמעלה.')}</p>
   <p>${badge('y')} ${t('Someone saw the former husband repeatedly visit the new husband for business. The report adds nothing to §243.','ראו את הגרוש בא פעמים רבות לעסקיו עם הבעל השני. אין בדיווח פרט נוסף על המתואר בסימן רמג.')}</p>
   <p>${badge('?')} ${t('The basis is unknown or there is independent evidence of risk. The inference no longer decides residence.','מקור החשד לא ידוע או שיש ראיות עצמאיות לסיכון. אין להסיק מכאן מה דין המגורים.')}</p>
   <p><strong>${t('A separate question about direct dealings','שאלה נפרדת על משא ומתן ישיר')}</strong></p>
   <p>${badge('n')} ${t('The former spouses conduct business directly. §243 excludes those dealings from its permission. The residence question alone remains separate.','הגרוש והגרושה נושאים ונותנים ישירות. ההיתר בסימן רמג אינו כולל את העסק הזה. דין המגורים כשלעצמו הוא שאלה נפרדת.')}</p>
   ${n.comparison.map(pair=>`<p>${tr(pair)}</p>`).join('')}
  </details>`
 }
 function comparisonExcerpts(n,{sources,scans,supplement}){
  return `<details class="bx-review"><summary>${t('Compare texts and scans','השוואת מקורות וסריקות')} · ${n.texts.length+(supplement?1:0)} + ${n.pages.length}</summary>
     <div class="bx-compare">
      ${beyondReview.excerpts(n.texts.map(j=>sources[j]).concat(supplement?[{...supplement,ref:supplement.en}]:[]),t('Digital texts','נוסחים דיגיטליים'))}
      ${n.pages.length?`<div class="bx-excerpts"><div class="micro">${scans.some(s=>s.en.includes('digital transcription'))?t('Print and transcription','דפוס ותעתיק'):t('Printed witnesses','עדי דפוס')}</div>
       <small>${t('These scans cover the indicated passages. Other sources here were checked digitally.','הסריקות הן של הקטעים המצוינים. שאר המקורות נבדקו בנוסח דיגיטלי.')}</small>
       ${n.pages.map(j=>{const s=scans[j];return `<div><span class="bx-cite">${external(s.url,t(s.en,s.he))}${icon('open',15)}</span>
        <blockquote lang="he" dir="rtl">${esc(s.quote)}</blockquote></div>`}).join('')}
      </div>`:''}</div>
    </details>`
 }
 function finding(m,mask,layer){
  const {notes}=layer
  return notes.filter(n=>n.cells.some(c=>c[1]===mask)).map(n=>{
   const names=n.cells.filter(c=>c[1]===mask).map(([j])=>tr(m.rules[j])).join(' · ')
   return `<article><div class="mk-head"><strong>${names}</strong>${badge(n.answer||'?')}</div>
    <p>${esc(t(n.en,n.he))}</p>
    ${n.test?`<div class="mk-check"><strong>${t('Second test','בדיקה נוספת')}</strong>
     <p class="mk-test">${esc(tr(n.test))}</p></div>`:''}
    ${layer===m[rounds[0].key]&&!n.answer?openEffect(m,mask,n.cells[0][0]):''}
    ${layer===m.seventh?residenceScope(n):''}
    ${n.facsimile?`<p><a class="mk-facsimile" href="${layer===m.seventh?'terumat-hadeshen-venice.pdf':'beit-ephraim-1818.pdf'}" target="_blank" rel="noopener noreferrer">${tr(n.facsimile)} ${icon('open',15)}</a></p>`:''}
    ${comparisonExcerpts(n,layer)}</article>`
  }).join('')
 }
 // A separate comparison keeps §243's attribution and earlier truth table intact.
 function thresholdLink(id){
  return `<a class="mk-threshold-link" href="${link(id,3)}/threshold/pursuit">${t('What evidence justifies separation?','אילו ראיות מצדיקות הרחקה?')} ${icon('arrow',18)}</a>`
 }
 function thresholdStudy(d,study,key){
  const notes=study.notes,base=path(d.id,3)+'/threshold/'
  const selected=Math.max(0,notes.findIndex(n=>n.id===key))
  const options=notes.map((n,i)=>`<option value="${n.id}">${i+1} · ${tr(n.label)}</option>`).join('')
  route=base+notes[selected].id
  chrome()
  app.innerHTML=`<div class="mk mk-homes mk-threshold">
   <div class="mk-nav"><a href="${link(d.id,3)}">${t('Back to EH 119:7','חזרה לאה״ע קיט, ז')}</a>
    <a href="${link(d.id,3)}/residence/0">${t('Test the distance rule','בדיקת ההרחקה')}</a></div>
   <div class="micro">${cite(d)} · ${t('Evidence before a finding of seclusion','ראיות לפני קביעה של ייחוד')}</div>
   <h1>${t('What evidence justifies separation?','אילו ראיות מצדיקות הרחקה?')}</h1>
   <p class="mk-limit">${t('The woman has remarried. A public road separates her home from her former husband’s. Each answer concerns the named precedent. Terumat HaDeshen §243 does not decide these added facts.','האישה נישאה לאחר. רשות הרבים מפרידה בין ביתה לבית גרושה. כל תשובה מתייחסת למקרה הנדון במקור המצוין. בתרומת הדשן רמג אין הכרעה בנסיבות הנוספות האלה.')}</p>
   <div class="mk-desk">
    <div><label for="mk-evidence-case">${t('Choose the evidence','בחירת הראיות')}</label>
     <select id="mk-evidence-case">${options}</select>
     <div class="mk-head"><button id="mk-prior">${t('Previous','הקודם')}</button><span id="mk-index"></span>
     <button id="mk-next">${t('Next','הבא')}</button></div></div>
    <div class="mk-path" aria-live="polite" id="mk-conclusions"></div>
   </div>
   <section class="mk-reviewed" id="mk-authorities"></section>
   <div class="mk-proof"><a href="eh-119-evidence.pdf" target="_blank" rel="noopener noreferrer">${tr(study.notes[0].facsimile)} ${icon('open',15)}</a>
    <a href="${href(readPath(d.part,d.s,d.k))}">${t('Read the seif','עיון בסעיף')}</a>
    <a download href="machloket/${d.id}.lean">${t('Download Lean checks','הורדת בדיקות Lean')} ↓</a></div>
  </div>`
  const select=$('#mk-evidence-case')
  function show(i){
   const n=notes[i]
   select.selectedIndex=i
   $('#mk-index').textContent=(i+1)+' / '+notes.length
   $('#mk-conclusions').innerHTML=[study.question,n.question].map((q,j)=>
    `<strong>${tr(q)}</strong><p>${badge(n.results[j])}</p>`).join('')
   $('#mk-authorities').innerHTML=`<article><h2>${tr(n.title)}</h2><p>${tr([n.en,n.he])}</p>
     <div class="mk-check">${tr(n.test)}</div>
     ${n.reading?`<p>${external(n.reading.url,t(...n.reading.label))} ${icon('open',15)}</p>`:''}
     ${comparisonExcerpts(n,study)}
    </article>`
   route=base+n.id
   history.replaceState(null,'',href(route))
   chrome()
  }
  select.onchange=()=>show(select.selectedIndex)
  $('#mk-prior').onclick=()=>show((select.selectedIndex+notes.length-1)%notes.length)
  $('#mk-next').onclick=()=>show((select.selectedIndex+1)%notes.length)
  show(selected)
 }
 function residenceStudy(d,study,index){
  const selected=Number.isInteger(index)&&index>=0&&index<9?index:0
  const base=path(d.id,3)+'/residence'
  const options=items=>items.map((pair,i)=>`<option value="${i}">${tr(pair)}</option>`).join('')
  const back=`<a href="${link(d.id,3)}">${t('Back to the business visits','חזרה לביקורי המסחר')}</a>`
  route=base+'/'+selected
  chrome()
  app.innerHTML=`<div class="mk mk-homes">
   <div class="mk-nav"><a href="${href(galleryRoute())}">${title()}</a>${back}</div>
   <div class="micro">${cite(d)} · ${t('Evidence and residence','ראיות ומגורים')}</div>
   <h1>${t('When suspicion has independent support','כשיש לחשד ביסוס נוסף')}</h1>
   <p class="mk-limit">${t('She has remarried. The two homes are distant, across a public road. What if there is evidence beyond the business visits in Terumat HaDeshen §243?','היא נישאה לאחר. הבתים מרוחקים ורשות הרבים מפרידה ביניהם. מה משתנה כשיש ראיות מעבר לביקורי המסחר שבתרומת הדשן רמג?')}</p>
   <div class="mk-desk">
    <fieldset><legend>${t('Test the distance rule','בדיקת ההרחקה')}</legend>
     <label>${t('What is established?','מה התברר?')}<select id="mk-grounds">${options(study.grounds)}</select></label>
     <label>${t('Where are the homes?','היכן הבתים?')}<select id="mk-area">${options(study.areas)}</select></label>
    </fieldset>
    <div class="mk-path" aria-live="polite">
     <strong>${tr(study.question)}</strong><div id="mk-distance"></div>
    </div>
   </div>
   <p class="mk-note">${t('These are our applications of separate sources. Terumat HaDeshen leaves this variant open. A result about distance alone determines neither guilt nor who must move.','אלו הסקות שלנו ממקורות שונים. בדעת תרומת הדשן המקרה הזה נשאר פתוח. תשובה על המרחק לבדו אינה קובעת אשמה או מי חייב לעבור דירה.')}</p>
   <p class="mk-study-link">${thresholdLink(d.id)}</p>
   <div class="mk-proof"><a class="mk-facsimile" href="eh-119-witnesses.pdf" target="_blank" rel="noopener noreferrer">${tr(study.notes[0].facsimile)} ${icon('open',15)}</a>
    <a download href="machloket/${d.id}.lean">${t('Download Lean checks','הורדת בדיקות Lean')} ↓</a></div>
   <section class="mk-reviewed">${study.notes.map(n=>`<article>
    <h2>${tr(n.title)}</h2><p>${tr([n.en,n.he])}</p><div class="mk-check">${tr(n.test)}</div>
    ${n.reading?`<p>${external(n.reading.url,t(...n.reading.label))} ${icon('open',15)}</p>`:''}
    ${comparisonExcerpts(n,study)}
   </article>`).join('')}</section>
   <div class="mk-proof">${back}<a href="${href(readPath(d.part,d.s,d.k))}">${t('Read the seif','עיון בסעיף')}</a></div>
  </div>`
  const grounds=$('#mk-grounds'),area=$('#mk-area')
  grounds.value=String(Math.floor(selected/3))
  area.value=String(selected%3)
  function update(){
   const g=Number(grounds.value),a=Number(area.value),i=3*g+a
   const why=g===0?t('Suppose a neighbor saw the two enter a house together on another occasion. That adds a fact. It leaves open whether they were alone or Rambam’s rule applies.','נניח ששכן ראה את שניהם נכנסים יחד לבית בהזדמנות אחרת. זו עובדה נוספת. עדיין לא ידוע אם התייחדו או אם חל דין הנטען.'):
    a===0?t('A visible crossing may deter contact. It does not tell us whether these homes share a neighborhood.','חציית הרחוב לעיני אחרים עשויה להרתיע. היא אינה מבררת אם שני הבתים באותה שכונה.'):
    a===1?t('On this reading the two must live outside a common neighborhood, even with a road between them.','לפי קריאה זו דרושות שכונות נפרדות גם אם רחוב מפריד בין הבתים.'):
    t('The named geographic restriction is met. This assumes separate neighborhoods and alleys, with no visits or private contact.','דרישת המרחק שנזכרה מתקיימת. ההנחה היא שהשכונות והמבואות נפרדים ואין ביקורים או קשר פרטי.')
   const premise=g===2?t('Assume the allegation specifically implicates this pair under Rambam, as read by Migdal Oz. ','ההנחה היא שחל על שניהם דין הנטען שברמב״ם לפי קריאתנו במגדל עוז. '):''
   const source=g===1?t('Arukh HaShulchan EH 22:4','ערוך השולחן אה״ע כב ד'):g===2?t('Rambam, Issurei Biah 2:12 · Migdal Oz','רמב״ם איסורי ביאה ב יב · מגדל עוז'):t('Rivash §265 · EH 178:20','ריב״ש רסה · אה״ע קעח כ')
   $('#mk-distance').innerHTML=`<p>${badge(study.results[i])}</p><p>${premise}${why}</p><small>${source}</small>`
   route=base+'/'+i
   history.replaceState(null,'',href(route))
   chrome()
  }
  grounds.onchange=area.onchange=update
  update()
 }
 function detail(all,d,m,start){
  const id=d.id,index=all.indexOf(d),size=m.nearest.length
  const step=delta=>link(all[(index+delta+all.length)%all.length].id)
  route=path(id,start)
  chrome()
  app.innerHTML=`<div class="mk">
   <div class="mk-nav"><a href="${href(galleryRoute())}">${title()}</a>
    <div><a href="${step(-1)}">${t('Previous','הקודם')}</a> <bdi>${index+1} / ${all.length}</bdi> <a href="${step(1)}">${t('Next','הבא')}</a></div></div>
   <div class="micro"><a href="${href(readPath(d.part,d.s,d.k))}">${cite(d)}</a> · ${esc(beyond.plates()[id][0])}</div>
   <h1>${tr(m.ask)}</h1><p class="mk-limit">${tr(m.limit)}</p>
   ${m.threshold?`<p class="mk-study-link">${thresholdLink(id)}</p>`:''}
   ${m.residence?`<p class="mk-study-link"><a href="${link(id,3)}/residence/0">${t('What if there is independent evidence?','מה הדין כשיש ראיות נוספות?')} ${icon('arrow',18)}</a></p>`:''}
   <div class="mk-desk"><fieldset><legend>${t('Set the facts','פרטי המקרה')}</legend>
    ${m.facts.map((f,j)=>`<label><input type="checkbox" data-fact="${j}"><span>${tr(f)}</span></label>`).join('')}
    <button id="mk-reset">${t('Clear all facts','איפוס הבחירה')}</button></fieldset>
    <div class="mk-path" aria-live="polite"></div></div>
   <p class="mk-note">${t('Answers are our inferences for the selected facts. “Open” means this model lacks a conclusion. Labels below identify who states or reports each view.','התשובות הן הסקות שלנו לפי הפרטים שנבחרו. ״לא הוכרע״ מציין שהמודל אינו מסיק מסקנה. הייחוס מציין מי כתב את הדברים ומי הביאם בשם אחרים.')}</p>
   ${id==='cm-334-4'?`<section class="mk-teacher">
    <h2>${t('What did the parent hire the teacher to do?','לאיזו מלאכה שכר ההורה את המלמד?')}</h2>
    <p>${t('His responsum concerns an eager mohel. In his Bava Metzia commentary he questions the analogy to laborers. Neither passage sets a rate for a teacher known to prefer rest.','בתשובה הוא דן במוהל הלהוט אחר המצווה. בחידושיו לבבא מציעא הוא מקשה על ההשוואה לפועלים. בשני המקומות אין קביעה של שיעור השכר למלמד שידוע כי הוא מעדיף בטלה.')}</p>
    <button data-teacher="0">${t('Usual preference','ההעדפה הרגילה')}</button>
    <button data-teacher="1">${t('Prefers rest','מעדיף בטלה')}</button>
    <button data-teacher="4">${t('Same class continues','השיעור נמשך')}</button>
    <button data-teacher="5">${t('Prefers rest, class continues','מעדיף בטלה והשיעור נמשך')}</button>
    <p id="mk-rate" aria-live="polite"></p>
   </section>`:''}
   ${reviewedSettings(m)}
   ${d.review.recheck?`<div class="mk-study"><strong>${t('Further study','עיון נוסף')}</strong>
    <button id="mk-sources">${t('Read the findings and inspect the scans','לממצאים ולעיון בסריקות')} ↓</button></div>`:''}
   <div class="mk-positions">${m.rules.map((rule,j)=>{
    const v=d.review.views[j]
    return `<article><div class="mk-head"><h2>${tr(rule)}</h2><span id="mk-answer-${j}"></span></div>
     <div class="mk-effect" id="mk-effect-${j}"></div>
     <div class="micro">${m.audit?t('Earlier reading','קריאה קודמת')+' · ':''}${v.kind==='direct'?t('Author’s view','דעת המחבר'):t('Reported view','דעה המובאת בשם אחרים')}</div>
     <p>${esc(t(v.en,v.he))}</p><blockquote lang="he" dir="rtl">${esc(v.quote)}</blockquote>
     <div>${beyondReview.citation(d.review.sources[v.source])}</div></article>`
   }).join('')}</div>
   ${evidence(d,m)}
   <details class="mk-states"><summary>${t('All combinations','כל הצירופים')} · ${size}</summary>
    <p>${t('Each column follows the order above. Select a row to load its facts.','סדר העמודות לפי הסדר למעלה. בחרו שורה כדי להפעיל את פרטיה.')}</p>
    <div><table><thead><tr><th>${t('Facts','נתונים')}</th>${m.rules.map(r=>`<th>${tr(r)}</th>`).join('')}</tr></thead>
    <tbody>${m.nearest.map((_,i)=>`<tr><th><button data-row="${i}">${m.facts.map((f,j)=>`<span title="${tr(f)}">${answer(i&(1<<j)?'y':'n')}</span>`).join(' · ')}</button></th>
     ${verdict(m,i).map(a=>`<td>${badge(a)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
   </details>
   <div class="mk-proof"><p>${t('Lean checks all model answers and the minimum number of changed facts. The source interpretation still needs human review. For study only.','Lean בודק את כל תשובות המודל ואת מספר השינויים המזערי. פירוש המקורות טעון בדיקה אנושית. ללימוד בלבד.')}</p>
    <a download href="machloket/${id}.lean">${t('Download Lean proof','הורדת ההוכחה ב־Lean')} ↓</a>
    <a href="${href('beyond/'+id)}">${t('Beyond the Example','מעבר לדוגמה')}</a>
    <a href="${href(readPath(d.part,d.s,d.k))}">${t('Read the seif','עיון בסעיף')}</a></div>
  </div>`
  if(d.review.recheck)$('#mk-sources').onclick=()=>{
   const panel=$('.mk-evidence')
   panel.open=true
   panel.querySelector('summary').focus({preventScroll:true})
   panel.scrollIntoView({block:'start'})
  }
  let mask=start
  function change(next){
   mask=next
   route=path(id,mask)
   history.replaceState(null,'',href(route))
   chrome()
   renderCase()
  }
  function renderCase(){
   if(id==='cm-334-4'){
    for(const b of app.querySelectorAll('[data-teacher]'))b.setAttribute('aria-pressed',Number(b.dataset.teacher)===mask)
    $('#mk-rate').textContent=mask===0?
     t('R. Yoel awards full pay. Riva calls for an idle-worker assessment. They differ over how to calculate the wage, even if the sums coincide.','רבנו יואל מחייב בשכר מלא. ריב״א מצריך שומת פועל בטל. המחלוקת היא בדרך החישוב גם אם הסכומים שווים.'):
     mask===1?t('The teacher actually rests. Reading §176 through Sema 334:13 and Rema 335:1, we infer an assessment. Chatam Sofer gives no express ruling on this preference.','המלמד נח בפועל. בקריאת סימן קעו דרך הסמ״ע שלד יג והרמ״א שלה א הסקנו שומה. החתם סופר לא הכריע במפורש בהעדפה הזאת.'):
     mask===4?t('With the usual preference and the same shared lesson, the cross-reference supports full pay. Riva’s method still calls for assessment.','בהעדפה הרגילה וכשאותו שיעור משותף נמשך ההפניה תומכת בתשלום מלא. לפי קריאתנו בריב״א עדיין נדרשת שומה.'):
     mask===5?t('We assume a place in a shared lesson. The teacher delivered that lesson without saving any effort. We infer full pay. Personal supervision could change the result.','מניחים שנקנה מקום בשיעור משותף. המלמד העביר את השיעור בלי שנחסך ממנו טורח. הסקנו שכר מלא. בהשגחה אישית ייתכן דין אחר.'):
     t('The examples isolate preference and the continuing class when only the parent knew of the risk.','הדוגמאות מבודדות את ההעדפה והמשך השיעור כשרק ההורה ידע על הסיכון.')
   }
   if(m.audit){
    for(const b of app.querySelectorAll('[data-setting]'))b.setAttribute('aria-pressed',Number(b.dataset.setting)===mask)
    let past=false
    for(const r of rounds){
     if(!m[r.key])continue
     const panel=$('.'+r.panel),heading=$('#'+r.heading)
     const content=finding(m,mask,m[r.key])
     panel.innerHTML=content
     panel.classList.toggle('mk-history',past)
     heading.classList.toggle('mk-history',past)
     heading.hidden=!content||(!past&&r.key==='audit')
     heading.textContent=past?t(...(r.past||r.label))+' · '+t('answers at that stage','התשובות באותו שלב'):t(...r.label)
     if(content)past=true
    }
   }
   const target=m.nearest[mask]
   const changes=m.facts.flatMap((f,j)=>((mask^target)&(1<<j))?[`<li>${tr(f)} · <strong>${answer(target&(1<<j)?'y':'n')}</strong></li>`]:[])
   const goal=m.split?t('Nearest opposing answers','התשובות המנוגדות הקרובות ביותר'):t('Nearest evidence gap','פער הראיות הקרוב ביותר')
   const row=verdict(m,mask)
   $('.mk-path').innerHTML=`<div class="micro">${kind(m,mask)}</div>
    <p>${m.rules.map((r,j)=>`<span>${tr(r)} ${badge(row[j])}</span>`).join(' ')}</p>
    ${changes.length?`<strong>${goal} · ${changes.length} ${t(changes.length===1?'change':'changes',changes.length===1?'שינוי':'שינויים')}</strong>
    <ul>${changes.join('')}</ul><button id="mk-apply">${t('Apply change','החלת השינוי')}</button>`:
     `<strong>${m.split?t('The readings already give opposite answers.','הקריאות כבר מניבות תשובות מנוגדות.'):t('The evidence already differs.','כבר יש פער בראיות.')}</strong>`}
    ${m.split?'':`<small>${t('No combination in this model gives both yes and no.','אין במודל צירוף שמניב גם כן וגם לא.')}</small>`}`
   if(changes.length)$('#mk-apply').onclick=()=>{
    change(target)
    $('[data-fact]').focus({preventScroll:true})
   }
   row.forEach((v,j)=>{
    $('#mk-answer-'+j).innerHTML=badge(v)
    const moves=m.facts.flatMap((f,k)=>{
     const next=mask^(1<<k),result=m.rules[j][2][next]
     return result===v?[]:[`<li>${tr(f)} · ${answer(next&(1<<k)?'y':'n')} ⇒ <strong>${answer(result)}</strong></li>`]
    })
    $('#mk-effect-'+j).innerHTML=moves.length?
     `${t('How one change affects this answer','שינוי של פרט אחד')}<ul>${moves.join('')}</ul>`:
     t('Changing any one fact leaves this answer unchanged.','כאן שינוי של פרט אחד אינו משנה את התשובה.')
   })
   for(const field of app.querySelectorAll('[data-fact]'))field.checked=!!(mask&(1<<Number(field.dataset.fact)))
   for(const button of app.querySelectorAll('[data-row]'))button.setAttribute('aria-pressed',Number(button.dataset.row)===mask)
  }
  for(const field of app.querySelectorAll('[data-fact]'))field.onchange=()=>change(mask^(1<<Number(field.dataset.fact)))
  for(const button of app.querySelectorAll('[data-row]'))button.onclick=()=>change(Number(button.dataset.row))
  for(const b of app.querySelectorAll('[data-teacher]'))b.onclick=()=>change(Number(b.dataset.teacher))
  for(const b of app.querySelectorAll('[data-setting]'))b.onclick=()=>change(Number(b.dataset.setting))
  $('#mk-reset').onclick=()=>change(0)
  renderCase()
 }
 async function open(parts,turn){
  const [models,survey]=await Promise.all([loadBook('machloket'),loadBook('beyond')])
  if(turn!==token)return
  const all=survey.filter(d=>Object.hasOwn(models,d.id)),d=all.find(d=>d.id===parts[1])
  if(!d){
   if(reviewMode(parts[1]))Object.assign(filters,{p:'',q:'',mode:parts[1]})
   else if(reviewMode(filters.mode))filters.mode=''
   return gallery(all,models)
  }
  const m=models[d.id],i=Number(parts[2])
  if(m.threshold&&i===3&&parts[3]==='threshold')return thresholdStudy(d,m.threshold,parts[4])
  if(m.residence&&i===3&&parts[3]==='residence')return residenceStudy(d,m.residence,Number(parts[4]))
  detail(all,d,m,Number.isInteger(i)&&i>=0&&i<m.nearest.length?i:0)
 }
 return {open}
})()
