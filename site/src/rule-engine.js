'use strict'
// Local evaluator for the conditional, operational rows returned by
// Orach.Detail.triggered. Unknown inputs stay distinct from false and zero.
const ruleEngine=(()=>{
 const notes=new Set(['definition','reason','reference','illustration'])
 const natural=n=>Number.isSafeInteger(n)&&n>=0
 const valid=(field,v)=>field.numeric?natural(v):typeof v==='boolean'
 const compare={'<':(x,n)=>x<n,'≤':(x,n)=>x<=n,'=':(x,n)=>x===n,'≥':(x,n)=>x>=n}

 function parse(when){
  if(!when)return []
  return when.split('+').map(group=>{
   const negative=group.startsWith('!')
   const tests=group.slice(negative?1:0).split('~').map(term=>{
    const match=term.match(/^([^!<≤=≥]+)(?:([<≤=≥])(0|[1-9][0-9]*))?$/)
    if(!match||(match[2]&&!natural(+match[3])))throw new Error('Invalid test '+term)
    return {label:match[1],op:match[2]||null,bound:match[2]?+match[3]:null}
   })
   return {negative,tests}
  })
 }

 function compile(page){
  const fields=new Map(),rules=[]
  for(const [index,row] of (page.rows||[]).entries()){
   if(!row.when||notes.has(row.role))continue
   const groups=parse(row.when)
   rules.push({index,row,groups})
   for(const group of groups)for(const {label,op,bound} of group.tests){
    if(!fields.has(label))fields.set(label,{label,numeric:!!op,thresholds:[]})
    const field=fields.get(label)
    if(field.numeric!==!!op)throw new Error('Inconsistent input type for '+label)
    if(op&&!field.thresholds.includes(bound))field.thresholds.push(bound)
   }
  }
  for(const field of fields.values())field.thresholds.sort((a,b)=>a-b)
  return {fields:[...fields.values()],rules,page}
 }

 function test({label,op,bound},facts){
  const value=Object.hasOwn(facts,label)?facts[label]:null
  if(!op)return typeof value==='boolean'?value:null
  return natural(value)?compare[op](value,bound):null
 }
 function groupValue({negative,tests},facts){
  let unknown=false
  for(const term of tests){
   const value=test(term,facts)
   if(value===true)return !negative
   if(value===null)unknown=true
  }
  return unknown?null:negative
 }
 function combine(values){
  return values.includes(false)?false:values.includes(null)?null:true
 }
 function matches(when,facts={}){
  return combine(parse(when).map(group=>groupValue(group,facts)))
 }
 function evaluate(model,facts={}){
  return model.rules.map(rule=>{
   const values=rule.groups.map(group=>groupValue(group,facts))
   const result=combine(values)
   const status=result===true?'supported':result===false?'failed':'unknown'
   return {...rule,values,status}
  })
 }
 // Profile exclusions flag combinations separately. They never override
 // what triggered would return for a given list of facts.
 function exclusions(page,facts={}){
  return (page.avoid||[]).filter(([expr])=>matches(expr,facts)===true).map(([,reason])=>reason)
 }

 // Solve just the requested row. Try one alternative of a positive group,
 // or disprove every alternative of a negative group. For natural numbers
 // a boundary and its neighbors represent all changes in comparison results.
 function example(model,index){
  const rule=model.rules.find(r=>r.index===index)
  if(!rule)return null
  const avoid=(model.page.avoid||[]).map(([expr])=>parse(expr))
  const facts=Object.create(null)
  function search(){
   const values=rule.groups.map(g=>groupValue(g,facts))
   if(values.includes(false)||avoid.some(gs=>gs.every(g=>groupValue(g,facts)===true)))return null
   const group=rule.groups[values.indexOf(null)]
   if(!group)return {...facts}
   for(const term of group.tests){
    const {label,op,bound}=term
    if(Object.hasOwn(facts,label))continue
    const choices=new Set()
    if(op){
     const cuts=model.fields.find(f=>f.label===label).thresholds
     for(const n of [bound,...cuts])for(const x of [n,n-1,n+1])if(natural(x))choices.add(x)
    }else choices.add(!group.negative)
    for(const value of choices){
     facts[label]=value
     if(test(term,facts)!==group.negative){
      const result=search()
      if(result)return result
     }
     delete facts[label]
    }
    if(group.negative)break
   }
   return null
  }
  return search()
 }

 // A positional fragment uses explicit Boolean and natural-number tokens.
 // Invalid input invalidates the whole fragment instead of moving positions.
 function encode(model,facts={}){
  const values=model.fields.map(field=>{
   const v=facts[field.label]
   return !valid(field,v)?'_':field.numeric?String(v):v?'y':'n'
  })
  while(values.at(-1)==='_')values.pop()
  return values.join('.')
 }
 function decode(model,code){
  if(!code||typeof code!=='string')return {}
  const values=code.split('.')
  if(values.length>model.fields.length)return {}
  const entries=[]
  for(const [i,token] of values.entries()){
   if(token==='_')continue
   const field=model.fields[i]
   const v=token==='y'?true:token==='n'?false:/^(0|[1-9][0-9]*)$/.test(token)?+token:null
   if(!valid(field,v))return {}
   entries.push([field.label,v])
  }
  return Object.fromEntries(entries)
 }
 function lean(part,s,k,facts={}){
  if(!Object.hasOwn(library.meta.rules,part)||!natural(s)||!natural(k))throw new Error('Invalid address')
  const module=library.meta.books[part].module
  const args=Object.entries(facts).filter(([,v])=>v!=null).map(([label,v])=>{
   const value=natural(v)?'.amount '+v:v===true?'.yes':v===false?'.no':'.missing'
   return '('+JSON.stringify(label)+', '+value+')'
  })
  const address=part+String(s).padStart(3,'0')+'_'+k
  return ['import ShulchanAruch.'+module+'.Details','open ShulchanAruch.Orach ShulchanAruch.Orach.Detail'+
    (part==='oc'?'':' ShulchanAruch.'+module+'.Detail'),'',
    '#eval (triggered '+address+' none ['+args.join(',\n  ')+']).map Clause.outcome'].join('\n')
 }

 // Short editorial glosses for the model controls, separate from edition text.
 const glossary=new Map(Object.entries({
  "אגוזים מוסכמים":"Nuts agreed upon",
  "אגוזים שנמסרו":"Nuts delivered",
  "אונאה בפרוטות":"Overcharge in perutot",
  "אילנות לחלק הקטן ביותר":"Trees in the smallest share",
  "איני יודע":"Judges who are unsure",
  "בירורי קהל":"Community representatives",
  "בנים בשעת הצוואה":"Sons at the time of the will",
  "בנים שנוספו":"Additional sons",
  "בעלי המצר הארוך":"Owners on the long boundary",
  "גובה המעקה בטפחים":"Parapet height in handbreadths",
  "גיל הבן בשנים":"Son’s age in years",
  "גיל הוולד בחודשים":"Child’s age in months",
  "גיל הילד בשנים":"Child’s age in years",
  "גיל הקטן בשנים":"Minor’s age in years",
  "דיינים":"Judges",
  "דיינים מתחילה":"Original judges",
  "דינר זהב שווה בדינרי כסף":"Value of a gold dinar in silver dinars",
  "דינרים":"Dinars",
  "דפים פתוחים":"Open pages",
  "הודאה בחצאי פרוטה":"Amount admitted in half-perutot",
  "חודשי היעדרות":"Months absent",
  "חודשי מרד":"Months of refusal",
  "חודשים בבגרותה עד הקידושין":"Months from majority to betrothal",
  "חודשים שלמים מן המיתה":"Full months since death",
  "ימי הודעה":"Days of notice",
  "ימי חיי הולד":"Days the child survived",
  "ימי נידוי":"Days under a ban",
  "ימי נידוי ראשון":"Days of the first ban",
  "ימים ממיתת היבם":"Days since the death of the levir",
  "ימים שלמים בין המיתה למעשה":"Full days from death to the act",
  "ימים שלמים בין המיתה לנישואין":"Full days from death to marriage",
  "כסף בפרוטות":"Money in perutot",
  "כפירה בחצאי פרוטה":"Amount denied in half-perutot",
  "כתובה בזוזים":"Ketubah in zuz",
  "ליטרין מוסכמים":"Agreed litrin",
  "ליטרין של שעורים":"Litrin of barley",
  "מזוזות או שטרות שנמצאו":"Mezuzot or documents found",
  "מזכים":"Votes to acquit",
  "מחייבים":"Votes to hold liable",
  "מחיר":"Price",
  "מחיר בדינרי כסף":"Price in silver dinars",
  "מחיר בסלעים":"Price in selaim",
  "מנערים":"People shaking",
  "מספר דורות":"Generations",
  "מספר הדיינים":"Number of judges",
  "מספר המועדים":"Number of appointed times",
  "מספר הנוכחים בשומה":"People present at valuation",
  "מספר העיניים שאינו רואה בהן":"Eyes without sight",
  "מספר פעמים":"Number of times",
  "מספר ראשי הנזק שנתקיימו":"Applicable heads of damages",
  "מספר שותפים":"Number of partners",
  "מרחק הידיים מן הארץ בטפחים":"Height of hands above ground in handbreadths",
  "מרחק מהאילן באמות":"Distance from tree in cubits",
  "מרחק מהכותל בטפחים":"Distance from wall in handbreadths",
  "מרחק מן התקרה באמות":"Distance from ceiling in cubits",
  "מתוכם טפחי מים":"Water depth in handbreadths",
  "נותרו מימי ההודעה בחג":"Days of notice remaining at the festival",
  "נפחתו תקרת בית הבד בטפחים":"Collapse of the oil press roof in handbreadths",
  "עובי המעזיבה בטפחים":"Thickness of roof covering in handbreadths",
  "עומק בטפחים":"Depth in handbreadths",
  "פיקדון בחצאי פרוטה":"Deposit in half-perutot",
  "קבין לזריעת חלק פרדס בארץ ישראל":"Kav of seed for an orchard share in Israel",
  "קבין לזריעת חלק שדה בארץ ישראל":"Kav of seed for a field share in Israel",
  "קוראים":"Readers",
  "רווח שורות בין החתימה לשיטה האחרונה":"Blank lines between signature and final line",
  "שהה בשוק בסוף שלוש השנים בימים":"Days in the market at the end of three years",
  "שווי":"Value",
  "שווי בפרוטות שלמות באבדה":"Lost item value in whole perutot at loss",
  "שווי בפרוטות שלמות במציאה":"Lost item value in whole perutot at discovery",
  "שווי לאחר ירידה":"Value after decrease",
  "שווי לאחר עלייה":"Value after increase",
  "שותפים בבית":"Partners in the house",
  "שותפים בעלי שיעור חלוקה":"Partners with a divisible share",
  "שיעור הזיז בטפחים":"Projection in handbreadths",
  "שנות חזקה":"Years of possession",
  "שנות חזקה בקרקע":"Years of possession of land",
  "שנות נישואין":"Years of marriage",
  "שנות שתיקה ללא תביעה":"Years without a claim",
  "שנים מלאות":"Full years",
  "שנים שלמות ללא תביעת מזונות":"Full years without a maintenance claim",
  "שנים שלמות מן הנישואין":"Full years since marriage",
  "שנת הנישואין":"Year of marriage",
  "תביעה בחצאי פרוטה":"Claim in half-perutot",
  "ללמוד תורה":"For Torah study",
  "לישא אשה":"To marry",
  "פחות משוה פרוטה":"Less than one perutah",
  "הוזקקו תחילה לשוה פרוטה":"The court began with a claim worth a perutah",
  "שעת הסכנה":"A time of danger",
  "לילה":"Night",
  "שבת":"Shabbat",
  "יום טוב":"Festival day",
  "ערב שבת":"Eve of Shabbat",
  "ערב יום טוב":"Festival eve",
  "חול המועד":"Intermediate festival day",
  "חצר":"Courtyard",
  "חיגר":"Impaired mobility",
  "כוונת שומע":"Listener intends to fulfill the mitzvah",
  "כוונת משמיע":"Blower intends to include the listener",
  "המתעסק בתקיעת שופר להתלמד":"Practicing the shofar",
  "וכן השומע מן המתעסק":"Listening to someone practicing",
  "וכן התוקע לשורר":"Blowing for music",
  "ולא נתכוון לתקיעת מצוה":"No intent to fulfill the mitzvah",
  "מספר כלים":"Number of vessels",
  "אכל בשר":"Ate meat",
  "דקות מהאכילה":"Minutes since eating",
  "בשר בין השיניים":"Meat between the teeth",
  "לעס לתינוק":"Chewed food for a child",
  "הסיר בשר מבין השיניים":"Removed meat from between the teeth",
  "סילק":"Finished the meal",
  "בירך ברכת המזון":"Recited Grace After Meals",
  "קינוח":"Cleansed the mouth",
  "הדחה":"Rinsed",
  "ברכה כדי לאכול גבינה":"Recited Grace After Meals in order to eat cheese",
  "ידו משגת":"Can afford to meet the need",
  "אחוז הנתינה":"Percentage given",
  "חישוב חומש":"Calculating one fifth",
  "שנה ראשונה":"First year",
  "שעת מיתה":"At the time of death",
  "כספי מעשר":"Tithe money",
  "ננעלות בלילה":"Doors locked at night",
  "ראויות להינעל":"Doors can be locked",
  "שאם משוקעות בעפר":"Doors embedded in earth",
  "ואחר שעשה לה תיקון דלתות":"After fitting the doors",
  "שבת":"Shabbat",
  "יום טוב":"Festival",
  "אשה":"Woman",
  "בדיעבד":"After the fact",
  "ובדיעבד":"After the fact",
  "חול המועד":"Intermediate days of the festival",
  "מים":"Water",
  "יחיד":"Individual",
  "שעת הדחק":"Pressing circumstances",
  "תנור":"Oven",
  "סומא":"Blind person",
  "נשים":"Women",
  "בזמן הזה":"Present day",
  "טעה":"Made a mistake",
  "תשעה באב":"Tisha B’Av",
  "המודר הנאה מחבירו":"Barred by a vow from benefiting from another",
  "פורים":"Purim",
  "שחרית":"Morning prayer",
  "חכם":"Sage",
  "ראש חודש":"Rosh Chodesh",
  "מנחה":"Minchah",
  "מבושל כל צרכו":"Fully cooked",
  "אין לו מה יאכל":"Has nothing to eat",
  "איסור דרבנן":"Rabbinic prohibition",
  "עירבו":"Established an eruv",
  "ראש חדש שחל להיו' בשבת":"Rosh Chodesh falls on Shabbat",
  "מי שאין לו יין בליל פסח":"No wine on Passover night",
  "חוץ לארץ":"Outside the Land of Israel",
  "חנוכה":"Hanukkah",
  "כירה":"Stove",
  "עוף":"Bird",
  "בעוף":"In a bird",
  "אנדרוגינוס":"Androgynos",
  "בשבת":"On Shabbat",
  "במזיד":"Intentionally",
  "סכנת נפשות":"Life in danger",
  "ברה\"ר":"In a public domain",
  "שחט":"Slaughtered",
  "ולא נענו":"Prayers went unanswered",
  "אנוס":"Under compulsion",
  "חולה":"Ill person",
  "ראש השנה":"Rosh Hashanah",
  "ימות הגשמים":"Rainy season",
  "מבושל":"Cooked",
  "התחיל לאכול":"Began eating",
  "חולה שנפל למשכב":"Confined to bed by illness",
  "חלה כל גופו":"Whole body affected by illness",
  "לקבורה היום":"Burial today",
  "דבר האבד":"Loss if delayed",
  "י\"ד באדר ראשון":"14 Adar I",
  "עבר המחט מעבר אל עבר":"Needle passed all the way through",
  "גת זפותה":"Pitch-coated winepress",
  "ש\"צ":"Prayer leader",
  "מנודה":"Under a ban",
  "בארץ ישראל":"In the Land of Israel",
  "ספק":"Doubt",
  "נתבשל כל צרכו":"Fully cooked",
  "בשר":"Meat",
  "בלילה":"At night",
  "עובד כוכבים":"Idolater",
  "בציבור":"With the congregation",
  "ש\"צ כהן":"Prayer leader is a kohen",
  "יש שם כהנים אחרים":"Other kohanim present",
  "עשה כן":"Did so",
  "שלשה שאכלו כאחד":"Three people ate together",
  "אונן בחול":"Before burial on a weekday",
  "כזית דגן בכדי אכילת פרס":"An olive measure of grain within the time to eat a peras",
  "עשה ממנו פת":"Made bread from it",
  "יד סולדת":"Hot enough for a hand to recoil",
  "הגיע למאכל בן דרוסאי":"Cooked to the stage called ma’akhal ben Derusai",
  "פיו טוח בטיט":"Opening sealed with clay",
  "ובמוסף":"During Musaf",
  "ביד":"By hand",
  "קשר של קיימא":"Permanent knot",
  "מת מבעוד יום":"Died before nightfall",
  "תוך שלשים יום":"Within thirty days",
  "מברך בשני בתים":"Recites the blessing in two houses",
  "מברך בשלושה בתים":"Recites the blessing in three houses",
  "ארץ ישראל":"Land of Israel",
  "בי\"ט שני":"Second festival day",
  "נקבר המת":"Burial took place",
  "ולא ירדו גשמים":"No rain fell",
  "היא אחת ונראית כשתים":"One that appears as two",
  "בבהמה":"In livestock",
  "מכיר":"Recognizes",
  "יום טוב שני":"Second festival day",
  "המתפלל":"Person praying",
  "רוצה":"Wants to",
  "מובטח לחזור":"Confident of returning",
  "דילג פסוק":"Skipped a verse",
  "המטביל ידיו":"Immerses hands",
  "חמי האור":"Water heated by fire",
  "ובשבת":"On Shabbat",
  "בעל הבית עמהם":"Host present",
  "הוא שבת":"It is Shabbat",
  "קבע סעודה":"Made it a regular meal",
  "יש כזית":"At least an olive measure",
  "מחובר":"Attached",
  "בישל":"Cooked",
  "בערב שבת":"On the eve of Shabbat",
  "עצים":"Wood",
  "נר בית הכנסת":"Synagogue lamp",
  "וחשכה לו":"Night fell",
  "דבר מצוה":"For a mitzvah",
  "ואשה":"Woman",
  "מקפיד":"Particular about it",
  "מזיד":"Deliberate",
  "יותר מסאתים":"More than two se’ah",
  "לא עירבו יחד":"No shared eruv",
  "בית כנסת":"Synagogue",
  "הפסד מרובה":"Substantial loss",
  "חל בשבת":"Falls on Shabbat",
  "מין אחד":"One kind",
  "תלמיד חכם":"Torah scholar",
  "יום חמשה עשר שחל להיות בשבת":"The fifteenth falls on Shabbat",
  "ט\"ו באדר ראשון":"15 Adar I",
  "במקום הפסד מרובה":"Where substantial loss is at stake",
  "בשר בחלב":"Meat and milk",
  "ראובן שאסר הנאתו על שמעון":"Reuven forbade Shimon to benefit from him",
  "יש בו דין חלוקה":"Subject to partition",
  "מצאו בתוך התחום":"Found inside the boundary",
  "מרחק באמות":"Distance in cubits",
  "מתעטפים יחד":"People wrapping themselves together",
  "מספר כנפות":"Number of corners",
  "חוטים שלמים":"Intact threads",
  "אורך כל ראש בגודלים":"Length of each end in thumbbreadths",
  "נפסקו חוטים":"Broken threads",
  "ראשים שנחתכו":"Ends cut",
  "ימים רצופים":"Consecutive days",
  "ציציות שנשארו בכל חלק":"Fringes remaining on each part",
  "תפירות":"Stitches",
  "בתים שנפגעו":"Damaged compartments",
  "יום לאבלות":"Day of mourning",
  "מספר הפעולות מתוך הזמנה לעולם וצרירת תפילין":"Actions taken among permanent designation and wrapping tefillin",
  "חדר במרחץ":"Room in the bathhouse",
  "ברכות ביום":"Blessings per day",
  "גיל בשנים":"Age in years",
  "זכרים בני חורין גדולים שהביאו שתי שערות":"Free adult men showing two hairs",
  "מניין":"Count",
  "נותרו":"Remaining",
  "מספר חופרים":"Number of diggers",
  "פעמים":"Times",
  "מרחק לפניו במיל":"Distance ahead in mil",
  "מרחק לאחור במיל":"Distance behind in mil",
  "רוחב בטפחים":"Width in handbreadths",
  "משקל בקבין":"Weight in kav units",
  "ימים מאז המעבר":"Days since the seasonal change",
  "מכוונים לברכות הש״ץ":"People attending to the prayer leader’s blessings",
  "מספר כהנים":"Number of kohanim",
  "ימים בעיר":"Days in the city",
  "פסוקים שנקראו":"Verses read",
  "פסוקים בסך הכל":"Total verses",
  "גדולים בני חורין":"Free adults",
  "נפח בסאה":"Volume in se’ah",
  "מספר נוטלים":"Number washing hands",
  "נוטלים יחד":"People washing hands together",
  "מסובים":"Diners",
  "סועדים שהוא משמש":"Diners served",
  "גודל כל חבורה":"Size of each group",
  "בירכו לעצמם":"People who blessed separately",
  "שיעור אכילה בכזיתים":"Amount eaten in olive measures",
  "אוכלי דגן":"People eating grain",
  "מידות מים":"Measures of water",
  "מידות שהתקבלו":"Measures obtained",
  "אוכלים":"People eating",
  "מספר ברכות":"Number of blessings",
  "ימים מאז ראייה":"Days since seeing",
  "חצאי שעה זמניים":"Halves of a proportional hour",
  "יום בשבוע":"Day of the week",
  "שנות שכירות עכו\"ם":"Years of employment of a non-Jew",
  "בעלי בתים":"Householders",
  "מספר קוראים":"Number of readers",
  "ספרים שמוציאים":"Scrolls taken out",
  "מספר קרואים":"People called up",
  "פתילות":"Wicks",
  "מספר ריפויים כולל":"Total cures",
  "אורך באצבעות":"Length in fingerbreadths",
  "רוחב באצבעות":"Width in fingerbreadths",
  "רווח בטפחים":"Gap in handbreadths",
  "מרווח בטפחים":"Spacing in handbreadths",
  "מספר הנועלים":"People closing the door",
  "ימים מהלידה":"Days since birth",
  "מספר קופות":"Number of baskets",
  "קופות שמפנה":"Baskets removed",
  "גובה השורש בטפחים":"Root height in handbreadths",
  "מספר שערות":"Number of hairs",
  "מקום לאותיות":"Room for letters",
  "גובה":"Height",
  "אורך":"Length",
  "רוחב":"Width",
  "עומק":"Depth",
  "ריבוע טפחים":"Side of square in handbreadths",
  "רוחב באמות":"Width in cubits",
  "עוברים ביום":"Passersby per day",
  "ריבוע":"Side of square",
  "העברה באמות":"Distance carried in cubits",
  "מרחק מהגג":"Distance from roof",
  "עליון":"Upper",
  "תחתון":"Lower",
  "מרחק בטפחים":"Distance in handbreadths",
  "גובה חוליא":"Height of rim",
  "גובה דפנות":"Height of walls",
  "רוחב נקבים":"Width of openings",
  "רווח":"Gap",
  "שטח בסאים":"Area in beit se’ah",
  "מצטרפים":"People joining",
  "שטח בסאין":"Area in beit se’ah",
  "שובתים בתחילה":"People present at the start of Shabbat",
  "רווח טפחים":"Gap in handbreadths",
  "גובה קנים בטפחים":"Height of reeds in handbreadths",
  "טפחים":"Handbreadths",
  "מרחק מהכותל":"Distance from wall",
  "גובה מהארץ":"Height above ground",
  "אורך באמות":"Length in cubits",
  "רווח אחרי הסרת העקמימות":"Gap after removing the bend",
  "רוחב משותף":"Combined width",
  "גובה עליונה באמות":"Height of upper one in cubits",
  "גובה תחתונה בטפחים":"Height of lower one in handbreadths",
  "מרחק אנכי":"Vertical distance",
  "מרחק אופקי":"Horizontal distance",
  "גובה מהכתלים בטפחים":"Height above walls in handbreadths",
  "נטייה בטפחים":"Incline in handbreadths",
  "חצרות":"Courtyards",
  "בתים בכל חצר":"Houses per courtyard",
  "מרחק עד כותל האמצעי":"Distance to middle wall",
  "רוחב הפס בטפחים":"Width of strip in handbreadths",
  "פרצה באמות":"Breach in cubits",
  "פרצה בטפחים":"Breach in handbreadths",
  "מספר דיורים":"Number of residences",
  "ימים":"Days",
  "מרחק":"Distance",
  "שליבות":"Rungs",
  "גובה שליבה ראשונה":"Height of first rung",
  "בין שליבות":"Space between rungs",
  "גובה הכותל":"Height of wall",
  "מרחק מהמרפסת בטפחים":"Distance from balcony in handbreadths",
  "מרחק מהמרפסת":"Distance from balcony",
  "ישראלים בחצר":"Jews in the courtyard",
  "ביצים":"Eggs",
  "רמונים":"Pomegranates",
  "אפרסקים":"Peaches",
  "חצרות ישראל":"Jewish courtyards",
  "מספר רועים":"Number of shepherds",
  "מרחק ראשים":"Distance between ends",
  "מרחק בשלישי אמה":"Distance in thirds of a cubit",
  "מרחק לכל חיצון":"Distance to each outer one",
  "רווח חיצונים בניכוי האמצעי בשלישי אמה":"Gap between outer ones excluding the middle, in thirds of a cubit",
  "מרחק חוט":"Distance of line",
  "מרחק לבית":"Distance to house",
  "אמות תחתיו":"Cubits underneath",
  "מרחק אליו באמות":"Distance to it in cubits",
  "גיל":"Age",
  "מרחק ראשון למזרח":"First distance eastward",
  "ימים מיום המולד":"Days since lunar conjunction",
  "ימים שעברו":"Days elapsed",
  "חודשי מגורים":"Months of residence",
  "כיכרות שהונחו":"Loaves left",
  "כיכרות שנמצאו":"Loaves found",
  "שעה ביום":"Hour of the day",
  "שעת השריפה":"Hour of burning",
  "זמן בלי עסק בדקות":"Minutes without handling",
  "יום לעומר":"Day of the Omer",
  "התכוון לומר":"Intended count",
  "סיים ואמר":"Final count spoken",
  "יום הפסח":"Day of Passover",
  "נושאים":"Carriers",
  "עומק מקורי בטפחים":"Original depth in handbreadths",
  "ימי תענית רצופים שאוכל בלילות":"Consecutive fast days with meals at night",
  "מתענים בבית הכנסת":"People fasting in synagogue",
  "מתענים בעיר":"People fasting in town",
  "רגלי":"People on foot",
  "מתים":"Deaths",
  "חודש מניסן":"Month counting from Nisan",
  "יום בחודש":"Day of month",
  "יום התענית":"Fast day",
  "שעת אכילה רגילה":"Usual mealtime",
  "ימים ללידה":"Days since childbirth",
  "גובה המטה":"Height of bed",
  "רוחב גג":"Width of roof",
  "קנים":"Reeds",
  "גובה מהמטה":"Height above bed",
  "רוחב עליון":"Upper width",
  "אויר בטפחים":"Open space in handbreadths",
  "סכום בטפחים":"Total in handbreadths",
  "גובה חלל בטפחים":"Interior height in handbreadths",
  "מרחק מכותל שני באמות":"Distance from second wall in cubits",
  "יום":"Day",
  "יום החג":"Day of festival",
  "יום חנוכה":"Day of Hanukkah",
  "יום ראש חודש בשבוע":"Weekday of Rosh Chodesh",
  "יום באדר":"Day of Adar",
  "שחיטות בפני חכם ומומחה":"Slaughters witnessed by a qualified scholar",
  "סימנים שנשחט רובם":"Simanim with a majority cut",
  "אורך הסכין בצווארים":"Length in neck widths",
  "ראשים כאחד":"Heads together",
  "מספר הכליות":"Number of kidneys",
  "כליות שלא הקטינו":"Kidneys that did not shrink",
  "צלעות גדולות שנשברו מחציין ולמעלה כלפי השדרה":"Large ribs broken in the half nearer the spine",
  "טפחים מכריסה למקום הנפילה":"Handbreadths from the belly to the landing place",
  "גובה המקום בטפחים":"Height of the place in handbreadths",
  "שעות מהנפילה":"Hours since the fall",
  "אמות שהלכה":"Cubits walked",
  "גיל בימים":"Age in days",
  "שעות שריית הבשר":"Hours soaking the meat",
  "שעות בלא מליחה":"Hours without salting",
  "בהמות בעדר":"Animals in the herd",
  "שנים שלמות":"Full years",
  "חודשים שלמים":"Full months",
  "שעות מהגמילה":"Hours since weaning",
  "מספר כולכיות":"Number of kulkiyot",
  "חודשים משנעקר הפרי":"Months since the fruit was picked",
  "תולעים שנמצאו":"Worms found",
  "ימים שלמים בין ההטלות":"Full days between layings",
  "ימים משנולד ספק טרפות":"Days since doubt arose about a terefah",
  "חלקי חלב כנגד אחד":"Parts of milk per one part",
  "חלקי היתר כנגד אחד":"Permitted parts per one part",
  "חלקים עם הכחל כנגד אחד":"Parts including the udder per one part",
  "חלקי דגים כנגד אחד":"Parts of fish per one part",
  "ביצי היתר":"Permitted eggs",
  "זיתי היתר":"Permitted olive measures",
  "זיתי היתר עם החלב":"Permitted olive measures in the pot with fat",
  "זיתי היתר עם הדם":"Permitted olive measures in the pot with blood",
  "חלקים כנגד השומן":"Parts relative to the fat",
  "שעות שרייה":"Hours soaking",
  "קדרות היתר":"Pots of permitted food",
  "מספר אותיות":"Number of letters",
  "ימים למפרע":"Days counted back",
  "פעם בתימוד":"Round of dilution",
  "יחס החרצנים והזגים ליין שנפל מהסל":"Ratio of seeds and skins to wine falling from the basket",
  "יחס מי הקנקן ליין שבצלוחית":"Ratio of water in the jug to wine in the flask",
  "יחס החרצנים והזגים והענבים לקילוח":"Ratio of seeds, skins and grapes to the stream",
  "מספר עובדי הכוכבים":"Number of idolaters",
  "שכר היין בפרוטות":"Payment for wine in perutot",
  "ימי שהיית היין":"Days the wine remained",
  "שעות שהיית המים":"Hours the water remained",
  "חודשי יישון הכלים":"Months aging the vessels",
  "מספר קנים":"Number of reeds",
  "מספר מקבלים":"Number of recipients",
  "מספר מלאכות חסרות":"Tasks remaining",
  "ראיות לקביעה":"Occurrences establishing a pattern",
  "פעמים לעקירה":"Occurrences to undo a pattern",
  "יום להפלגה":"Day of the interval",
  "עונות משהזקינה ללא ראייה":"Periods without a sighting since old age",
  "ראיות קודמות":"Previous sightings",
  "ימי ההפסקה":"Days of interruption",
  "יום לטבילה":"Day of immersion",
  "מספר השערות":"Number of hairs",
  "סאה במקוה":"Se’ah in the mikveh",
  "לוגין מים שאובים שנפלו":"Log measures of drawn water added",
  "לוגין שאובים שנותרו":"Log measures of drawn water remaining",
  "לוגין החסרים במקוה":"Log measures missing in the mikveh",
  "אורך המשכה בטפחים":"Length of channeling in handbreadths",
  "סאה במקוה הראשון":"Se’ah in the first mikveh",
  "סאה במקוה השני":"Se’ah in the second mikveh",
  "ימי ישיבה בעיר":"Days living in town",
  "חודשי ישיבה בעיר":"Months living in town",
  "ימי ההדרה":"Days of the vow",
  "שיעור האכילה בזיתים":"Amount eaten in olive measures",
  "תינוקות":"Children",
  "הלכות בענין אחד":"Laws on one subject",
  "סעודות שיש לו":"Meals available",
  "זוזים":"Zuz coins",
  "ימי מזון שיש לו":"Days of food available",
  "גובי הקופה":"Community fund collectors",
  "מחלקי הקופה":"Community fund distributors",
  "גובי התמחוי":"Food relief collectors",
  "מחלקי התמחוי":"Food relief distributors",
  "אנשים המצויים למילה":"People present for circumcision",
  "דפים":"Columns",
  "אותיות":"Letters",
  "מקום":"Space",
  "שיטות":"Lines",
  "טעויות":"Errors",
  "טעויות לדף":"Errors per column",
  "מרחק מהמת מבית קברות או מבית הכסא באמות":"Distance from a body, cemetery or privy in cubits",
  "יום המגורים":"Day of residence",
  "גובה מזוזות בטפחים":"Height of doorposts in handbreadths",
  "גובה הפתח בטפחים":"Doorway height in handbreadths",
  "מספר מזוזות":"Number of mezuzot",
  "מרחק מהמשקוף בטפחים":"Distance from lintel in handbreadths",
  "שנה לחנטה":"Year of fruit formation",
  "חלקי היתר כנגד תוספת":"Permitted parts relative to the increase",
  "עפר בטפחים":"Soil in handbreadths",
  "גפנים":"Vines",
  "שורות":"Rows",
  "גפנים בשורה":"Vines per row",
  "גובה המדרגה בטפחים":"Step height in handbreadths",
  "רוחב המחול באמות":"Width of the vineyard perimeter in cubits",
  "גובה הגדר בטפחים":"Fence height in handbreadths",
  "רוחב הגדר בטפחים":"Fence width in handbreadths",
  "קרחת באמות":"Clearing in cubits",
  "רוחב השביל באמות":"Path width in cubits",
  "רביעיות לסאה":"Revi’it measures per se’ah",
  "שורות למין":"Rows per species",
  "מספר מינים":"Number of species",
  "תכיפות":"Stitches",
  "שווי בסלעים":"Value in sela coins",
  "יום לחיים":"Day of life",
  "יום הפטירה":"Day of death",
  "יום פטירת האב":"Day of the father’s death",
  "זכרים":"Males",
  "נקבות":"Females",
  "שנה":"Year",
  "שנת לקיטה":"Year of picking",
  "שנה במחזור":"Year of cycle",
  "מספר כבשים":"Number of sheep",
  "משקל בסלעים":"Weight in sela units",
  "גיזה מזערית בסלעים":"Minimum fleece weight in sela units",
  "התראות":"Warnings",
  "חודשים":"Months",
  "עובי העפר בין הארונות בטפחים":"Thickness of soil between coffins in handbreadths",
  "המרחק בין הגגות בטפחים":"Distance between roofs in handbreadths",
  "יום חיי התינוק":"Infant’s day of life",
  "יום מות הראשון":"Day of first death",
  "יום מות השני":"Day of second death",
  "יום לאבלם":"Day of their mourning",
  "סעודה":"Meal",
  "ימים שלמים לחיי הקטן":"Full days of the child’s life",
  "יום האבלות":"Day of mourning",
  "רגלים שעברו":"Pilgrimage festivals elapsed",
  "שבוע":"Week",
  "ימים מהליקוט":"Days since gathering"
 }))
 function gloss(label){
  if(glossary.has(label))return glossary.get(label)
  if(typeof factNames!=='undefined'&&Object.hasOwn(factNames,label))return factNames[label]
  // These unpointed terms carry unrelated meanings in different passages.
  if(['חול','ישן','קטנים'].includes(label))return
  if(typeof library!=='undefined')for(const item of library.meta.comparisons||[]){
   if(item.labels&&Object.hasOwn(item.labels,label))return item.labels[label]
  }
 }
 return {compile,matches,evaluate,exclusions,example,encode,decode,lean,gloss}
})()
