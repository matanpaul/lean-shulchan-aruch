'use strict'
// Interior plates for the paired tests. Coordinates are in the common 800 × 420 frame.
function beyondTables(s,n){
 const metal=d=>traced(d,pale,1.6,'url(#metal)')
 const dark=d=>traced(d,brass,1.8,'url(#shade)')
 const oval=(x,y,w,h,color=brass,fill=paper,weight=1.5)=>
  `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" stroke="${color}" stroke-width="${weight}" fill="${fill}"/>`
 const mirror=body=>body+'<g transform="scale(-1 1)">'+body+'</g>'
 const ticks=(r,count)=>repeat(count,i=>turn(i*360/count,
  traced(`M0 -${r}v${i%3?3:7}`,i%3?brass:pale,1.4),0,0))
 switch(Number(s)){
 case 193:{
  // One diner at the head of each table is about to leave for the common meeting point.
  const route=traced('M160 128C160 68 302 68 369 68M640 128C640 68 498 68 431 68M400 128V99',patina,2)+
   traced('M359 60L370 68L359 76M441 60L430 68L441 76M392 111L400 98L408 111',pale,2)+rosette(400,68,24)
  const table=ring(0,0,96,patina)+ring(0,0,72,pale,'url(#shade)',2)+
   ring(0,0,66,brass,'url(#cross)')+ring(0,0,51,brass,paper)+ticks(49,36)+rosette(0,0,36)
  const diners=repeat(n,i=>{
   const a=i*2*Math.PI/n, x=88*Math.sin(a), y=-88*Math.cos(a)
   return engrave(x,y,ring(0,0,28,i?brass:pale,paper,2)+
    ring(0,0,24,i?patina:brass)+(i?'':beam(0,0,48))+
    ring(0,-8,8.5,pale,i?'url(#metal)':pale,1.4)+
    traced('M-16 12Q-12 1 0 1T16 12Q0 26 -16 12Z',pale,1.4,i?'url(#metal)':pale))
  })
  return route+repeat(3,i=>engrave(160+i*240,247,table+diners))
 }
 case 197:{
  // Ten place settings. A scored golden loaf and three veined leaves read at gallery size.
  const loaf=rotated(0,0,-26,
   traced('M-41 0C-41 -34 41 -34 41 0S-41 34 -41 0Z',pale,2,'#b88039')+
   traced('M-39 -5C-34 -28 26 -33 39 -6Q-3 10 -39 -5Z','none',0,'#edc479')+
   traced('M-38 8C-20 29 20 29 38 8Q-3 27 -38 8Z',brass,1,'url(#hatch)')+
   repeat(3,j=>engrave((j-1)*17,Math.abs(j-1)*2,
    traced('M-6 -18Q-6 -5 6 6Q-1 -5 -6 -18Z','#6d4a2b',1.5,'#6d4a2b')+
    traced('M-8 -16Q-9 -4 4 8',pale,1.5))))
  const leaves=repeat(3,j=>rotated(0,29,[-43,43,0][j],
   traced('M0 0Q-12 -16 -16 -39Q-20 -64 0 -69Q20 -64 16 -39Q12 -16 0 0Z','#ace1c1',1.5,j===2?'#3a836e':'#285f56')+
   traced('M0 9V-61M-12 -49L0 -37L12 -49M-10 -34L0 -23L10 -34','#a4d5b8',1.8)))
  const edge='M80 55H720L750 85V335L720 365H80L50 335V85Z'
  const setting=ring(0,0,60,brass,'url(#shade)',2)+ring(0,0,55,brass)+ring(0,0,46,patina,paper)+ticks(54,24)
  return dark(edge)+traced(edge,brass,2,'url(#cross)')+
   traced('M84 64H716L741 89V331L716 356H84L59 331V89Z',brass,1.4,paper)+
   traced('M65 206H735M65 214H735',brass)+repeat(6,i=>rosette(65+134*i,210,11))+
   repeat(10,i=>engrave(132+(i%5)*134,i<5?134:286,
    setting+(i===7?ring(0,0,65,pale,'none',2.4):'')+(i<n?loaf:leaves)))
 }
 case 275:{
  // Each reader faces the same open volume. A suspended oil lamp lights the two pages.
  const windows=engrave(400,0,mirror(
   traced('M-300 176V130Q-300 83 -235 46Q-170 83 -170 130V176Z',brass,1.5,'url(#hatch)')+
   traced('M-289 176V130Q-289 86 -235 58Q-181 86 -181 130V176Z',brass,1.5,paper)+
   traced('M-281 176V130Q-281 92 -235 69Q-189 92 -189 130V176Z',patina,1.5,'url(#cross)')+
   rosette(-235,119,24)+traced('M-309 171H-161M-303 132H-286M-184 132H-167',brass,3)))
  const lamp=engrave(400,0,
   mirror(traced('M-77 42L-51 128M-73 42L-47 128',brass,1.5)+
    repeat(5,j=>ring(-72+j*5,53+j*17,3,pale,paper)))+
   beam(0,111,123)+flame(0,116,1.22)+metal('M-60 117Q-33 148 0 148Q33 148 60 117Z')+
   traced('M-52 125H52M-44 131H44M-34 137H34',paper,1.4)+rosette(0,144,10))
  const book=engrave(400,195,mirror(
   dark('M0 12Q-64 -17 -148 0L-189 93Q-114 86 0 112Z')+
   traced('M0 6Q-50 -24 -144 -6L-178 84Q-84 72 0 101Z',pale,2,'#484434')+
   traced('M-9 8Q-52 -16 -137 0L-167 76Q-83 68 -10 91Z',brass)+
   repeat(8,j=>traced(`M${-128-j*3} ${8+j*8} Q-76 ${-1+j*8} -21 ${12+j*9}`,j%3?brass:pale,2))+
   traced('M-150 83L-168 114L-151 108L-143 120L-133 83Z',brass,1.4,'url(#metal)')))
  const reader=dark('M-76 0Q-70 -70 -29 -87L-20 -109H20L29 -87Q70 -70 76 0Q0 14 -76 0Z')+
   mirror(traced('M-71 -3Q-62 -68 -28 -81L-10 -64Q-33 -46 -40 -3Z',brass,1.2,'url(#hatch)')+
    traced('M-28 -80Q-22 -62 0 -61M-33 -75Q-25 -57 0 -56',pale,1.8))+
   traced('M-34 -123Q-33 -160 0 -160Q33 -160 34 -123Q27 -86 0 -83Q-27 -86 -34 -123Z',pale,2,'url(#shade)')+
   traced('M-35 -129Q-33 -164 0 -164Q33 -164 35 -129Q0 -110 -35 -129Z',pale,1.7,'url(#cross)')+
   traced('M-34 -136Q0 -118 34 -136',brass,1.6)
  return windows+lamp+dark('M126 176H674L746 318H54Z')+
   traced('M54 318H746V339H54Z',pale,1.6,'url(#cross)')+traced('M113 194H687M65 304H735',brass)+
   book+engrave(400,0,mirror(rotated(-222,354,12,reader)))+(n===3?group(400,371,.81,reader):'')
 }
 case 333:{
  // Woven willow baskets with elliptical hoops on a raised storeroom shelf.
  const handle='M-71 9C-71 -129 71 -129 71 9'
  const basket=traced(handle,brass,12)+traced(handle,paper,9)+traced(handle,pale,3)+
   traced('M-80 0L-57 119Q0 142 57 119L80 0Z',brass,2,'url(#shade)')+
   repeat(13,j=>{
    const x=(j-6)*12
    return traced(`M${x} 8L${x*.7} ${129-x*x*.0018}`,brass,1.6)
   })+
   repeat(10,j=>{
    const w=77-j*2,y=11+j*11
    return traced(`M-${w} ${y}Q0 ${y+29-j} ${w} ${y}`,j%2?brass:patina,2)
   })+
   traced('M-72 43Q0 73 72 43L65 77Q0 104 -65 77Z',brass,1.6,paper)+
   traced('M-72 43Q0 73 72 43L65 77Q0 104 -65 77Z',pale,1.6,'url(#cross)')+
   oval(0,0,80,18,pale,'url(#shade)',5)+oval(0,0,74,13,brass)+
   mirror(ring(-73,8,6,brass,paper,2)+ring(-73,8,2,pale,pale))+
   rosette(0,74,14)+traced('M-57 119Q0 142 57 119',pale,4)
  return dark('M81 303H719L757 343H43Z')+
   traced('M43 343H757V358H43Z',brass,1.6,'url(#hatch)')+
   repeat(n,i=>engrave(400+(i-(n-1)/2)*178,197,basket))
 }
 default:return ''
 }
}
