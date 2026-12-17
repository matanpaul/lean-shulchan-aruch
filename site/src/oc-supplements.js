'use strict'

// Three gaps in the main reading (results/consistency/oc/gap.md) and the
// review control in 325:11. These are finite examples of the numeric domains.
// The notes remain separate from the result of the encoded source rows.
function ocSupplements(){
 const gap=t('No matching rule','אין כלל מתאים')
 const open=t('Question left open','השאלה נשארת פתוחה')
 const title=t('Shulchan Aruch','שולחן ערוך')
 const publicArea=t('Public domain','רשות הרבים')
 const privateArea=t('Private domain','רשות היחיד')
 const karmelit=t('Karmelit','כרמלית')
 const exempt=t('Exempt area','מקום פטור')
 const context=t('Context','הקשר')
 function study(s,k,d){
  const {notes,original,...info}=d
  const location={part:'oc',s,k}
  const rows=[...new Set(notes.flatMap(n=>n.rows))]
  const commentary=ocNotes(s,k,rows)
  const base={name:title,basis:t('Base model','מודל הבסיס'),id:'base',
   focus:Object.keys(d.marks).map(Number),refs:[{label:cite(location,true),url:sefaria('oc',s,k)}]}
  return {id:'note-'+s+'-'+k,...location,...info,
   exampleLabel:t('Explore the example','עיון בדוגמה'),
   initial:[...d.example],traceIds:commentary.map(a=>a.id),
   evaluate(v){
    const {summary,action,grounds,note,match,detail=[]}=original(v)
    const voices=commentary.map((a,i)=>({...a,...notes[i],...detail[i]}))
    return {summary,voices:[{...base,action,grounds,note,rows:match.length?match:rows},...voices]}
   }}
 }
 return [
  study(55,22,{
   title:t('Five short of ten','חסרים חמישה למניין'),
   question:t('When can a town require its residents to pay to complete a minyan?','מתי כופים על תושבי העיר לשלם על השלמת מניין?'),
   exampleText:t('Only five remain for the High Holy Days. Does an established local custom extend this far?','רק חמישה נשארו בימים הנוראים. האם מנהג הכפייה המקומי חל גם כאן?'),
   example:[true,true,true,true],
   labels:[t('High Holy Days','ימים נוראים'),t('An established, public custom of compulsion','מנהג קבוע ומפורסם לכוף'),
    t('One more person absent beyond the first two','חסר אדם נוסף מלבד השניים'),t('Two more people absent','חסרים שניים נוספים')],
   marks:{0:[416,79],1:[635,145],2:[578,303],3:[461,303]},draw:quorumPlate,
   notes:[{focus:[2,3],rows:[1,2,3,4]},{focus:[2,3],rows:[3,4]}],
   original([holy,custom,one,two]){
    const missing=2+Number(one)+2*Number(two)
    const row=!holy?1:missing===2?3:!custom?2:missing<=4?4:0
    const grounds=t(missing+' missing from the minyan','חסרים למניין · '+missing)
    const action=row===0?gap:row<=2?t('No compulsion','אין כופים'):t('Payment can be compelled','כופים לשלם')
    const note=t('On the High Holy Days the text covers one or two missing, and extends to three or four under an established custom. With five missing and that custom in place, no encoded rule answers.',
     'בימים הנוראים הסעיף עוסק בחיסרון של אחד או שניים, ובמנהג קבוע גם בשלושה או ארבעה. כשהמנהג קיים וחסרים חמישה אין תשובה בכללים שנבדקו.')
    return {summary:grounds+' · '+action,action,grounds,note,match:row?[row]:[],
     detail:[{action:missing===2?t('Eight present','שמונה נוכחים'):t('Outside the eight or nine case','מחוץ למקרה של שמונה או תשעה')},{action:t('Count all participants','סופרים את כלל המשתתפים')}]}
   }
  }),
  study(325,11,{
   title:t('One ramp for everyone','כבש אחד לכולם'),
   question:t('When does knowing the person who did the work matter for benefiting on Shabbat?','מתי היכרות עם עושה המלאכה משפיעה על ההנאה בשבת?'),
   exampleText:t('A non-Jew built a ramp for his own use. If one ramp is enough for everyone, does acquaintance matter?','נכרי עשה כבש לצורכו. אם כבש אחד מספיק לכולם, האם היכרות עמו משנה את הדין?'),
   example:[true,false],labels:[t('The worker knows the beneficiary','מכירו'),t('Concern about extra work for the beneficiary','חשש שירבה בשבילו')],
   marks:{0:[317,83],1:[565,213]},draw:rampPlate,
   notes:[{focus:[0,1],rows:[6,7,12]},{focus:[0,1],rows:[6,7,8,12]}],
   original([known,risk]){
    const row=known?(risk?6:12):0
    const action=row===12?t('Permitted','מותר'):row===6?t('Forbidden','אסור'):t('Outside this pair','מחוץ לזוג הכללים')
    const grounds=!known?t('No acquaintance','אינו מכירו'):risk?t('Concern about adding work','חשש לתוספת מלאכה'):t('One ramp suffices','כבש אחד מספיק')
    const note=t('Both clauses here require acquaintance. The concern about extra work separates them. If they do not know one another, the comparison no longer applies. Other clauses address that case.',
     'שתי הלשונות הנבדקות כאן מניחות היכרות. החשש לתוספת מלאכה מבדיל ביניהן. בלי היכרות השוואה זו אינה חלה ויש לעיין בשאר הסעיף.')
    return {summary:grounds+' · '+action,action,grounds,note,match:row?[row]:[],
     detail:[{action:t('Awareness of need','ידיעת הצורך')},{action:t('Concern about a future Shabbat','חשש לשבת אחרת')}]}
   }
  }),
  study(345,10,{
   title:t('A ledge in the street','משטח ברחוב'),
   question:t('Does a platform become part of the public domain simply because it can support a load?','האם משטח הנוח להנחת משא נעשה בכך רשות הרבים?'),
   exampleText:t('A ledge is nine handbreadths high and one wide. Nobody rests a load on it. How is it classified?','משטח בגובה תשעה טפחים וברוחב טפח אחד. איש אינו מכתף עליו. באיזו רשות הוא?'),
   example:[false,false,false,false],
   labels:[t('Lower to eight handbreadths','הנמכה לשמונה טפחים'),t('Raise to ten handbreadths','הגבהה לעשרה טפחים'),
    t('At least four by four handbreadths','ארבעה על ארבעה טפחים לפחות'),t('People actually rest loads on it','רבים מכתפים עליו בפועל')],
   marks:{0:[207,198],1:[207,88],2:[500,300],3:[536,102]},draw:ledgePlate,
   toggle(v,i){
    const next=v.slice()
    next[i]=!v[i]
    if(i<2&&next[i])next[1-i]=false
    return next
   },
   notes:[{focus:[3],rows:[4]},{focus:[2],rows:[2,3,6,7]},{focus:[3,2],rows:[4]}],
   original([low,high,wide,used]){
    if(low&&high)return {summary:t('Choose one height','בחרו גובה אחד'),action:gap,grounds:open,note:t('A single ledge has one height.','למשטח גובה אחד.'),match:[]}
    const h=high?10:low?8:9
    const row=low?(wide?2:3):high?(wide?6:7):used?4:0
    const action=[gap,publicArea,karmelit,exempt,publicArea,publicArea,privateArea,exempt][row]
    const grounds=t(h+' handbreadths high, '+(wide?4:1)+' wide','גובה '+h+' · רוחב '+(wide?4:1)+' טפחים')
    const note=t('The main reading treats a height of nine separately. The public must actually use the surface for loads. Without that use, none of the main clauses here assigns a domain.',
     'בקריאה העיקרית גובה תשעה נידון בנפרד. נדרש שימוש בפועל של הרבים לכתף משא. בלעדיו אין באחת מן הבבות העיקריות כאן סיווג לרשות.')
    const nine=h===9?(used?publicArea:t('Public domain ruled out','אינו רשות הרבים')):t('Concerns nine only','לגובה תשעה בלבד')
    return {summary:action,action,grounds,note,match:row?[row]:[],detail:[{action:nine},{action:wide?t('Both dimensions suffice','שני הממדים מספיקים'):t('Too narrow','הרוחב חסר')},{action:nine}]}
   }
  }),
  study(345,11,{
   title:t('The narrow pit','גומא צרה'),
   question:t('What happens at ten handbreadths of depth when the opening is narrow?','מה דינה של גומא בעומק עשרה טפחים כשרוחבה חסר?'),
   exampleText:t('An empty pit in the street is ten handbreadths deep but only one wide. Which domain is it?','גומא ריקה ברחוב עמוקה עשרה טפחים ורוחבה טפח אחד בלבד. מה דינה?'),
   example:[true,false],labels:[t('Ten handbreadths deep instead of nine','עומק עשרה טפחים במקום תשעה'),t('Four handbreadths wide instead of one','רוחב ארבעה טפחים במקום טפח')],
   marks:{0:[229,291],1:[554,94]},draw:pitPlate,
   notes:[{focus:[0],rows:[4]},{focus:[0,1],rows:[3,4]}],
   original([deep,wide]){
    const row=deep?(wide?4:0):wide?2:3
    const action=[gap,publicArea,karmelit,exempt,privateArea][row]
    const grounds=t((deep?10:9)+' handbreadths deep, '+(wide?4:1)+' wide','עומק '+(deep?10:9)+' · רוחב '+(wide?4:1)+' טפחים')
    const note=t('The clause for a depth of ten specifies a width of four. At a smaller width the main model has no matching clause. The Mishnah Berurah explicitly classifies the narrow pit.',
     'הסעיף מתנה את דין העומק של עשרה ברוחב ארבעה. כשהרוחב חסר אין כלל מתאים במודל העיקרי. המשנה ברורה מסווג במפורש את הגומא הצרה.')
    return {summary:row?action:t('The commentary supplies a classification','הפירוש משלים את הסיווג'),action,grounds,note,match:row?[row]:[],
     detail:[{action:t('A separate case with filling','דיון נפרד במילוי')},{action:wide?context:exempt}]}
   }
  })
 ]
}

