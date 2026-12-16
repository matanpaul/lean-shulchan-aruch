'use strict'
// Notes describe the passage. Computed interpretations apply to a particular overlap.
function ocCitation(ref){
 const work=ref.slice(0,ref.lastIndexOf(' ')),num=ref.slice(work.length+1)
 const short=work.split(' on Shulchan')[0].split(', Orach')[0]
 const names={
  'Mishnah Berurah':'משנה ברורה','Biur Halacha':'ביאור הלכה','Magen Avraham':'מגן אברהם',
  'Turei Zahav':'ט״ז',"Be'er HaGolah":'באר הגולה','Kaf HaChayim':'כף החיים',
  'Arukh HaShulchan':'ערוך השולחן','Eliyah Rabbah':'אליה רבה','Shulchan Arukh HaRav':'שולחן ערוך הרב',
  'Chokhmat Shlomo':'חכמת שלמה',"Sha'arei Teshuvah":'שערי תשובה',"Ba'er Hetev":'באר היטב',
  'Chashukei Chemed on Gittin':'חשוקי חמד על גיטין','Beur HaGra':'ביאור הגר״א',
  'Kavod Beit HaKnesset 502':'כבוד בית הכנסת 502','Pesachim':'פסחים','Rashi on Pesachim':'רש״י על פסחים',
  'Bartenura on Pirkei Avot':'ברטנורא על פרקי אבות'
 }
 const name=t(short,names[short]),number=t(num,num.replace(/(\d+)a/,'$1 ע״א').replace('p.','עמ׳ '))
 return {name,label:name+' '+number,number,url:library.meta.ocStudies.refs[ref]}
}
function ocNotes(s,k,rows){
 const types={direct:t('Direct view','עמדה מפורשת'),scope:t('Scope','תחולה'),context:t('Context','הקשר'),
  dispute:t('Dispute','מחלוקת'),cross:t('Parallel','מקבילה'),related:t('Related dispute','מחלוקת סמוכה')}
 return library.meta.ocStudies.notes[s+'-'+k].map(n=>{
  const ref=ocCitation(n.ref)
  return {id:n.id,kind:n.second?'context':'note',name:n.second?types.related:ref.name,
   basis:t('Passage note','הערה לסעיף'),action:n.second?t('Two sources','שני מקורות'):types[n.kind]+' · '+ref.number,
   grounds:n.second?t('Separate question','שאלה נפרדת'):ref.label,note:t(n.en,n.he),rows,focus:[],
   refs:n.second?[ref,ocCitation(n.second)]:[ref]}
 })
}
function readingBasis(kind){
 return {inference:t('Model inference','הסקה במודל'),scope:t('Scope test','בדיקת תחולה'),
 direct:t('Direct view','עמדה מפורשת'),pending:t('Open question','שאלה פתוחה'),
 disputed:t('Disputed','במחלוקת'),answer:t('Answer','מענה'),referral:t('Related rule','דין אחר')}[kind]
}
function ocAuthor(key){
 const names={mb:'Mishnah Berurah',ma:'Magen Avraham',kaf:'Kaf HaChayim',taz:'Taz',
  shaarei_teshuvah:'Sha’arei Teshuvah citing Sha’agat Aryeh',chayei_adam:'Chayei Adam',
  nishmat_adam:'Nishmat Adam',chokhmat_shlomo:'Chokhmat Shlomo',chashukei_chemed:'Chashukei Chemed',
  gra:'Vilna Gaon',bach:'Bach',ahs:'Arukh HaShulchan',sah:'Shulchan Aruch HaRav'}
 return t(names[key],library.meta.ocStudies.authors[key].split(' כפי')[0].split(' וביאור')[0])
}
function ocPairedStudy(c){
 const research=library.meta.ocStudies.pairs[c.id]
 const fields={...c.labels,...research?.labels}
 const keys=Object.keys(fields),labels=keys.map(k=>t(fields[k],k))
 const factsFor=v=>Object.fromEntries(keys.map((k,i)=>[k,v[i]]))
 const input=fs=>keys.map(k=>!!(fs[k]??research?.initial[k]??c.states[0].facts[k]))
 const initial=input(research?.initial||c.states[0].facts)
 const example=research?initial:input(c.states.at(-1).facts)
 const note=ocNotes(c.s,c.k,c.pair)
 const refs=c.refs.map(r=>({label:t(r.label,r.he),url:r.url}))
 const all=t('Both rules apply','שתי הלשונות חלות'),none=t('Neither rule applies','שתי הלשונות אינן חלות')
 const third=t('A third clause applies','חל גם דין שלישי')
 const outside=t('Outside the overlap','מחוץ לחפיפה')
 const subset=flags=>c.pair.filter((n,i)=>flags[i])
 const subject=flags=>flags.every(Boolean)?all:!flags.some(Boolean)?none:c.rows[flags.indexOf(true)].outcome[lang]
 const descriptions=c.rows.map(r=>t(r.gloss,r.excerpt))
 const explain=flags=>descriptions.filter((_,i)=>flags[i]).join(' · ')||c.question[lang]
 const presetIds=research?research.readings.map(a=>a.author):['proposal']
 const marks=v=>comparisonPins(c,v)
 function evaluate(v){
  const fs=factsFor(v)
  const before=compareHits(c,fs,false),after=compareHits(c,fs,true)
  const match=g=>ruleEngine.matches(g,fs)===true
  const eligible=research&&research.need.every(match)&&!research.avoid.some(match)
  const extra=eligible&&research.other.some(match)
  const confirmed=eligible&&research.dispute&&match(research.dispute.facts)
  const focus=flags=>Object.keys(marks(v)).map(Number).filter(i=>c.rows.some((r,j)=>flags[j]&&r.when.includes(keys[i])))
  const base={id:'base',name:t('Shulchan Aruch','שולחן ערוך'),basis:t('Original rules','כללי המקור'),action:subject(before),
   grounds:c.question[lang],note:explain(before),refs:[{label:cite(c),url:sefaria(c.part,c.s,c.k)}],rows:subset(before),focus:focus(before)}
  const proposal={id:'proposal',kind:'model',name:t('Proposed reading','קריאה מוצעת'),basis:basisName(c.basis),action:subject(after),
   grounds:explain(after),note:c.note[lang],refs,rows:subset(after),focus:focus(after)}
  let summary=subject(after)
  const voices=[base]
  if(research){
   const decisions=new Set(),gaps=new Set()
   for(const a of research.readings){
    const flags=[a.left.some(match),a.right.some(match)]
    if(eligible&&!extra&&flags[0]!==flags[1])decisions.add(flags.indexOf(true))
    if(eligible&&!extra&&!flags.some(Boolean))gaps.add(a.author)
    const cited=['chayei_adam','nishmat_adam','bach','shaarei_teshuvah'].includes(a.author)
    const basis=cited&&a.basis==='direct'?t('Reported view','עמדה מובאת'):readingBasis(a.basis)
    voices.push({id:a.author,name:ocAuthor(a.author),basis,applies:!!eligible,
     action:eligible?extra?third:subject(flags):outside,left:flags[0],right:flags[1],
     grounds:eligible?extra?third:explain(flags):t('This test requires both original rules.','הבדיקה מחייבת תחולה של שתי הלשונות במקור.'),
     note:t(a.en,a.note),refs:a.refs.map(ocCitation),rows:eligible?subset(flags):c.pair,focus:focus(flags)})
   }
   summary=!eligible?subject(before):confirmed?t('Documented disagreement','מחלוקת מתועדת'):
    extra?third:decisions.size===2?t('The models diverge','תוצאות המודלים שונות'):
    decisions.size?t('A reading separates the rules','יש קריאה המפרידה בין הכללים'):t('No single answer','אין תשובה יחידה')
   for(const [i,p] of research.paths.entries()){
    const live=eligible&&(p.target==='pair'||gaps.has(p.target))&&p.terms.some(match)
    const title=p.target==='pair'?t('Further study','עיון נוסף'):t('Gap','פער')+' · '+ocAuthor(p.target)
    voices.push({id:'path'+i,name:title,basis:readingBasis(p.kind),kind:'path',applies:!!live,
     action:t(p.gloss.en,p.gloss.he),grounds:live?t('Applies here','חל כאן'):t('Different facts','מקרה אחר'),
     note:t(p.gloss.note,p.note),refs:p.refs.map(ocCitation),rows:c.pair,focus:[],preset:input(p.witness)})
   }
  }
  return {summary,voices:[...voices,proposal,...note]}
 }
 return {id:'oc-'+c.id,comparison:c.id,part:'oc',s:c.s,k:c.k,title:c.title[lang],question:c.question[lang],
  exampleText:c.question[lang],labels,keys,initial,example,traceIds:presetIds,
  exampleLabel:t('Show the tested case','הצגת המקרה שנבדק'),draw:v=>comparisonDrawing(c,v),marks:marks(initial),
  pins:marks,evaluate}
}
