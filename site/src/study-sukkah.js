'use strict'

// OC 640:1. Keep Input order and row numbers aligned with namespace Sukkah
// in ShulchanAruch/Consistency/Refinement.lean. The 14 overlapping cases
// and their surviving rows are exported in results/consistency/oc/sukkah.jsonl.
function sukkahStudy(){
 const keys=['נשים','עבדים','קטנים','טומטום ואנדרוגינוס','וכן מי שחציו עבד וחציו בן חורין']
 const labels=[t('Classed as female','נקבה ודאית'),t('Included among the enslaved','בכלל עבדים'),
  t('Minor','קטן'),t('Tumtum or androgynos','טומטום או אנדרוגינוס'),t('Partly enslaved, partly free','חציו עבד וחציו בן חורין')]
 const witness=[false,false,false,true,true]
 const source='https://www.sefaria.org/'
 const base={id:'base',name:t('Shulchan Aruch','שולחן ערוך'),basis:t('Base model','מודל הבסיס'),
  refs:[{label:t('Orach Chayim 640:1','אורח חיים תר״מ א׳'),url:sefaria('oc',640,1)}]}
 const refLabel=n=>t('640:'+n,'תר״מ '+heb(n))
 const inference=t('Model inference','הסקה במודל')
 const kaf={id:'kaf',showGrounds:true,name:t('Kaf HaChayim','כף החיים'),basis:inference,
  refs:[1,2,3,7,8].map(n=>({label:refLabel(n),
   url:source+'Kaf_HaChayim_on_Shulchan_Arukh,_Orach_Chayim.640.'+n+'.1'}))}
 const sah={id:'sah',showGrounds:true,name:t('Shulchan Aruch HaRav','שולחן ערוך הרב'),basis:inference,
  refs:[1,2,3].map(n=>({label:refLabel(n),
   url:source+'Shulchan_Arukh_HaRav,_Orach_Chayim.640.'+n}))}

 function evaluate(v){
  const [woman,servant,minor,doubt,half]=v
  const first=woman||servant||minor
  const raw=[first,doubt,half].flatMap((yes,i)=>yes?[i+1]:[])
  if((woman&&doubt)||!raw.length){
   const summary=woman?t('Incompatible categories','קטגוריות שאינן מתיישבות'):t('Outside these three clauses','מחוץ לשלוש הבבות')
   const note=woman?t('Here “women” means a definite classification. It cannot coincide with doubt about that classification.',
    '״נשים״ מציין כאן נקבה ודאית. אי אפשר לצרף לכך ספק באותו מעמד.'):
    t('Choose a category mentioned in this passage to see which clauses apply.','בחרו באחת הקבוצות המוזכרות בסעיף כדי לבחון אילו דינים חלים.')
   return {summary,voices:[base,kaf,sah].map(w=>({...w,action:t('No result','אין תוצאה'),force:'',grounds:summary,note,rows:[],focus:[]}))}
  }
  // A free side lifts only the exemption associated with enslavement.
  // Both readings preserve doubt. HaRav retains row 2 alone in the mixed case.
  const exempt=woman||minor||(servant&&!half)
  const mixed=!exempt&&doubt&&half
  const sit=t('Sit in the sukkah','ישיבה בסוכה')
  const free=t('Partial freedom','צד החירות')
  const uncertain=t('Doubt about status','ספק במעמד')
  const exemption=t('Exempt','פטור')
  const duty=t('Duty stated without qualification','חיוב סתמי')
  const because=t('Obligation out of doubt','חיוב מספק')
  const both=t('Doubt and partial freedom','ספק וצד החירות')
  const reasons=indices=>indices.map(i=>labels[i]).join(' · ')
  const active=v.flatMap((on,i)=>on?[i]:[])
  const conflict=first&&(doubt||half)
  const original={...base,rows:raw,focus:active,
   action:conflict?t('Exemption and duty','פטור וחיוב'):first?exemption:sit,
   force:conflict?t('Overlapping clauses','חפיפה בין הדינים'):first?t('Exemption','פטור'):doubt&&half?t('Doubt and an unqualified duty','חיוב מספק וחיוב סתמי'):doubt?because:duty,
   grounds:first?reasons(active):doubt&&half?both:doubt?uncertain:free,
   note:mixed?t('A tumtum or androgynos must sit because of doubt. The text also obligates a person who is partly free. What happens when both descriptions apply?',
    'טומטום ואנדרוגינוס חייבים מספק. גם מי שחציו עבד וחציו בן חורין חייב. מה הדין כששני התיאורים חלים על אדם אחד?'):
    raw.length>1?t('The clauses describe each category separately. How do they apply to one person who falls into several categories?',
     'הסעיף דן בכל קבוצה בנפרד. מה הדין כשאדם אחד נכלל בכמה קבוצות?'):
    t('This study concerns the Torah obligation to sit in the sukkah. Blessings and education are separate questions.',
     'כאן נבדקת חובת הישיבה בסוכה מן התורה. ברכה וחינוך הם שאלות נפרדות.')}
  const focus=exempt?active.filter(i=>i===0||i===2||(i===1&&!half)):active.filter(i=>i>=3)
  const result={rows:exempt?[1]:mixed?[2,3]:doubt?[2]:[3],focus,action:exempt?exemption:sit,
   force:exempt?t('Torah exemption','פטור מן התורה'):doubt?because:duty,
   grounds:exempt?reasons(focus):mixed?both:doubt?uncertain:free}
  const note=exempt?
   minor?t('The exemption for a minor stands independently. Education is a separate question.',
     'פטור הקטן עומד בפני עצמו. שאלת החינוך נידונה בנפרד.'):
   woman?t('The exemption for women remains even when the person is partly free.',
     'פטור נשים עומד בעינו גם כשיש צד חירות.'):
    t('With no free side, the exemption for an enslaved person applies independently of any doubt about sex.',
     'בהיעדר צד חירות, פטור העבד חל גם כשיש ספק במין.'):
   doubt?t('For a tumtum or androgynos, doubt about the obligation leads to sitting in the sukkah. The blessing is a separate question.',
    'טומטום ואנדרוגינוס חייבים לשבת בסוכה מספק. שאלת הברכה נידונה בנפרד.'):
    t('The free side gives rise to the duty to sit. This reading checks for an independent exemption first.',
     'צד החירות מחייב בישיבה. בקריאה זו בודקים תחילה אם יש פטור עצמאי.')
  const left={...kaf,...result,note:mixed?t('This reading keeps both grounds. Partial freedom adds a reason to sit while the doubt remains.',
   'בקריאה זו שני הטעמים נשמרים. צד החירות מוסיף טעם לישיבה והספק בעינו עומד.'):note}
  const right={...sah,...result,note}
  if(mixed)Object.assign(right,{rows:[2],focus:[3],grounds:uncertain,
   note:t('The same doubt applies to the free side. This reading keeps only the obligation arising from doubt.',
    'אותו ספק חל גם על צד החירות. בקריאה זו נשאר רק החיוב מספק.')})
  const summary=mixed?t('Same action, different grounds','אותו מעשה, טעמים שונים'):
   exempt?t('Both readings preserve the exemption','שתי הקריאות משמרות את הפטור'):
   doubt?t('Both require sitting out of doubt','שתיהן מחייבות ישיבה מספק'):
    t('Both derive the duty from partial freedom','שתיהן מחייבות מצד החירות')
  return {summary,voices:[original,left,right]}
 }
 return {id:'sukkah',part:'oc',s:640,k:1,keys,labels,initial:[...witness],example:witness,
  title:t('A seat in the sukkah','מקום בסוכה'),
  traceIds:['kaf','sah'],
  exampleText:t('An adult is partly enslaved and partly free. Their status as a tumtum or androgynos also raises a doubt. What grounds the obligation to sit?','גדול שהוא טומטום או אנדרוגינוס וגם חציו עבד וחציו בן חורין. מאיזה טעם הוא חייב לשבת בסוכה?'),
  question:t('Can two readings require sitting in the sukkah for different reasons?','האם שתי קריאות מחייבות ישיבה בסוכה מטעמים שונים?'),
  exampleLabel:t('Show where the reasons differ','הצגת ההבדל בטעמים'),
  draw:sukkahStudyDrawing,marks:{0:[284,356],1:[516,356],2:[450,302],3:[275,178],4:[525,178]},evaluate,
  valid:v=>!(v[0]&&v[3]),
  toggle(v,i){
   const next=[...v]
   next[i]=!v[i]
   if(next[i]&&(+i===0||+i===3))next[3-i]=false
   return next
  }}
}