// Read the missing count directly from ten arched lights. Two openings
// always stay dark and the right-hand banks model the additional absences.
function quorumPlate([holy,custom,one,two]){
 const arch=(i,on)=>engrave(82+i*70,235,
  traced('M-34 102V-11Q-34 -41 0 -66Q34 -41 34 -11V102Z',pale,1.5,'url(#hatch)')+
  traced('M-26 94V-10Q-26 -37 0 -52Q26 -37 26 -10V94Z',brass,1.4,paper)+
  traced('M-19 65H19L8 74H-8ZM-13 77H13V94H-13Z',pale,1,'url(#metal)')+
  (on?flame(0,62,.93):traced('M0 64V52',patina,2))+hitBox(-32,-59,64,160))
 const bank=(start,count,on)=>repeat(count,j=>arch(start+j,on))
 const cornice=traced('M41 336H759V347H41ZM27 348H773V358H27Z',pale,1.5,'url(#metal)')
 const moon=engrave(390,88,holy?beam(0,0,94)+traced('M13 -57A56 56 0 1 0 53 16Q-29 32 13 -57Z',pale,1.5,'url(#metal)')+
  repeat(3,i=>rotated(0,0,-53+i*22,ring(0,84,4,pale,brass))):
  ring(0,0,36,brass,'url(#shade)')+repeat(18,i=>rotated(0,0,i*20,traced('M0 -44V-57',brass,2))))
 const charter=engrave(585,93,
  traced('M-69 -48H69V49H-69Z',pale,1.55,'url(#shade)')+
  traced('M-79 -52H79V-40H-79ZM-79 41H79V54H-79Z',pale,1,'url(#metal)')+
  repeat(5,i=>traced(`M-52 ${-26+i*12}h${i%2?63:97}`))+
  (custom?traced('M22 22V69L36 54L49 69V21Z',pale,1.3,'url(#metal)')+rosette(35,19,22):''))
 return cornice+bank(0,5,true)+hot(3,bank(5,2,!two))+hot(2,arch(7,!one))+bank(8,2,false)+
  hot(0,moon)+hot(1,charter)+lettering(170,112,(8-Number(one)-2*Number(two))+' / 10',46)
}

