// An oblique section through the two courtyards. The cutaway walls are low
// in the drawing so the viewer can count the ten lights from any split.
function courtyardEngraving(largeCount) {
  const range=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('')
  const point=(x,y,z=0)=>[236+36*x-21*y, 86+10*x+17*y-z]
  const path=points=>'M'+points.map(p=>point(...p).join(' ')).join('L')
  const slab=(points,fill,stroke='#9e966e',width=1)=>
    `<path d="${path(points)}Z" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`
  const line=(a,b,color,width=1)=>`<path d="${path([a,b])}" fill="none" stroke="${color}" stroke-width="${width}"/>`
  const footprint=[[0,0],[9,0],[9,2],[16,2],[16,8],[9,8],[9,10],[0,10]]
  const lower=z=>footprint.map(([x,y])=>[x,y,z])

  // Draw each masonry elevation in local coordinates before projecting it.
  function wall(x,y,axis,length,high=false){
    const along=axis==='x', [px,py]=point(x,y)
    const w=length*36,h=high?65:16, depth=along?-7:12
    const count=Math.round(length/2), step=w/count
    const arch=`M-19 0V-27C-19 -38 -11 -47 0 -50C11 -47 19 -38 19 -27V0`
    const stone=range(high?8:2,j=>{
      let out=''
      for(let i=(j%2?15:0);i<w;i+=30)out+=`M${i} ${-j*8}v-8`
      return `<path d="M0 ${-j*8}h${w}${out}" fill="none" stroke="#c9b47f" opacity=".33" stroke-width=".65"/>`
    })
    const arcades=high?range(count,i=>`<g transform="translate(${step*(i+.5)} 0) scale(${step/62} 1)">
      <path d="${arch}Z" fill="url(#interior)" stroke="#dbc48d" stroke-width="1.3"/>
      <path d="${arch}" transform="scale(1.21 1.1)" fill="none" stroke="#c2a56f" stroke-width=".85"/>
      <path d="${arch}" transform="translate(2 0) scale(.81 .92)" fill="none" stroke="#706b52" stroke-width="1.1"/>
      <path d="M-25 -26h8m34 0h8M-24 -23h6m36 0h6M0 -56v7m-13 -1 2 4m-11 5 5 3m30 -12-2 4m11 5-5 3" stroke="#dcc291" stroke-width="1"/>
      <path d="M-27 -54V0M27 -54V0" stroke="#bdae82" stroke-width=".9"/>
    </g>`):''
    const tilt=along?10/36:17/36
    return `<g transform="matrix(${along?1:-21/36} ${tilt} 0 1 ${px} ${py})" stroke-linejoin="round">
      <path d="M0 0V-${h}H${w}V0Z" fill="${along?'url(#masonry)':'#303b3d'}" stroke="#cab98c"/>
      ${stone}${arcades}
      <path d="M0 -${h-6}H${w}M0 -${h-3}H${w}" stroke="#dbc591" opacity=".68" fill="none"/>
      <path d="M0 -${h}l${depth} -7h${w}l${-depth} 7Z" fill="#615d4a" stroke="#ffe1a2" stroke-width="1.1"/>
      <path d="M${w} -${h}l${depth} -7v${h}l${-depth} 7Z" fill="#253235" stroke="#9e936e" stroke-width=".9"/>
      ${range(Math.round(length*1.5),i=>`<path d="M${i*24} -${h}l${depth} -7" stroke="#e6d4a4" opacity=".62" stroke-width=".8"/>`)}
    </g>`
  }

  function lights(count,cx,cy,dx,dy,target){
    const columns=count<=4?2:3,rows=Math.ceil(count/columns)
    return range(count,i=>{
      const row=Math.floor(i/columns),size=Math.min(columns,count-row*columns)
      const [a,b]=point(cx+(i%columns-(size-1)/2)*dx,cy+(row-(rows-1)/2)*dy)
      return `<g class="witness" ${count>1?'data-n="'+target+'"':''} transform="translate(${a} ${b})">
        <rect x="-23" y="-50" width="46" height="64" fill="transparent" rx="17"/>
        <ellipse rx="44" ry="19" fill="url(#pool)"/>
        <ellipse rx="15" ry="6.3" fill="#ffe09a" fill-opacity=".12" stroke="#ffe2a7" stroke-width="1.1"/>
        <ellipse rx="8.5" ry="3.6" fill="#fff4d4"/>
        <path d="M-9 0L-2 -38H2L9 0Z" fill="url(#beam)"/>
        <path d="M0 0V-42" stroke="#fff7da" stroke-width="1.6"/>
        <circle cy="-36" r="32" fill="url(#pool)"/>
        <circle cy="-36" r="4" fill="#fffce9"/>
        <path d="M-12 -36H12M0 -49v26" stroke="#fff7d6" opacity=".88" stroke-width=".9"/>
      </g>`
    })
  }

  return `<svg class="engraving" viewBox="0 0 806 434" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="pool"><stop stop-color="#ffecb9" stop-opacity=".88"/><stop offset=".33" stop-color="#ffc16a" stop-opacity=".36"/><stop offset="1" stop-color="#ffc16a" stop-opacity="0"/></radialGradient>
      <linearGradient id="beam" x2="0" y2="1"><stop stop-color="#ffcf81" stop-opacity=".08"/><stop offset="1" stop-color="#fff2b9" stop-opacity=".74"/></linearGradient>
      <linearGradient id="masonry" x2="0" y2="1"><stop stop-color="#4f503f"/><stop offset="1" stop-color="#202e32"/></linearGradient>
      <linearGradient id="interior" x2="0" y2="1"><stop stop-color="#081519"/><stop offset=".75" stop-color="#152327"/><stop offset="1" stop-color="#27383a"/></linearGradient>
      <linearGradient id="floorstone" x1="0" y1="0" x2="1" y2=".6"><stop stop-color="#19282b"/><stop offset=".48" stop-color="#3a4540"/><stop offset="1" stop-color="#19292d"/></linearGradient>
      <clipPath id="paving"><path d="${path(footprint)}Z"/></clipPath>
      <radialGradient id="fade"><stop offset=".45" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/></radialGradient>
      <mask id="ground"><ellipse cx="403" cy="235" rx="440" ry="215" fill="url(#fade)"/></mask>
    </defs>
    <g mask="url(#ground)" opacity=".33">
      ${range(30,i=>line([i-7,-14],[i-7,22],'#77afac',.75)+line([-10,i-10],[25,i-10],'#77afac',.75))}
    </g>
    <g opacity=".58" stroke-dasharray="3 6">
      ${footprint.map(([x,y])=>line([x,y,-38],[x,y,130],'#89b2aa')).join('')}
      ${line([-2,0],[18,0],'#89b2aa')}${line([0,-2],[0,13],'#89b2aa')}
    </g>
    ${slab(lower(-22),'#111f22','#748988')}
    ${slab(lower(-15),'#243234','#b9ab81')}
    ${slab(lower(-9),'#162629','#6b7e77')}
    ${slab(footprint,'url(#floorstone)')}
    <g clip-path="url(#paving)" opacity=".48">
      ${range(17,i=>line([i,0],[i,10],'#b4ad8c',.77))+range(11,i=>line([0,i],[16,i],'#b4ad8c',.77))}
      ${range(14,i=>line([0,i*.19],[9,i*.19],'#09161b',1.2))}
      ${range(14,i=>line([9,2+i*.15],[16,2+i*.15],'#09161b',1.2))}
    </g>
    ${wall(0,0,'x',9,true)}${wall(0,0,'y',10,true)}
    ${wall(9,2,'x',7,true)}${wall(9,0,'y',2,true)}
    <g stroke-dasharray="4 5">${line([9,2],[9,8],'#e1d49b',1.35)}</g>
    ${lights(largeCount,4.6,5.1,2.4,2.65,largeCount-1)}${lights(10-largeCount,12.6,4.84,1.95,1.68,largeCount+1)}
    ${wall(16,2,'y',6)}${wall(9,8,'x',7)}${wall(9,8,'y',2)}${wall(0,10,'x',9)}
    <g stroke="#95b4ad" fill="none" opacity=".75">
      <path d="M26 293l324 90m-330-84 12-12m312 102 12-12M652 423l126-102m-133 95 14 14m112-116 14 14" />
      ${[[58,109],[535,69],[718,123],[128,385],[408,26]].map(([x,y])=>`<path d="M${x-6} ${y}h12m-6 -6v12"/>`).join('')}
    </g>
  </svg>`
}
