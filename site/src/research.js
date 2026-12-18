'use strict'
// The small totals in meta keep the homepage independent of the full survey
// and of GitHub. On a list page match the individual evidence records.
const research=(()=>{
 const groups={explicit:'D',inferred:'G',related:'R'}
 const keys=[...Object.keys(groups),'disagreements']
 const titles={
  explicit:['Explicit discussion','דיון מפורש'],
  inferred:['Our inference','הסקה שלנו'],
  related:['Related evidence only','מקורות קרובים בלבד'],
  disagreements:['Differing views','דעות חלוקות']
 }
 const details={
  explicit:['A source discusses the proposed case directly. Its conclusion may still be tentative.','מקור דן במפורש במקרה המוצע. ייתכן שהמסקנה עדיין מסופקת.'],
  inferred:['A commentator states a broader rule. We apply it to the proposed case.','מפרש מציג כלל רחב. אנחנו מחילים אותו על המקרה המוצע.'],
  related:['We found related material. We still need a source that addresses the proposed change.','מצאנו דיון קרוב. עדיין דרוש מקור שמתייחס לשינוי המוצע.'],
  disagreements:['The views may differ about the example, its reasoning or the proposed change.','המחלוקת עשויה לעסוק בדוגמה, בטעם שלה או בשינוי המוצע.']
 }
 const label=key=>t(...titles[key])
 const description=key=>t(...details[key])
 const counts={},overlap={}
 for(const [key,code] of Object.entries(groups)){
  const group=library.meta.research[code]
  counts[key]=group.total
  overlap[key]=group.differing
 }
 counts.disagreements=Object.values(overlap).reduce((total,n)=>total+n,0)
 function matches(d,key){
  if(!d.review)return false
  return key==='disagreements'?d.review.views.length>0:d.review.cat===groups[key]
 }
 return {keys,label,description,counts,overlap,matches}
})()