// A gangplank for the shared use example of rows 6 and 12.
function rampPlate([known,risk]){
 const mast=traced('M222 305V58M225 60L66 249M225 60L389 259',brass,3)
 const sail=traced('M217 73Q102 132 113 242H217ZM233 85Q309 149 327 233H233Z',pale,1.7,'url(#hatch)')+
  traced('M215 84Q118 146 132 226H215ZM236 104Q292 161 310 218H236Z',brass,2,'url(#shade)')
 const flag=known?traced('M222 29C262 9 293 54 348 33L330 58L346 86C296 110 266 55 222 79Z',pale,1.3,'url(#metal)')+rosette(279,56,17):
  traced('M222 25V86',brass,4)+ring(222,29,7,brass,brass)
 const hull=traced('M42 248Q176 281 415 248L363 333H112Q67 312 42 248Z',pale,2,'url(#shade)')+
  traced('M68 274Q183 295 384 274M102 312H366',brass,2)+repeat(6,i=>ring(126+42*i,297,7,brass,paper,2))
 const pier=traced('M615 157H774V179H615ZM633 179H671V355H633ZM717 179H752V355H717Z',brass,1.7,'url(#hatch)')
 const plank=(x,y)=>engrave(x,y,traced('M0 0L259 -106L291 -83L31 24Z',pale,1.45,'url(#shade)')+
  repeat(15,i=>traced(`M${i*17} ${-i*7}l31 23`,brass,1.9)))
 const waves=repeat(3,i=>traced(`M49 ${340+i*15}q20 -10 40 0${'t40 0'.repeat(16)}`,patina,1.5))
 return waves+mast+sail+hot(0,flag+hitBox(217,23,145,78))+hull+pier+
  hot(1,plank(366,249)+(risk?plank(397,276):'')+hitBox(420,185,188,88))
}

