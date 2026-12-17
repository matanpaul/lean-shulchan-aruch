'use strict'
// Two-state illustrations compare circumstances, without inferring an outcome.
// Anchors use the same 800 × 420 coordinates as the engraving.
const bxScenes=new Map()
function bxScene(id,title,base,variant,anchor,draw){
 if(bxScenes.has(id))throw new Error('Duplicate plate '+id)
 bxScenes.set(id,{title,labels:[base,variant],anchor,draw})
}

// The ruler uses six drawing units per cubit. A full rope is always 300 units.
function surveyRiver(n){
 const bank=100+6*n, peg=bank-300
 const post=(x,y)=>group(x,y,1,traced('M-6 6V-61H6V6L0 18Z',brass,1,'url(#metal)')+
  ring(0,-61,10,pale,paper)+rosette(0,-61,8)+repeat(5,i=>traced(`M-9 ${-8-i*4}h18`,brass,2)))
 const edge='M0 90c-26 42 20 62 0 114s27 72 0 122'
 return traced(`M100 214H400M100 208v12M400 208v12`,patina,1.5)+
  repeat(3,i=>lettering(100+300*i,369,50*i,23,patina))+
  traced('M100 327H700',patina)+repeat(101,i=>traced(`M${100+6*i} 327v-${i%10?i%5?5:10:21}`,i%10?patina:brass))+
  group(bank,0,1,traced(edge+'h81c27-50-20-70 0-122S55 132 81 90Z',patina,1.5,'#20454b')+
   repeat(6,i=>group(5+13*i,0,1,traced(edge,i===0?brass:patina,i===0?2:.8)))+
   repeat(15,i=>traced(`M${19+(i*29)%30} ${100+i*15}l15 4`,patina,1.5)))+
  traced(`M${peg} 194v106M${bank} 194v106`,brass)+beam(bank,164,87)+
  traced(`M${peg} 164h300`,'#8e6934',9)+traced(`M${peg} 162h300`,pale,3)+
  repeat(50,i=>traced(`M${peg+i*6} 168l5 -9`,brass,2))+
  post(peg,182)+post(bank,182)+lettering(peg+150,135,'50',32)+
  traced(`M400 258H${peg}l12 -7m-12 7l12 7M400 243v30`,pale,2)+lettering((peg+400)/2,248,100-n,26)+
  ring(bank,323,24,brass,paper)+lettering(bank,331,n,24)
}
// Graduations represent only the added drawn water. Existing water is omitted.
function surveyPools(n){
 function vessel(x,v){
  const top=299-v*63
  const oval=(y,rx,ry,fill,stroke=brass)=>`<ellipse cy="${y}" rx="${rx}" ry="${ry}" stroke="${stroke}" fill="${fill}" stroke-width="1.6"/>`
  return group(x,0,1,oval(309,110,25,'url(#shade)')+oval(300,110,24,'url(#metal)')+
   traced('M-103 102V300a103 23 0 0 0 206 0V102',brass,2,paper)+
   traced(`M-102 ${top}V300a102 21 0 0 0 204 0V${top}`,patina,1,'#24545c')+
   oval(top,102,21,'#396c6e',pale)+oval(top,80,15,'none',patina)+oval(top,53,10,'none',patina)+
   repeat(2,i=>group(i?93:-93,0,1,traced('M-6 119h12v184h-12z',brass,1,'url(#metal)')))+
   oval(102,110,26,'url(#shade)')+oval(102,102,20,paper)+
   repeat(5,i=>traced(`M-86 ${299-31.5*(i+1)}h${i%2?32:17}`,pale,1.5))+
   beam(0,top,64)+ring(0,top,27,brass,paper)+lettering(0,top+9,v,27)+
   repeat(7,i=>rosette(-72+i*24,300+17*Math.sin((i+1)*Math.PI/8),9)))
 }
 return vessel(234,n)+vessel(566,3-n)+traced('M380 203h40m-20 -20v40',brass,2)
}
function beyondArt(d,n){
 let svg
 if(d.id==='oc-55-16')svg=courtyardEngraving(n).replace(/ data-n="\d+"/g,'')
 else{
  const draw=bxScenes.has(d.id)?bxScenes.get(d.id).draw(d.test?n===d.test.values[1]:n===1):d.id==='oc-399-2'?surveyRiver(n):d.id==='yd-201-19'?surveyPools(n):
   [193,197,275,333].includes(d.s)?beyondTables(d.s,n):beyondLand(d.s,n)
  svg=`<svg class="engraving" viewBox="0 0 800 420" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><defs>${Object.values(engravings).join('')}</defs>${drafting()}${draw}</svg>`
 }
 const prefix='beyond-'+d.id+'-'
 return svg.replaceAll('id="','id="'+prefix).replaceAll('url(#','url(#'+prefix)
}
