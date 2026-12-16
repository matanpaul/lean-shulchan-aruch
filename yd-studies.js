'use strict'
// Each side is a disjunction of guard strings. [] never holds, [''] always holds.
function ydStudies(){
 const results={
  valid:t('Kosher','כשר'),invalid:t('Disqualified','טרף'),
  allowed:t('Allowed','מותר'),permitted:t('Permitted','מותר'),forbidden:t('Forbidden','אסור'),
  left:t('To the left','לשמאלו'),right:t('To the right','לימינו'),
  first_pool:t('First pool','מקום הנפילה הראשונה'),drawn_pool:t('Pool with drawn water','המקווה השאוב'),
  full_pool:t('Full pool','המקווה המלא'),none:t('No retroactive attribution','אין תלייה למפרע'),
  buy_high:t('Buy above market','קנייה ביוקר'),sell_high:t('Sell above market','מכירה ביוקר'),
  buy_low:t('Buy below market','קנייה בזול'),sell_low:t('Sell below market','מכירה בזול'),
  relevant:t('Topic first','שאלה בעניין תחילה'),practical:t('Practical need first','מעשה תחילה'),
  law:t('Law first','הלכה תחילה'),midrash:t('Midrash first','מדרש תחילה'),
  inference:t('A fortiori first','קל וחומר תחילה'),
  retention_yes:t('Memory endures','לא במהרה שוכח'),retention_no:t('Soon forgotten','במהרה שוכח'),
  redeem_yes:t('Redemption','פדיון'),redeem_no:t('Redemption excluded','אין פודים'),
  freedom_yes:t('Release','יציאה לחירות'),freedom_doubt:t('Release uncertain','ספק יציאה לחירות'),
  witnesses:t('Witnesses','עדים'),evidence_or_immersion:t('Proof or immersion','ראיה או טבילה'),
  sage:t('Sage first','חכם תחילה'),scholar:t('Scholar first','תלמיד חכם תחילה'),woman:t('Woman first','אשה תחילה')
 }
 const basis={direct:t('Direct view','עמדה מפורשת'),inference:t('Model inference','הסקה במודל'),scope:t('Scope test','בדיקת תחולה')}
 const local=pair=>t(...pair)
 const references=refs=>refs.map(r=>({...r,label:local(r.label)}))
 return library.meta.ydStudies.map(c=>{
  const {id,part,s,k,keys,rows,gap,initial,example,panels}=c
  const title=local(c.title),question=local(c.question),labels=c.labels.map(local)
  const choices=c.results.map(r=>results[c.issue+'_'+r]||results[r])
  const art=ydArt(id,keys)
  const money=keys.indexOf('זוזים'),upper=keys.indexOf('זוזים≥200')
  const inPanel=t('Both clauses','שתי הלשונות'),outside=t('Outside this comparison','מחוץ להשוואה זו')
  const gapLabel=t('Unanswered','ללא מענה')
  const context=v=>labels.filter((_,i)=>v[i]).join(' · ')||t('No facts selected','לא נבחרו נתונים')
  const switchFacts=(v,i)=>{
   const next=[...v]
   next[i]=!v[i]
   if(i===upper&&next[i])next[money]=true
   if(i===money&&!next[i])next[upper]=false
   return next
  }
  function evaluate(v){
   const facts=Object.fromEntries(keys.map((key,i)=>[key,v[i]]))
   // Representatives of the three intervals defined by the source thresholds.
   if(money>=0)facts['זוזים']=v[upper]?200:v[money]?50:0
   const matches=term=>ruleEngine.matches(term,facts)===true
   const within=p=>p.need.every(matches)&&!p.avoid.some(matches)
   const live=within(panels[0])&&!(money>=0&&v[upper]&&!v[money])
   const third=panels[0].other.some(matches)
   const pins=Object.keys(art.marks).map(Number)
   const pair=choices.join(' · ')
   const base={id:'base',name:t('Shulchan Aruch','שולחן ערוך'),basis:t('Base model','מודל הבסיס'),
    action:!live?outside:gap?gapLabel:third?t('Multiple clauses','כמה לשונות'):inPanel,
    grounds:pair,note:!live?t('This study tests only the stated overlap or gap. Restore the example to see the readings in their tested setting.',
      'ההשוואה מוגבלת לחפיפה או לפער שהוגדרו. חזרו לדוגמה כדי לעיין בקריאות בתחום הנבדק.'):
     gap?t('None of the original clauses answers this case. The second study examines only what the first group of readings left open.',
       'אין תשובה באף אחת מלשונות הסעיף למקרה זה. העיון הנוסף בוחן רק את מה שנותר בלי מענה בהשוואה הראשונה.'):
     t('The two clauses apply to the same facts in the model. Each proposed reading tests which conclusions remain.',
       'במודל שתי הלשונות חלות על אותם נתונים. כל קריאה בוחנת אילו מסקנות נשארות בתוקף.'),
    refs:[{label:cite(c),url:sefaria(part,s,k)}],rows,focus:pins}
   const voices=[base],resolved=new Set()
   let overlap=false,unanswered=false
   panels.forEach((p,round)=>{
    const applies=live&&within(p)
    for(const r of p.readings){
     const left=applies&&r.left.some(matches),right=applies&&r.right.some(matches)
     const single=left!==right
     const chosen=left?0:1
     if(single&&!third)resolved.add(chosen)
     if(left&&right)overlap=true
     if(applies&&!left&&!right)unanswered=true
     const action=!live?outside:!applies?t('Addressed in first study','נענה בבדיקה הראשונה'):
      third?t('Additional rule applies','חל כלל נוסף'):single?choices[chosen]:left?inPanel:gapLabel
     const dependencies=new Set([...r.left,...r.right].flatMap(term=>term.split(/[!~+]/)))
     const focus=pins.filter(i=>dependencies.has(keys[i]))
     const source=r.author==='pri_chadash_via_kaf'?t('Reported view','עמדה מובאת'):basis[r.basis]
     voices.push({id:r.author,authorKey:r.author,name:local(r.name),action,
      basis:round?source+t(' · Further study',' · עיון נוסף'):source,
      grounds:!applies?outside:single?choices[chosen]:left?pair:t('No conclusion from this pair','אין הכרעה בזוג זה'),
      note:local(r.note),refs:references(r.refs),rows:single&&!gap?[rows[chosen]]:rows,
      focus:focus.length?focus:pins,applies,left,right,round})
    }
   })
   for(const r of c.related){
    voices.push({id:'related',kind:'context',name:local(r.name),basis:t('Related source','מקור מקביל'),
     action:t('Context only','להקשר בלבד'),grounds:title,note:local(r.note),refs:references(r.refs),rows,focus:[]})
   }
   const summary=!live?outside:third?t('Another rule also applies','גם כלל נוסף חל'):
    resolved.size>1?t('The models diverge','הקריאות במודל נפרדות'):
    resolved.size===0?overlap?t('The overlap remains','החפיפה נשארת'):t('The question remains open','השאלה נותרת פתוחה'):
    overlap||unanswered?t('Some readings give one answer','בחלק מהקריאות יש תשובה אחת'):
    t('One result across the applicable readings','תוצאה אחת בכל הקריאות החלות')
   return {summary,voices}
  }
  const demo=evaluate(example).voices.filter(a=>a.applies)
  const traceIds=[...new Set([demo.find(a=>a.left&&!a.right),demo.find(a=>a.right&&!a.left),...demo].filter(Boolean).map(a=>a.id))].slice(0,2)
  return {id,part,s,k,title,question,exampleText:question,keys,labels,initial,example,traceIds,
   exampleLabel:t('Show a tested case','הצגת מקרה שנבדק'),context,toggle:switchFacts,...art,evaluate}
 })
}