// Front elevation. The two pendants echo the symbols in the paired study
// for rows 2 and 3, with the smaller chair from the study of rows 1 and 2.
function sukkahStudyDrawing(v){
 const metal=d=>traced(d,brass,1.5,'url(#metal)')
 const wall=traced('M96 92H704V353H96Z',brass,1.8,'url(#shade)')+
  repeat(31,i=>traced('M'+(100+i*20)+' 94v258',patina,.85))+
  repeat(2,i=>engrave(i?704:96,88,metal('M-10 0H10V273H-10ZM-16 255H16V274H-16Z')+rosette(0,21,15)))
 const palm=traced('M0 0Q-52 -26 -57 -76Q-2 -59 0 0Z',brass,1.6,'#1d3430')+
  traced('M0 0L-52 -70M-12 -16l-18 -4M-23 -31l-18 -5M-35 -47l-13 -4M-12 -16l1 -17M-23 -31l-1 -17M-35 -47l-1 -12',patina)
 const canopy=repeat(2,i=>`<g transform="translate(${i*800} 0) scale(${i?-1:1} 1)">`+
  repeat(9,j=>engrave(121+35*j,91,palm))+'</g>')+
  metal('M63 81H737V101H63Z')+traced('M76 91H724',paper,2)+rosette(400,91,21)
 const pendant=(i,x)=>hot(i,engrave(x,206,traced('M0 -105V-66',pale,2)+
  ring(0,0,67,brass,paper,2)+ring(0,0,60,brass,'url(#cross)')+ring(0,0,48,brass,paper)+
  (!v[i]?rosette(0,0,30):i===3?beam(0,-10,56)+lettering(0,24,'?',70):
   metal('M0 -38A38 38 0 0 0 0 38Z')+ring(0,0,38,brass))+
  hitBox(-75,-78,150,151)))
 const plaque=(i,x)=>hot(i,engrave(x,332,
  traced('M-92 0L-74 -27H74L92 0L74 27H-74Z',v[i]?pale:patina,1.8,v[i]?'url(#shade)':paper)+
  lettering(0,10,i?t('Enslaved','עבדים'):t('Women','נשים'),t(28,34),v[i]?pale:patina)+hitBox(-92,-39,184,78)))
 const seat=hot(2,engrave(400,365,group(0,0,v[2] ? .7 : 1,
  traced('M-54 -62V-166Q-54 -205 0 -221Q54 -205 54 -166V-62Z',brass,2,paper)+
  traced('M-46 -73V-166Q-46 -192 0 -211Q46 -192 46 -166V-73Z',brass,1.4,'url(#cross)')+
  rosette(0,-154,33)+metal('M-67 -76H67V-58H-67ZM-57 -58H-42V0H-57ZM42 -58H57V0H42Z')+
  traced('M-42 -24H42',brass,4))+hitBox(-75,-223,150,225)))
 return wall+canopy+plaque(0,218)+plaque(1,582)+seat+pendant(3,218)+pendant(4,582)
}
