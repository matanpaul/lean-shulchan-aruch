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
   `<button data-book="${book}" class="tt-node or-book ${paths.includes(d)?'tt-in':''}" style="top:${y/4}%" aria-pressed="${selected?.book===book}" title="${name(book)} · ${paths.length} ${t('of 17 studies','מתוך 17 עיונים')}"><i></i><span>${name(book)} <bdi>${paths.length}</bdi></span></button>`).join('')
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
    <blockquote dir="rtl" lang="he">${esc(s.quote)}</blockquote>
    <p>${tr(s.note)}</p>${heritage}
    <button class="or-continue" ${next?'data-origin="'+(n+1)+'"':'data-source="0"'}>${t('Continue to','להמשך')} ${tr((next||d.sources[0]).ref).split(' ·')[0]} ${icon('arrow',14)}</button>
   </div><aside>${related.length?`<div class="micro">${t('Related passages','מקורות קשורים')}</div>${related.sort(([a],[b])=>a-b).map(x=>x[1]).join('')}`:
    `<div class="micro">${t('Follow this question','בעקבות השאלה')}</div><p>${tr(d.question)}</p><a href="${href('trace/'+d.id+'/0/0/lean')}">${t('Try the Lean comparison','לבדיקה ב־Lean')} ${icon('arrow',14)}</a>`}</aside></div>`:''}
  </section>`
 }
 function bench(){
  const traits=[['Wisdom','חכמה'],['Humility','ענווה'],['Fear of God','יראה'],['Aversion to gain','שנאת ממון'],['Love of truth','אהבת האמת'],['Public esteem','אהבת הבריות להם'],['Good name','שם טוב']]
  return `<section class="or-bench"><h3>${t('Build a panel of three','הרכיבו בית דין של שלושה')}</h3>
   <p>${t('Toggle a quality for a judge. How many boxes can you check while leaving every judge one short?','שנו מידה אצל אחד הדיינים. כמה משבצות אפשר לסמן כך שלכל דיין עדיין תחסר מידה?')}</p>
   <table class="ti-table"><thead><tr><th>${t('Quality','מידה')}</th>${[1,2,3].map(j=>`<th scope="col">${t('Judge','דיין')} ${j}</th>`).join('')}</tr></thead>
   <tbody>${traits.map((p,i)=>`<tr><th scope="row">${tr(p)}</th>${[0,1,2].map(j=>`<td><label><input type="checkbox" aria-label="${tr(p)} · ${t('Judge','דיין')} ${j+1}" ${i%3!==j?'checked':''}></label></td>`).join('')}</tr>`).join('')}</tbody></table>
   <div class="or-presets"><button data-matrix="rotate">${t('Rotate omissions','החסרה בסבב')}</button><button data-matrix="limit">${t('18 of 21','18 מתוך 21')}</button><button data-matrix="all">${t('Check all','סימון הכול')}</button></div>
   <p class="or-report" aria-live="polite"></p></section>`
 }
 function wireBench(d,initial,custom,changed){
  const board=$('.or-bench')
  const cells=[...board.querySelectorAll('input')]
  const presets=[
   i=>true,
   i=>i%3!==Math.floor(i/3)%3,
   i=>i%3===0,
   i=>i>=3
  ]
  const update=()=>{
   const min=Math.min(...Array.from({length:7},(_,r)=>cells.slice(r*3,r*3+3).filter(b=>b.checked).length))
   const total=cells.filter(c=>c.checked).length
   const complete=[0,1,2].filter(j=>cells.every((b,k)=>k%3!==j||b.checked)).length
   const [majority,each]=d.results[3-min].map(b=>b?t('Yes','כן'):t('No','לא'))
   board.querySelector('.or-report').textContent=t(`${total}/21 · All seven qualities in ${complete} of 3 judges. At least two per quality? ${majority}. All seven in each? ${each}.`,`${total}/21 · כל השבע אצל ${complete} מתוך 3 דיינים. לפחות שניים לכל מידה? ${majority}. כל השבע בכל דיין? ${each}.`)
   return 3-min
  }
  const set=(preset,bits='')=>{
   cells.forEach((c,i)=>c.checked=bits?bits[i]==='1':presets[preset](i))
   return update()
  }
  const edit=()=>{
   const result=update()
   const exact=cells.every((c,i)=>c.checked===presets[result](i))
   changed(result,exact?'':cells.map(c=>Number(c.checked)).join(''))
  }
  board.onchange=edit
  for(const button of board.querySelectorAll('button'))button.onclick=()=>{
   if(button.dataset.matrix==='limit'){
    cells.forEach((c,i)=>c.checked=i%3!==Math.floor(i/3))
    edit()
    return
   }
   const i=button.dataset.matrix==='all'?0:1
   set(i)
   changed(i,'')
  }
  const result=set(initial,custom)
  if(custom)changed(result,custom)
  return set
 }
 return {features,books,lines,buttons,sourceKey,sources,bench,wireBench}
})()