function ledgePlate([low,high,wide,used]){
 const h=high?10:low?8:9
 const top=355-h*22,w=wide?342:180,x=431-w/2
 const scale=engrave(126,355,traced('M-18 0H18V-256H-18Z',pale,1.4,'url(#shade)')+
  repeat(11,i=>traced(`M-17 ${-22*i}h${i%5?20:35}`,pale,1.5))+
  lettering(-40,-h*22+7,h,28)+traced(`M19 ${-22*h}H${x-126}`,brass,1.6))
 const wall=engrave(x,top,
  traced(`M0 0H${w}V${355-top}H0Z`,pale,2,'url(#shade)')+
  traced(`M0 0L65 -44H${w+65}L${w} 0ZM${w} 0L${w+65} -44V${311-top}L${w} ${355-top}Z`,brass,1.8,'url(#hatch)')+
  repeat(h-1,i=>traced(`M0 ${22*(i+1)}H${w}m-${i%2?w*.4:w*.7} 0v-22`,patina,1.3))+
  traced(`M-9 0H${w+8}V15H-9Z`,pale,1.1,'url(#metal)')+
  lettering(w/2,128,wide?'4 × 4':'1 × 1',34))
 const arrow=up=>engrave(183,up?111:179,
  ring(0,0,24,brass,up&&high||!up&&low?'url(#metal)':paper,1.8)+
  rotated(0,0,up?0:180,traced('M-12 4L0 -8L12 4',up&&high||!up&&low?paper:pale,3)))
 const parcel=engrave(451,top-58,
  (used?'':'<g opacity=".49" stroke-dasharray="6 7">')+
  traced('M-42 -26C-42 -78 42 -78 42 -26',brass,5)+
  traced('M-89 -26H87L72 39H-76Z',pale,2,used?'url(#cross)':paper)+
  (used?traced('M-94 -36H94V-24H-94ZM-8 -26H8V39H-8Z',pale,1.5,'url(#metal)')+
   rosette(0,4,18):'</g>'))
 return scale+hot(0,arrow(false))+hot(1,arrow(true))+hot(2,wall)+hot(3,parcel)
}

function pitPlate([deep,wide]){
 const y=deep?340:314
 const w=wide?161:82
 const half=engrave(400,0,
  traced(`M${w} 89H348V359H0V${y}H${w}Z`,brass,1.8,'url(#hatch)')+
  traced(`M${w+6} 97H336V${y-8}H${w+6}Z`,brass,1.3,'url(#shade)')+
  traced(`M${w} 82H353V95H${w}Z`,pale,1,'url(#metal)')+
  repeat(5,i=>traced(`M${w+6} ${125+i*35}H336`,patina,1.3)))
 const opening=engrave(400,43,traced(`M-${w} 29V-7M-${w} 9H${w}M${w} -7V29`,pale,1.6)+
  ring(0,8,26,brass,paper)+lettering(0,19,wide?'4':'1',31))
 const level=engrave(400,0,traced(`M-${w-7} ${y}H${w-7}`,pale,5)+
  traced(`M0 84V${y-53}`,brass,2)+traced(`M0 ${y-67}l17 28-17 28-17 -28Z`,pale,1,'url(#metal)')+
  repeat(deep?11:10,i=>traced(`M-${w} ${84+i*25.5}h${i%5?18:30}`,pale,1.8))+
  ring(-216,202,43,brass,paper,2)+lettering(-216,216,deep?'10':'9',39)+hitBox(-242,122,250,236))
 return hot(1,half+`<g transform="translate(800 0) scale(-1 1)">${half}</g>`+opening)+hot(0,level)
}
