'use strict'

// OC 276:1, rows 1 and 4. The two readings in rules/commentary/competition.tsv
// select opposite rows only within the overlap. disputes.tsv further requires
// a single lamp sufficient for both readers for a documented disagreement.
function lampStudy(){
 const c=comparisons.find(x=>x.id==='276-1-1-4')
 const keys=Object.keys(c.labels)
 const example=keys.map(k=>c.states[0].facts[k])
 const forbidden=t('Forbidden','אסור')
 const permitted=t('Permitted','מותר')
 const outside=t('Outside this dispute','מחוץ למחלוקת זו')
 const model=t('Model only','במודל בלבד')
 const source={label:t('Orach Chayim 276:1','אורח חיים רע״ו א׳'),url:sefaria('oc',276,1)}
 return {
  id:'lamp',part:'oc',s:276,k:1,title:c.title[lang],
  traceIds:['ma','nishmat_adam'],
  exampleText:t('A non-Jew lights a single lamp on Shabbat for himself and a Jew. It gives enough light for both. May the Jew use it?','נכרי הדליק בשבת נר אחד לצורכו ובשביל ישראל. הנר מספיק לשניהם. האם מותר לישראל ליהנות מאורו?'),
  question:t('A non-Jew lights a lamp on Shabbat. May a Jew use the light if the lamp was lit for both of them?',
   'נכרי הדליק נר בשבת לצורכו וגם בשביל ישראל. האם מותר לישראל ליהנות מאורו?'),
  labels:keys.map((k,i)=>i===0?t(c.labels[k],'נכרי הדליק את הנר'):t(c.labels[k],k)),
  initial:[...example],example,exampleLabel:t('Show where they disagree','הצגת המחלוקת'),
  draw:v=>lightScene(c,v),marks:{1:[600,267],5:[470,132],6:[200,267]},
  evaluate(v){
   const facts=Object.fromEntries(keys.map((k,i)=>[k,v[i]]))
   const [rule,exception]=compareHits(c,facts,false)
   const both=rule&&exception
   const shared=both&&compareHits(c,facts,true).every(Boolean)
   const summary=shared?t('The readings disagree','המפרשים חולקים'):
    both?t('Only the models diverge here','כאן ההבדל הוא במודל בלבד'):
    rule?t('Only the prohibition applies','רק האיסור חל'):
    exception?t('Only the exception applies','רק ההיתר חל'):
    t('Neither rule applies','שני הכללים אינם חלים')
   const reason=both?t('The lighter intended both uses','המדליק התכוון לשניהם'):
    rule?t('Lit for a Jew','הדליק בשביל ישראל'):
    v[2]?t('Lit for a sick Jew','הדליק לצורך חולה ישראל'):
    exception?t('Lit for personal use','הדליק לצורכו'):
    t('Neither condition is met','אף תנאי לא התקיים')
   const note=shared?
    t('The Mishnah Berurah explains why sharing one lamp requires no extra work. What if the lighter intended both uses from the start?',
     'המשנה ברורה מסביר מדוע נר אחד מספיק לרבים בלי תוספת מלאכה. מה הדין כשהמדליק התכוון לשניהם מלכתחילה?'):
    both?t('The two modeled readings still diverge. The documented dispute concerns one lamp that gives enough light for both readers.',
     'שתי הקריאות במודל עדיין נפרדות. המחלוקת המתועדת עוסקת בנר אחד שמספיק לשני הקוראים.'):
    t('This comparison tests just two clauses. The commentators are compared when the prohibition and the exception both apply.',
     'כאן נבדקות שתי לשונות בלבד. משווים את המפרשים כשגם האיסור וגם ההיתר חלים באותו מקרה.')
   return {summary,voices:[
    {id:'base',name:t('Shulchan Aruch','שולחן ערוך'),basis:t('Base model','מודל הבסיס'),
     action:both?t('Both rules apply','שתי הלשונות חלות'):rule?forbidden:exception?permitted:t('No match','אין התאמה'),
     grounds:reason,note,rows:rule&&!exception?[1]:exception&&!rule?[4]:[1,4],focus:[1,6],
     refs:shared?[source,{label:t(c.refs[0].label,c.refs[0].he),url:c.refs[0].url}]:[source]},
    {id:'ma',showGrounds:true,name:t('Magen Avraham','מגן אברהם'),basis:shared?t('Direct view','עמדה מפורשת'):both?model:t('Scope','תחולה'),
     action:both?forbidden:outside,grounds:t('Intent to benefit a Jew','כוונה להיטיב עם ישראל'),
     note:t('In the shared-lamp case, the prohibition applies because the lighter had a Jew in mind, even though he also needed the lamp himself.',
      'במקרה של נר אחד לשניים, ההנאה אסורה מפני שהנכרי התכוון בפירוש גם לישראל, אף שהדליק לצורכו.'),
     rows:[1],focus:[1],refs:[{label:t('Magen Avraham 276:6','מגן אברהם רע״ו ס״ק ו׳'),url:'https://www.sefaria.org/Magen_Avraham.276.6'}]},
    {id:'nishmat_adam',showGrounds:true,name:t('Nishmat Adam','נשמת אדם'),basis:shared?t('Reported view','עמדה מובאת'):both?model:t('Scope','תחולה'),
     action:both?permitted:outside,grounds:t('The lighter’s own need','צורכו של המדליק'),
     note:t('Nishmat Adam gives priority to the lighter’s own need. Biur Halacha quotes this view and says only that those who rely on it need not be challenged.',
      'לפי נשמת אדם עיקר ההדלקה הוא לצורך המדליק. ביאור הלכה מביא עמדה זו ומסתפק באמירה שאין למחות במקילים.'),
     rows:[4],focus:[6],refs:[{label:t('Biur Halacha 276:2:4','ביאור הלכה רע״ו ב׳, ד׳'),url:'https://www.sefaria.org/Biur_Halacha.276.2.4'}]}
   ]}
  }
 }
}
