'use strict'
// Biblical and rabbinic starting points retain their own addresses. Existing
// URLs for Gemara, Rishonim, code, and Lean examples keep their old indices.
const traceOrigins=(()=>{
 const names={Genesis:'בראשית',Exodus:'שמות',Leviticus:'ויקרא',Numbers:'במדבר',Deuteronomy:'דברים',Isaiah:'ישעיהו',Jeremiah:'ירמיהו',Amos:'עמוס',Psalms:'תהלים'}
 const relation={
  derivation:['Text used in a derivation','מקור לדרשה'],
  foundation:['Foundation','יסוד הדין'],
  context:['Context','הקשר'],
  discussion:['Rabbinic discussion','דיון חז״ל']
 }
 const kinds={torah:['Torah','תורה'],tanakh:['Other biblical books','נביאים וכתובים'],early:['Mishnah & midrash','משנה ומדרש'],gemara:['Bavli','בבלי']}
 const featured={
  'cm-7-11':['Jethro’s judges','דייני יתרו'],
  'oc-55-1':['The ten scouts','עשרת המרגלים'],
  'cm-276-2':['Zelophehad’s daughters','בנות צלפחד'],
  'cm-190-7':['Abraham’s field','שדה אברהם']
 }
 const tr=pair=>esc(t(...pair))
 const name=book=>t(book,names[book])
 const address=(id,n)=>'trace/'+id+(id==='cm-7-11'?'/1':'/0')+'/0/root'+n
 function features(){
  return `<div class="or-features">${Object.entries(featured).map(([id,label])=>
   `<a href="${href('trace/'+id)}"><span dir="ltr" aria-hidden="true">${originArt(id,'feature')}</span><strong>${tr(label)} ${icon('arrow',14)}</strong></a>`).join('')}</div>`
 }
 function books(studies){
  return Object.keys(names).map(book=>{
   const paths=studies.filter(q=>q.origin.sources.some(s=>s.book===book))
   return {book,paths}
  }).filter(b=>b.paths.length).map((b,i,list)=>({...b,y:28+344*i/(list.length-1)}))
 }
 function lines(bible,questions,d,selected){
  const paths=[]
  for(const b of bible){
   for(const q of b.paths){
    const end=questions.find(n=>n.k===q.id)
    const active=q===d&&(!selected?.book||b.book===selected.book)
    const path=`M65 ${b.y} C118 ${b.y} 103 ${end.y} 181 ${end.y} H345`
    paths.push({active,svg:`<path data-paths="${q.id}" data-book-line="${b.book}" class="or-link ${active?'or-lit':''}" d="${path}"/>`})
   }
  }
  return paths.sort((a,b)=>Number(a.active)-Number(b.active)).map(p=>p.svg).join('')
 }
 function buttons(bible,d,selected){
  return `<div class="tt-era or-era"><b>${t('Tanakh','תנ״ך')}</b><small>${t('Biblical sources','מקרא')}</small></div>`+bible.map(({book,paths,y})=>
   `<button data-book="${book}" class="tt-node or-book ${paths.includes(d)?'tt-in':''}" style="top:${y/4}%" aria-pressed="${selected?.book===book}" title="${name(book)} · ${paths.length} ${t('of '+library.meta.traces.length+' studies','מתוך '+library.meta.traces.length+' עיונים')}"><i></i><span>${name(book)} <bdi>${paths.length}</bdi></span></button>`).join('')
 }
 // A study with a ledger names, under each excerpt, the edition it was read
 // in and that edition's license. The local Shulchan Aruch edition has no
 // ledger row. A heading that opens another site is a separate reading link.
 const licenses={
  'CC-BY-NC':['CC BY-NC','https://creativecommons.org/licenses/by-nc/4.0/'],
  'CC-BY-SA':['CC BY-SA','https://creativecommons.org/licenses/by-sa/4.0/'],
  'Public Domain':['Public domain','נחלת הכלל']
 }
 function credit(d,group,i){
  if(!d.credits)return ''
  const s=(group==='origin'?d.origin:d).sources[i]
  const [part,siman,seif]=(s.passage||d.id).split('-')
  const [url,edition,license]=d.credits[group][i]||[sefaria(part,+siman,+seif,'he'),library.meta.books[part].edition,'Public Domain']
  const [label,terms]=licenses[license]
  const alternate=new URL(s.url).hostname!=='www.sefaria.org'
  return `<small class="tr-credit">${t('Excerpt from','המובאה מתוך')} <bdi dir="ltr" lang="en">${external(url,edition)}</bdi> ${t('on Sefaria','בספריא')} · ${/^http/.test(terms)?`<bdi>${external(terms,label)}</bdi>`:t(label,terms)}${alternate?' · '+t('The heading opens Wikisource, an alternate reading link.','הכותרת מפנה לוויקיטקסט, קישור חלופי לקריאה.'):''}</small>`
 }
 function sourceKey(d,k){return /^root\d+$/.test(k)&&d.origin.sources[+k.slice(4)]?+k.slice(4):-1}
 function sources(studies,d,n,topic){
  const origin=d.origin, s=origin.sources[n]
  let previous=''
  const row=origin.sources.map((r,i)=>{
   const label=previous!==r.kind?`<small>${tr(kinds[r.kind])}</small>`:''
   previous=r.kind
   return `${label}<button data-origin="${i}" aria-pressed="${i===n}">${tr(r.ref)}</button>`
  }).join('')
  const card=(q,i,tag)=>`<a href="${href(address(q.id,i))}" data-origin-study="${q.id}" data-origin="${i}"><strong>${topic(q)} ${icon('arrow',13)}</strong><small>${tr(q.origin.sources[i].ref)} · ${tag}</small></a>`
  const related=[]
  if(s){
   for(const q of studies){
    if(q===d)continue
    const a=q.origin.sources
    let i=a.findIndex(r=>r.url===s.url||r.ref[0].split(' ·')[0]===s.ref[0].split(' ·')[0])
    if(i>=0)related.push([0,card(q,i,t('same passage','אותו מקור'))])
    else if(s.book){
     i=a.findIndex(r=>r.book===s.book&&r.chapter===s.chapter)
     if(i>=0)related.push([1,card(q,i,t('same chapter','אותו פרק'))])
     else{
      i=a.findIndex(r=>r.book===s.book)
      if(i>=0)related.push([2,card(q,i,t('same book','אותו ספר'))])
     }
    }
   }
  }
  const next=origin.sources[n+1]
  const heritage=d.id==='cm-7-11'?`<p class="or-heritage">${t('Jethro is revered in Druze tradition as Nabi Shuʿayb. This study follows the Jewish legal sources.','במסורת הדרוזית יתרו הוא הנביא שועייב. עיון זה עוקב אחר מקורות ההלכה היהודית.')} ${external('https://www.gov.il/en/pages/focus-on-israel-the-druze-in-israel',t('Background','רקע'))}</p>`:''
  return `<section class="or-roots" aria-label="${t('Biblical roots','שורשים במקרא')}">
   <div class="micro">${t('Biblical roots','שורשים במקרא')}</div><p>${tr(origin.summary)}</p>
   <div class="or-stops">${row}</div>
   ${s?`<div class="or-excerpt"><div aria-live="polite">
    <div class="micro">${tr(relation[s.relation])}</div><h3>${external(s.url,tr(s.ref))} ↗</h3>
    <blockquote dir="rtl" lang="he">${esc(s.quote)}</blockquote>${credit(d,'origin',n)}
    <p>${tr(s.note)}</p>${heritage}
    ${d.id==='cm-7-11'?`<div class="jt-steps"><a class="js-enter" href="${href('jethro/well')}">${t('Open the Jethro study','לעיון המלא על יתרו')} ${icon('arrow',16)}</a><a href="${href('trace/cm-7-11/1/7/test')}">${t('Try the two cases in Lean','לשני המקרים ב־Lean')} ${icon('arrow',14)}</a><a href="${href('trace/cm-7-11/1/5/town')}">${t('Test a town’s choice','לבדיקת בחירת הציבור')} ${icon('arrow',14)}</a></div>`:''}
    <button class="or-continue" ${next?'data-origin="'+(n+1)+'"':'data-source="0"'}>${t('Continue to','להמשך')} ${tr((next||d.sources[0]).ref).split(' ·')[0]} ${icon('arrow',14)}</button>
   </div><aside>${d.id==='cm-7-11'?traceJethro.bridge(n):related.length?`<div class="micro">${t('Related passages','מקורות קשורים')}</div>${related.sort(([a],[b])=>a-b).map(x=>x[1]).join('')}`:
    `<div class="micro">${t('Follow this question','בעקבות השאלה')}</div><p>${tr(d.question)}</p><a href="${href('trace/'+d.id+'/0/0/lean')}">${t('Try the Lean comparison','לבדיקה ב־Lean')} ${icon('arrow',14)}</a>`}</aside></div>`:''}
  </section>`
 }
 return {features,books,lines,buttons,sourceKey,sources,credit}
})()
