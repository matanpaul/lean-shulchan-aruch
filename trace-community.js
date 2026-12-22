'use strict'
// Labels refer to the scope of a specific comparison. All result values
// come from the tables evaluated by Lean in the same downloadable files.
const traceCommunity=(()=>{
 const community={
  silence:{number:1,author:'@ohavben',path:'oc-55-6/2/6',
   title:['What if two cannot answer?','מה אם שניים אינם עונים?'],
   caption:['Compare sleep and silent prayer','השוו שינה לתפילה בלחש']},
  distress:{number:2,author:'@cohenaba770',path:'oc-640-4/1/6',
   title:['Whose discomfort counts?','לפי מי מודדים צער?'],
   caption:['Compare sukkah and mourning','השוו צער בסוכה לצער באבלות']}
 }
 const subjects={'oc-55-6':'silence','oc-55-16':'silence','oc-640-4':'distress','yd-381-3':'distress'}
 const tr=pair=>esc(t(...pair))
 const path=(name,id='')=>'trace/'+(id==='yd-381-3'?'yd-381-3/1/4':community[name].path)+'/principle'
 function credit(name){
  const item=community[name]
  const url='https://github.com/matanpaul/lean-shulchan-aruch/issues/'+item.number
  return `<span class="ci-credit">${t('Question and initial Lean examples by','השאלה והדוגמאות הראשונות ב־Lean מאת')} ${name==='silence'?t('Ohav Ben Yanai','אוהב בן ינאי')+' ':''}<bdi dir="ltr">${item.author}</bdi> · <bdi>${external(url,t('Issue #','דיון ')+item.number)}</bdi></span>`
 }
 function invites(){
  return `<section class="ci-invites" aria-label="${t('Community studies','עיונים מהקהילה')}">${Object.entries(community).map(([name,item])=>
   `<div><a class="ci-start" href="${href(path(name))}"><span dir="ltr" aria-hidden="true">${originArt(item.path.split('/')[0],'invite')}</span>
    <span><strong>${tr(item.title)}</strong><small>${tr(item.caption)} ${icon('arrow',15)}</small></span></a>
    ${credit(name)}</div>`).join('')}</section>`
 }
 function study(id){
  const name=subjects[id]
  if(!name)return ''
  return `<div class="ci-byline">${credit(name)}<a class="ci-open" href="${href(path(name,id))}">${tr(community[name].caption)} ${icon('arrow',14)}</a></div>`
 }
 function lab({part,s,k}){
  const id=part+'-'+s+'-'+k,name=subjects[id]
  if(!name)return ''
  return `<details class="ci-lab" data-name="${name}"><summary>${t('Community experiment','ניסוי מהקהילה')} · ${tr(community[name].title)}</summary>
   <p>${name==='distress'?t('The Rema’s gloss in row 16 of OC 640:4 limits the claim. YD 381:3, rows 5–6 give the permission and its limits. These extra tests keep the original readings below unchanged.','באורח חיים תר״מ ד, שורה 16 בהגהה מגבילה את הטענה. ביורה דעה שפ״א ג, שורות 5–6 מציגות את ההיתר ואת סייגיו. הניסוי משאיר את הקריאות המקוריות למטה ללא שינוי.'):t('We vary the number beyond the printed example. The lab below keeps the original conditions.','בניסוי משנים את המספר מעבר לדוגמה הכתובה. במעבדה למטה נשמרים התנאים המקוריים.')}</p>
   <a class="ci-open" href="${href(path(name,id))}">${t('View sources and proof','למקורות ולהוכחה')} ${icon('arrow',14)}</a><div class="ci-mount"></div></details>`
 }
 function wireLab(){
  const el=$('.ci-lab')
  if(!el)return
  el.ontoggle=async()=>{
   const mount=el.querySelector('.ci-mount')
   if(!el.open||mount.childElementCount)return
   try{
    await loadBook('traces')
    if(!el.isConnected)return
    mount.innerHTML=experiment(el.dataset.name)
    wire(el)
   }catch{mount.textContent=t('Could not load this experiment.','טעינת הניסוי נכשלה.')}
  }
 }
 const questions=[
  ['Would people generally be distressed?','האם בני אדם בדרך כלל היו מצטערים?'],
  ['Is the diner particularly sensitive?','האם הסועד מאניני הדעת?'],
  ['Would all such peers be distressed?','האם כל אניני הדעת היו מצטערים?'],
  ['Would leaving relieve the distress?','האם היציאה תסיר את הצער?'],
  ['Is this sensitivity established?','האם ידוע שהאבל אסטניס?'],
  ['Does the mourner habitually keep clean?','האם הוא מתנהג בנקיות?'],
  ['Would going without washing cause severe distress?','האם הימנעות מרחיצה תגרום צער רב?'],
  ['Would it lead to physical illness (michush)?','האם יבוא לידי מיחוש?']
 ]
 const yn=value=>value==null?t('Unknown','לא ידוע'):value?t('Yes','כן'):t('No','לא')
 function experiment(name){
  if(!community[name])return ''
  const silent=name==='silence'
  const field=(pair,options)=>`<label><span>${tr(pair)}</span><select>${options.map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select></label>`
  const counts=Array.from({length:9},(_,i)=>[i+1,i+1])
  const fact=q=>field(q,[[1,yn(true)],[0,yn(false)],['x',yn(null)]])
  const group=(title,html)=>`<fieldset><legend>${tr(title)}</legend>${html}</fieldset>`
  return `<section class="ci-experiment" data-compare="${name}">
   <h3>${silent?t('Can two cases separate the readings?','האם שני מקרים מבחינים בין הקריאות?'):t('Change the evidence','שנו את הנתונים')}</h3>
   <p>${silent?t('Ten people are present in each case. Choose how many cannot answer. The rest can respond.','בכל מקרה נוכחים עשרה. בחרו כמה אינם יכולים לענות. האחרים יכולים לענות.'):t('Compare two separate cases. The diner has unexpected distress outside the first-night question. The mourner claims sensitivity. Leave a fact unknown to test whether the other facts settle the result.','השוו שני מקרים נפרדים. לסועד נגרם צער בלתי צפוי שלא בלילה הראשון. האבל טוען שהוא אסטניס. השאירו נתון לא ידוע ובדקו אם השאר מספיקים להכרעה.')}</p>
   <div class="ci-fields">${silent?
    field(['Asleep','ישנים'],counts)+field(['Still praying','עדיין מתפללים'],counts):
    group(['Sukkah · exemption','סוכה · פטור'],questions.slice(0,4).map(fact).join(''))+
    group(['Mourning · permission to wash','אבלות · היתר רחיצה'],questions.slice(4).map(fact).join(''))}</div>
   <div class="ci-live" aria-live="polite"></div><button type="button" class="ci-reset">${t('Reset examples','איפוס הדוגמאות')}</button>
   ${credit(name)}
   ${silent?'':`<a class="ci-open" href="${href('trace/yd-381-3')}">${t('Study the mourner’s claim','לעיון בטענת האבל')} ${icon('arrow',14)}</a>`}
  </section>`
 }
 function wire(root,initial='',save=()=>{}){
  const el=root.querySelector('.ci-experiment')
  if(!el)return
  const name=el.dataset.compare, silent=name==='silence'
  const rows=library.traces.principles[name].choices
  const inputs=[...el.querySelectorAll('select')]
  const start=silent?'22':'0111111x'
  const valid=silent?/^[1-9]{2}$/:/^[01x]{8}$/
  const set=s=>inputs.forEach((input,i)=>input.value=s[i])
  set(valid.test(initial)?initial:start)
  function render(update){
   const values=inputs.map(x=>x.value)
   const item=(label,value)=>`<div><span>${label}</span><strong>${value}</strong></div>`
   let outputs,note
   if(silent){
    const [sleep,pray]=values.map(v=>rows[+v-1])
    const pairs=[[sleep[0],pray[0]],[sleep[1],pray[1]],[sleep[3],pray[2]]]
    const labels=[t('Any minority','כל מיעוט'),t('Only one','רק אחד'),t('Depends on why','לפי הסיבה')]
    outputs=pairs.map(([a,b],i)=>item(labels[i],t('Asleep ','בשינה ')+yn(a)+' · '+t('Praying ','בתפילה ')+yn(b))).join('')
    note=new Set(pairs.map(p=>p.join())).size===3?
     t('Three different pairs of answers. Both counts are between two and four.','שלושה זוגות תשובות שונים. שני המספרים בין שניים לארבעה.'):
     t('At least two tests agree in both cases. Try counts from two to four for each.','לפחות שתי בדיקות מסכימות בשני המקרים. נסו שניים עד ארבעה בכל מקרה.')
   }else{
    // An unknown observation admits both completions. Consensus over
    // the matching Lean rows determines each answer independently.
    const matches=rows.filter(r=>values.every((v,i)=>v==='x'||r[i]===(v==='1')))
    const labels=[t('Sukkah · usual','סוכה · רגיל'),t('Sukkah · including peers','סוכה · כולל אניני דעת'),t('Mourning · washing','אבלות · רחיצה')]
    outputs=labels.map((label,i)=>{
     const b=matches[0][8+i]
     return item(label,yn(matches.every(r=>r[8+i]===b)?b:null))
    }).join('')
    note=t('Matching combinations out of 256 checked by Lean','צירופים מתאימים מתוך 256 שנבדקו ב־Lean')+' · '+matches.length
   }
   el.querySelector('.ci-live').innerHTML=`<div>${outputs}</div><p>${note}</p>`
   if(update)save(values.join(''))
  }
  el.onchange=()=>render(true)
  el.querySelector('.ci-reset').onclick=()=>{set(start);render(true)}
  render(false)
 }
 return {invites,study,experiment,wire,lab,wireLab}
})()
