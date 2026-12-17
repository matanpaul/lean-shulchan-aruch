'use strict'
// The changing quantity is literal. Supporting scenery illustrates a possible
// arrangement only, and is never used to compute a result.
function beyondLand(s,n){
 const line=(d,w=1.6,c=brass)=>traced(d,c,w)
 const face=(d,fill='shade',w=1.6)=>traced(d,brass,w,'url(#'+fill+')')
 const gilt=d=>traced(d,pale,1.4,'url(#metal)')
 const oval=(x,y,rx,ry,c=brass,fill='none')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" stroke="${c}" fill="${fill}" stroke-width="1.3"/>`
 const mist=(body,a=.52)=>`<g opacity="${a}">${body}</g>`
 const star=(x,y,k)=>group(x,y,k,beam(0,0,39)+traced('M0 -15Q2 -2 11 0Q2 2 0 15Q-2 2 -11 0Q-2 -2 0 -15Z',pale,1,pale))
 const traveler=(x,y,k,staff=false)=>group(x,y,k,
  oval(0,1,48,11,patina,paper)+oval(0,1,38,7)+
  beam(0,-141,61)+gilt('M-13 -128L-11 -149H11L14 -128L10 -114H-8Z')+
  face('M-19 -138Q-19 -164 0 -163Q17 -164 19 -145Q6 -147 -19 -138Z','hatch')+
  line('M-19 -138Q0 -142 19 -145',4,pale)+
  face('M-30 -103L-12 -117Q0 -110 12 -117L30 -103L24 -69L36 -6Q0 4 -36 -6L-24 -69Z')+
  face('M-25 -107L-12 -117L12 -114L-12 -78L-15 -7L-26 -6L-22 -80L-4 -106Z','cross')+
  line('M-11 -80L-12 -6M4 -78L9 -4M16 -81L24 -7M-24 -70Q0 -63 24 -70',1.4)+
  face('M-29 -103L-42 -60L-24 -53L-18 -91M29 -103L42 -66L27 -61L15 -95','hatch')+
  gilt('M-24 -80Q1 -76 24 -80V-72Q0 -68 -24 -72Z')+
  (staff?line('M48 1V-168C48 -200 81 -195 76 -173Q74 -162 64 -166',5,pale)+
   line('M48 -18V-153M48 -161V-172',1.5)+gilt('M34 -79L51 -85V-73L38 -66Z'):''))
 switch(s){
 case 360:{
  // A rope enclosure seen obliquely at dusk. The figure count refers to sundown.
  const sky=mist(repeat(7,i=>line(`M72 ${142+i*5}Q192 ${74+i*6} 328 ${125+i*5}T728 ${117+i*7}`,1,patina)))+
   star(298,76,.76)+star(389,52,1)+star(471,81,.75)+
   beam(574,75,52)+gilt('M584 47A32 32 0 1 0 602 99A38 38 0 0 1 584 47Z')
  const post=(x,y)=>engrave(x,y,oval(0,0,10,3)+gilt('M-4 0V-64L0 -71L4 -64V0Z')+
   repeat(3,j=>line(`M-6 ${-16-j*19}h12`,3,pale)))
  const ropes=(x,y,dx,dy,count)=>repeat(count,i=>engrave(x+dx*i,y+dy*i,
   repeat(3,j=>line(`M0 ${-16-j*19}q${dx/2} ${dy/2+13} ${dx} ${dy}`,1.7))))+
   repeat(count+1,i=>post(x+dx*i,y+dy*i))
  const floor=face('M67 347L237 160H733L563 347Z','shade')+
   mist(repeat(15,i=>line(`M${237+i*35} 160l-170 187`,.85,patina))+
    repeat(9,i=>line(`M${237-i*18.89} ${160+i*20.78}h496`,.85,patina)))
  return sky+floor+ropes(237,160,124,0,4)+ropes(67,347,85,-93.5,2)+
   repeat(n,i=>traveler(400+(i-(n-1)/2)*169,265,.94))+
   ropes(563,347,85,-93.5,2)+ropes(67,347,124,0,4)
 }
 case 372:{
  // All heights share a 14 px unit, including the two staggered ledges.
  const top=352-n*14
  const ledge=(x,h)=>engrave(x,352-14*h,
   face('M-47 0H54L19 18H-82Z','hatch')+gilt('M-82 18H19V26H-82ZM19 18L54 0V8L19 26Z')+
   face('M-47 26H-17L-47 49ZM-5 26H15L-5 43Z','cross'))
  const ladder=(x,y,dx,dy)=>engrave(x,y,
   repeat(6,j=>line(`M${dx*(j+.5)/6} ${dy*(j+.5)/6}h46`,4,pale))+
   repeat(2,i=>line(`M${i*46} 0l${dx} ${dy}`,8,paper)+line(`M${i*46} 0l${dx} ${dy}`,4,brass)))
  const masonry=face(`M174 352V${top}H560V352Z`)+face(`M560 352V${top}l48 -18V334Z`,'hatch')+
   repeat(n,i=>engrave(174,352-14*i,
    line('M0 0H386L434 -18',1)+repeat(5,j=>line(`M${j*77+19+(i%2)*38} 0v-14`,.9))+
    repeat(9,j=>line(`M${j*41+8} -4l7 -5m-3 5l7 -5`,.7,patina))))+
   face(`M174 ${top}l48 -18H608L560 ${top}Z`,'cross')+
   line(`M174 ${top}H560l48 -18`,2.4,pale)
  const scale=line('M661 352V58M605 352H681',1.3,patina)+
   repeat(22,i=>line(`M661 ${352-i*14}h${i%5?10:23}`,i%5?1:2))+
   line(`M560 ${top}H661`,1.6,pale)+beam(661,top,50)+
   traced(`M651 ${top}l10 -7 10 7 -10 7Z`,pale,1,pale)
  return masonry+scale+ledge(304,7)+ledge(462,14)+ladder(144,370,106,-102)+ladder(284,268,131,-98)
 }
 case 397:{
  const hills=mist(repeat(9,i=>line(`M54 ${155+i*9}Q173 ${73+i*8} 350 ${168+i*9}T744 ${112+i*13}`,1,patina))+
   repeat(7,i=>line(`M67 ${260+i*13}Q432 ${197+i*14} 733 ${287+i*9}`,1.1,patina)))
  const grass=repeat(16,i=>rotated(77+i*43,321+19*Math.sin(i),12*Math.cos(i),
   line('M0 0Q2 -22 13 -30Q6 -13 0 0Q-15 -20 -23 -19Q-4 -17 0 0L-5 -35',1.3,patina)))
  const sheep=engrave(392,300,oval(0,60,129,12,patina)+
   repeat(4,i=>engrave([-67,-49,38,62][i],0,gilt('M-8 9L-2 52L-6 58H8L9 6Z')))+
   face('M-85 3Q-115 16 -112 -9L-89 -21Z')+
   face('M-86 5Q-108 -15 -88 -31Q-95 -52 -70 -52Q-56 -71 -28 -59Q-5 -74 17 -60Q39 -72 57 -56Q88 -61 87 -36Q105 -15 82 0Q80 20 54 16Q46 32 20 21Q4 33 -20 23Q-44 34 -58 18Q-81 22 -86 5Z')+
   repeat(4,j=>repeat(7,i=>engrave(-70+i*21+(j%2)*8,-43+j*17,line('M-10 3a11 11 0 1 1 17 4q-8 6 -11 -1t8 -6',1.3))))+
   gilt('M59 -39L88 -47L106 -21L74 -14Z')+
   face('M72 -58Q85 -79 111 -66L132 -38Q136 -19 114 -17L89 -24L73 -40Z')+
   face('M84 -58Q64 -68 53 -48Q69 -42 84 -58Z','hatch')+ring(106,-48,3,pale,pale)+
   line('M116 -24L128 -27M123 -36h2',2,pale)+rosette(82,-15,8))
  return hills+grass+repeat(n,i=>traveler(n===3?203+187*i:203+374*i,242,.94,true))+sheep
 }
 case 439:{
  const loaf=face('M-48 12Q-51 -14 -30 -29Q2 -53 34 -28Q51 -14 48 13Q43 33 0 33Q-43 33 -48 12Z')+
   face('M-48 5Q-44 24 0 23Q46 24 48 4Q49 35 0 35Q-49 35 -48 5Z','hatch')+
   repeat(3,j=>engrave(-25+j*22,Math.abs(j-1)*6,gilt('M-10 10Q-12 -11 13 -28Q2 -10 -10 10Z')))+
   repeat(5,i=>ring(-27+i*14,15-Math.abs(i-2)*2,1,brass,brass))
  const w=n*29
  const missing=`<g stroke-dasharray="5 6">${oval(0,0,49,38,patina)}</g>`+
    beam(0,0,39)+line('M-9 -9L9 9M9 -9L-9 9',2.5,pale)
  const bread=repeat(n,i=>engrave(400-(n/2-1)*57+(i%(n/2))*114,i<n/2?140:261,i===n-1?missing:loaf))
  const tie=engrave(400,200,
   repeat(2,i=>engrave(0,i*6,line(`M-${w} 0Q0 -9 ${w} 0`,5,paper)+line(`M-${w} 0Q0 -9 ${w} 0`,3,pale)))+
   repeat(n/2,i=>engrave(-(n/2-1)*57+i*114,0,
    line('M-43 -100Q-84 -23 -43 0Q-83 24 -43 101',2,brass)+
    line('M43 -100Q84 -23 43 0Q83 24 43 101',2,brass)))+
   line('M0 0C-84 -65 -112 26 0 0C84 -65 112 26 0 0Q-52 32 -29 78M0 0Q44 30 27 69',4,pale)+rosette(0,0,13))
  return face(`M82 318L114 81H686L718 318L680 345H120Z`)+
   face('M83 318H717L680 345H120Z','cross')+bread+tie
 }
 case 279:{
  // Broken strokes suggest lines of script without inventing sacred text.
  const roller=x=>engrave(x,210,
   gilt('M-9 -159Q0 -182 9 -159V159Q0 182 -9 159Z')+
   face('M-31 -107V107H31V-107Z','metal')+
   repeat(2,i=>turn(i*180,
    oval(0,112,49,12,brass,paper)+gilt('M-49 112Q0 131 49 112V120Q0 140 -49 120Z')+
    face('M-30 126Q-20 143 0 145Q20 143 30 126Z','cross')+rosette(0,145,10),0,0)))
  const parchment=face('M162 100Q400 78 638 100V320Q400 298 162 320Z')+
   line('M162 109Q400 87 638 109M162 310Q400 288 638 310',1.3,pale)
  const writing=repeat(4,col=>engrave(204+col*100,col===1||col===2?114:120,
   repeat(14,row=>engrave(0,row*12,
    repeat(14,j=>{
     const seed=(row*7+col*5+j*3)%17
     return seed<3?'':line(`M${j*6} 0h4v${seed%3+4}`,1.7,seed%2?brass:pale)
    })))))
  const marks=repeat(n,i=>{
   const [x,y]=[[245,162],[449,230],[555,145],[339,261]][i]
   return engrave(x,y,beam(0,0,52)+ring(0,0,20,pale,paper,2)+
    ring(0,0,25,brass)+line('M-8 -8L8 8M8 -8L-8 8',3,pale))
  })
  return parchment+writing+roller(153)+roller(647)+marks
 }
 default:return ''
 }
}
