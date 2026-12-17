'use strict'
// These are presentation choices over one set of Lean evaluations.
const sample = window.library.meta.cases.courts
const words = sample.page.text.split(' ')
const $ = selector => document.querySelector(selector)
const esc = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const phrase = (a,b) => esc(words.slice(a-1,b).join(' '))
const range = (n,fn) => Array.from({length:n},(_,i)=>fn(i)).join('')
const t = (en,he) => language === 'he' ? he : en
const modes = ['folio','plan','probe']
const votes = new Map()
let language, mode, large, small, state, answer, interpretation, drag
const modeName = key => ({
  folio:t('Marginalia','בשולי הדף'),
  plan:t('Floor plan','תכנית החצרות'),
  probe:t('Predict','מה יקרה?')
})[key]
const address = () => t('Orach Chayim 55:16','אורח חיים נ״ה ט״ז')
const title = () => t('Two courtyards','שתי חצרות')
const geometry = () => t('The small courtyard opens across its entire width into the large one.','החצר הקטנה פתוחה במלוא רוחבה לחצר הגדולה.')
const bigName = () => t('Large courtyard','חצר גדולה')
const smallName = () => t('Small courtyard','חצר קטנה')
const question = () => t('Can the ten form a minyan?','האם העשרה מצטרפים למניין?')
const link = (key=mode,n=large,lang=language) => `#${lang}/${key}/${n}`
const explorerLink = () => `index.html#${language}/read/oc/55/16${state.matches.length?'/'+state.matches[0]:''}`
const result = key => ({
  yes:t('They count together','מצטרפים'),
  no:t('They do not count together','אין מצטרפים'),
  open:t('No matching rule','אין כלל מתאים')
})[key]
const note = () => answer==='open'
  ? (large>5?t('The text mentions a majority. The model only encodes the three stated examples.','הטעם מזכיר רוב. המודל כולל רק את שלוש הדוגמאות המפורשות.')
    :t('None of the three examples covers this split. The question stays open in this model.','אף אחת משלוש הדוגמאות אינה מכסה חלוקה זו. השאלה פתוחה במודל הנוכחי.'))
  : (large===9?t('The passage treats the smaller space as a corner of the larger one.','הסעיף מתייחס לחצר הקטנה כקרן זווית של החצר הגדולה.')
    :large===5?t('The text explicitly addresses an even split.','הסעיף מתייחס במפורש לחלוקה שווה.')
    :t('The result changes when the nine stand in the smaller space.','התוצאה משתנה כשהתשעה עומדים בחצר הקטנה.'))
const cite = () => {
  const rule=sample.page.rows[state.matches[0]]
  return rule ? `<q dir="rtl" lang="he">${phrase(rule.first,rule.last)}</q>` : ''
}

function frame() {
  const paths = {
    folio:'M3 4h11M3 8h11M3 12h8M3 16h11M18 3v14',
    plan:'M12 8V3H2v14h10v-5m0-4h6v4h-6M5 7h3M5 10h3M5 13h3',
    probe:'M2 10h3l2-6 4 13 2-7h5'
  }
  document.documentElement.lang = language
  document.documentElement.dir = t('ltr','rtl')
  document.body.className=mode
  document.title=modeName(mode)+' · '+title()
  $('#chooser').innerHTML=`
    <a class="home" href="index.html#${language}/play/courts/${large-1}">${t('Shulchan Aruch Lab','מעבדת שולחן ערוך')}</a>
    <nav aria-label="${t('Playground design','עיצוב הניסוי')}">
    ${modes.map(key=>`<a href="${link(key)}" ${key===mode?'aria-current="page"':''}><svg viewBox="0 0 20 20" aria-hidden="true"><path d="${paths[key]}"/></svg>${modeName(key)}</a>`).join('')}
    </nav>
    <a class="lang" href="${link(mode,large,t('he','en'))}">${t('עברית','English')}</a>`
  $('footer').innerHTML=`<a href="${explorerLink()}">${t('Read in Explorer','פתיחה בעיון')} · ${address()}</a>
    <span>${t('Lemberg, 1893 via Sefaria · For study only','למברג, 1893 דרך ספריא · לעיון בלבד')}</span>`
}

function folio() {
  const example=(n,start,end)=>`<a class="example" data-n="${n}" href="${link(mode,n)}"
    ${large===n?'aria-current="true"':''}>${phrase(start,end)}</a>`
  return `<section class="spread">
    <header class="running"><span>${t('Shulchan Aruch','שולחן ערוך')}</span>
      <span aria-hidden="true" class="flourish">❦</span><a href="${explorerLink()}">${address()}</a></header>
    <div class="leaf">
      <article>
        <h1>${title()}</h1>
        <p class="hint">${t('Select an underlined phrase to try the split it describes.','בחרו ביטוי מסומן בקו כדי לבדוק את החלוקה המתוארת בו.')}</p>
        <div class="original" lang="he" dir="rtl">
          <p>${phrase(1,25)} <small>${phrase(26,30)}</small> ${phrase(31,47)}</p>
          <p>${example(9,48,54)} ${phrase(55,67)} ${example(1,68,74)} ${phrase(75,75)} ${example(5,76,79)} <span class="${answer==='no'?'inked':''}">${phrase(80,81)}</span></p>
        </div>
        ${language==='en'?`<details ${interpretation?'open':''}><summary>English study paraphrase</summary><p>${Object.entries(glosses.courts).map(([i,s])=>sample.page.rows[state.matches[0]]?.first===+i?' <mark>'+esc(s)+'</mark>':esc(s)).join(' ')}</p></details>`:''}
      </article>
      <aside>
        <h2>${question()}</h2>
        <div class="balance">
          <div><span>${bigName()}</span><strong>${large}</strong></div>
          <i aria-hidden="true">+</i>
          <div><span>${smallName()}</span><strong>${small}</strong></div>
        </div>
        <label for="count">${t('People in the large courtyard','אנשים בחצר הגדולה')}</label>
        <input dir="ltr" type="range" id="count" min="1" max="9" step="1" value="${large}">
        <div class="ruler" dir="ltr">${range(9,i=>`<button data-n="${i+1}" aria-pressed="${large===i+1}">${i+1}</button>`)}</div>
        <div class="judgment">
          <small>${t('In the model','לפי המודל')}</small>
          <h3>${result(answer)}</h3>
          <p>${note()}</p>
        </div>
      </aside>
    </div>
  </section>`
}

// Top-down drawing. Each person is also a real, keyboard-operable transfer button.
function pins(first,n,cx,cy,dx,dy,delta) {
  return range(n,i=>{
    const r=Math.floor(i/3),cols=Math.min(3,n-3*r)
    const x=cx+(i%3-(cols-1)/2)*dx, y=cy+(r-(Math.ceil(n/3)-1)/2)*dy
    const angle=((i*37)%67)-34+(delta===1?170:0)
    const label=delta===1?t('Move to the large courtyard','העברה לחצר הגדולה'):t('Move to the small courtyard','העברה לחצר הקטנה')
    return `<button class="pin ${delta===1?'white':'yellow'}" data-n="${large+delta}" data-pin="${i+first}" style="left:${x/10}%;top:${y/5}%" ${n===1?'disabled':''} aria-label="${label} · ${i+first+1}">
      <svg viewBox="0 0 64 64" aria-hidden="true"><g transform="rotate(${angle} 32 32)">
        <ellipse cx="30" cy="32" rx="16" ry="26" fill="currentColor"/>
        <path d="M29 14q-12-1-11 18t11 18M39 14l5-6m-5 42 5 6" fill="none" stroke="var(--blue)" stroke-width="2"/>
        <circle cx="36" cy="32" r="13" fill="currentColor" stroke="var(--blue)" stroke-width="2.6"/>
        <path d="M41 24q8 7 0 16" fill="none" stroke="var(--blue)" stroke-width="2"/>
      </g></svg></button>`
  })
}

function plan(){
  return `<section class="studio">
    <div class="plan-head"><div><a class="technical" href="${explorerLink()}">${address()}</a><h1>${title()}</h1></div>
      <p>${geometry()} ${t('Tap or drag a person across the opening.','לחצו על דמות או גררו אותה דרך הפתח.')}</p>
    </div>
    <div class="plan-body">
      <div class="floor">
        <div class="dimension" dir="ltr"><span>${bigName()}</span><span>${smallName()}</span></div>
        <div class="board" dir="ltr">
          <svg viewBox="0 0 1000 500" aria-hidden="true">
            <defs><pattern id="stone" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
              <path d="M0 0V9" stroke="#fff" stroke-width="2.2"/></pattern></defs>
            <g fill="none" stroke="#fff" stroke-width="1.4">
              <path d="M26 18V482M15 31H48M15 469H48M968 83V417M945 94H980M945 406H980"/>
              <path d="M16 41l20-20M16 479l20-20M958 104l20-20M958 416l20-20" stroke-width="2.4"/>
              <path d="M57 31H553V94H935V406H553V469H57Z" stroke-width="3"/>
              <path d="M57 31H553V94H935V406H553V469H57Z M75 49H535V112H917V388H535V451H75Z" fill-rule="evenodd" stroke-width="2.8" fill="url(#stone)"/>
              <path d="M544 112V388M485 250H603" stroke-dasharray="7 7" opacity=".8"/>
              <circle cx="544" cy="250" r="9" opacity=".75"/>
              <path d="M75 49L112 84H535V49ZM75 49L112 84V451H75ZM553 112L581 140H917V112Z" stroke="none" fill="#020f3a" opacity=".28"/>
              <path d="M285 20h40m-20-10v20M285 480h40m-20 10v-20M725 75h40m-20-10v20M725 427h40m-20 10v-20"/>
            </g>
          </svg>
          ${pins(0,large,305,250,130,118,-1)}${pins(large,small,736,250,105,91,1)}
        </div>
        <div class="transfer" dir="ltr">
          ${[large,small].map((count,i)=>`<div><button data-n="${large+(i?1:-1)}" ${count===1?'disabled':''} aria-label="${t('Remove one from ','הפחתת אדם אחד מתוך ')}${i?smallName():bigName()}">−</button>
          <b>${count}</b><button data-n="${large+(i?-1:1)}" ${count===9?'disabled':''} aria-label="${t('Add one to ','הוספת אדם אחד אל ')}${i?smallName():bigName()}">+</button></div>`).join('')}
        </div>
      </div>
      <aside class="annotation">
        <div class="technical">${t('Lean 4 · model output','Lean 4 · תוצאת המודל')}</div>
        <h2>${result(answer)}</h2><p>${note()}</p>${cite()}
        <details><summary>${t('Show Lean query','הצגת השאילתה')}</summary><pre dir="ltr">#eval (${esc(state.call)}).map Clause.outcome</pre></details>
      </aside>
    </div>
  </section>`
}

function probe(){
  const past=votes.get(large)
  const remaining=[9,5,6,1,8,4,7,3,2].filter(n=>!votes.has(n))
  const symbols={
    yes:'<circle cx="10" cy="12" r="6"/><circle cx="16" cy="12" r="6"/>',
    no:'<circle cx="6" cy="12" r="4.5"/><circle cx="20" cy="12" r="4.5"/>',
    open:'<circle cx="13" cy="12" r="8" stroke-dasharray="3 3"/><circle cx="13" cy="12" r="1.2"/>'
  }
  const score=[...votes.values()].filter(v=>v.choice===v.answer).length
  const leanResult=state.matches.map(i=>sample.page.rows[i].outcome)
  const transfer=(number,label,target)=>`<button dir="${t('ltr','rtl')}" data-n="${target}" ${number===1?'disabled':''}
    aria-label="${label} · ${number} · ${t('Move one to the other courtyard','העברת אדם לחצר השנייה')}"><b>${number}</b> ${label}</button>`
  return `<section class="quiz">
    <div class="quiz-grid">
      <figure class="model-figure">
        <a class="incipit" href="${explorerLink()}" dir="rtl" lang="he">${phrase(1,5)}</a>
        ${courtyardEngraving(large)}
        <figcaption dir="ltr">
          ${transfer(large,bigName(),large-1)}
          <i aria-hidden="true"></i>
          ${transfer(small,smallName(),large+1)}
        </figcaption>
        <div class="move-hint">${t('Select a light to move one person across.','לחצו על נקודת אור כדי להעביר אדם לחצר השנייה.')}</div>
      </figure>
      <aside class="prediction">
        <a class="locus" href="${explorerLink()}">${address()}</a>
        ${past?`<div class="reveal">
          <div class="prediction-made">${past.choice===answer?t('Your prediction matches Lean','התחזית תואמת לתוצאת Lean'):t('Your prediction','התחזית שלכם')+' · '+result(past.choice)}</div>
          <h1>${result(answer)}</h1>
          ${cite()}<p>${note()}</p>
          <details><summary>${t('Inspect the Lean result','עיון בתוצאה ב־Lean')}</summary>
          <pre dir="ltr">#eval (${esc(state.call)}).map Clause.outcome
<span>${esc(JSON.stringify(leanResult))}</span></pre></details>
          ${!remaining.length?`<b>${t('Correct predictions','תחזיות נכונות')} · <bdi>${score} / 9</bdi></b>`:''}
          <button class="next" ${remaining.length?'data-n="'+remaining[0]+'"':'data-reset'}>${remaining.length?t('Try another split','לחלוקה הבאה'):t('Start again','מתחילים מחדש')}</button></div>`:
        `<h1>${t('Can they form<br><em>a minyan?</em>','האם העשרה<br><em>מצטרפים למניין?</em>')}</h1>
        <p>${t('The small courtyard opens fully into the larger one. A section of wall remains on each side of the opening.','החצר הקטנה פתוחה במלוא רוחבה לגדולה. בחצר הגדולה נשארו פסים משני צדי הפתח.')}</p>
        <h2>${t('Predict the Lean result','מה יחזיר המודל ב־Lean?')}</h2>
        <div class="answers">${Object.keys(symbols).map(key=>`<button data-vote="${key}"><svg width="26" height="24" viewBox="0 0 26 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">${symbols[key]}</svg>${result(key)}</button>`).join('')}</div>`}
      </aside>
    </div>
    <div class="strip-head"><span>${t('Choose a split','בחירת חלוקה')}</span>
      <span>${votes.size?`<button data-reset>${t('Clear predictions','איפוס תחזיות')}</button>`:''}${t('Tried','נבדקו')} <bdi>${votes.size} / 9</bdi></span>
    </div>
    <div class="strip" dir="ltr">${range(9,i=>{
      const n=i+1, v=votes.get(n)
      return `<button data-n="${n}" aria-pressed="${n===large}" aria-label="${n} · ${bigName()}, ${10-n} · ${smallName()}${v?', '+result(v.answer):''}">
        <span>${n}</span><i>/</i><span>${10-n}</span>
        <small aria-hidden="true">${v?({yes:'✓',no:'×',open:'?'})[v.answer]:''}</small></button>`
    })}</div>
  </section>`
}
function render(){
  const [l,key,count]=location.hash.slice(1).split('/')
  language=l==='he'?'he':'en'
  mode=modes.includes(key)?key:'folio'
  large=/^[1-9]$/.test(count)?Number(count):9
  small=10-large
  state=sample.states.find(s=>s.choices[0]===large)
  const reading=sample.page.rows[state.matches[0]]
  answer=reading?(reading.outcome==='מצטרפים'?'yes':'no'):'open'
  frame()
  $('main').innerHTML=({folio,plan,probe})[mode]()
  $('#announce').textContent=`${bigName()} ${large}, ${smallName()} ${small}. ${mode==='probe'&&!votes.has(large)?question():result(answer)}`
  const details=$('.leaf details')
  if(details)details.ontoggle=()=>{interpretation=details.open}
}
function change(n,focus){
  if(!Number.isInteger(n)||n<1||n>9)return
  history.replaceState(null,'',link(mode,n))
  render()
  if(focus)$(focus)?.focus({preventScroll:true})
}
document.addEventListener('click',e=>{
  const control=e.target.closest('[data-n],[data-vote],[data-reset]')
  if(!control||e.ctrlKey||e.metaKey)return
  e.preventDefault()
  if('reset' in control.dataset){
    votes.clear()
    change(9,'.answers button')
  }else if(control.dataset.vote){
    votes.set(large,{choice:control.dataset.vote,answer})
    change(large,'.next')
  }else{
    const n=Number(control.dataset.n)
    const focus=control.matches('.pin')?'.pin:not(:disabled)':control.closest('.transfer')?'.transfer button:not(:disabled)':
      control.matches('.next')?'.answers button':control.closest('.strip')?`.strip [data-n="${n}"]`:
      control.closest('figcaption')?(n===1||n===9?'figcaption button:not(:disabled)':n<large?'figcaption button:first-child':'figcaption button:last-child'):`[data-n="${n}"]`
    change(n,e.detail===0?focus:null)
  }
})
// Keep the native range element in the document throughout pointer movement.
document.addEventListener('input',e=>{
  if(e.target.id!=='count')return
  const slider=e.target, n=Number(slider.value)
  history.replaceState(null,'',link(mode,n))
  large=n
  small=10-n
  state=sample.states.find(s=>s.choices[0]===large)
  answer=state.matches.length?(sample.page.rows[state.matches[0]].outcome==='מצטרפים'?'yes':'no'):'open'
  const root=document.createElement('div')
  root.innerHTML=folio()
  for(const selector of ['.leaf article','.balance','.ruler','.judgment'])$(selector).replaceWith(root.querySelector(selector))
  const details=$('.leaf details')
  if(details)details.ontoggle=()=>{interpretation=details.open}
  frame()
  $('#announce').textContent=result(answer)
})
document.addEventListener('pointerdown',e=>{
  const pin=e.target.closest('.pin:not(:disabled)')
  if(!pin||e.button!==0||drag)return
  pin.setPointerCapture(e.pointerId)
  drag={pin,id:e.pointerId,x:e.clientX,y:e.clientY,moved:false}
})
document.addEventListener('pointermove',e=>{
  if(!drag||drag.id!==e.pointerId)return
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y
  if(Math.hypot(dx,dy)>6)drag.moved=true
  if(drag.moved){
    drag.pin.style.transform=`translate(-50%,-50%) translate(${dx}px,${dy}px) scale(1.12)`
    drag.pin.classList.add('moving')
  }
})
function drop(e){
  if(!drag||drag.id!==e.pointerId)return
  const {pin,moved}=drag
  drag=null
  if(!moved)return
  pin.style.transform=''
  pin.classList.remove('moving')
  pin.addEventListener('click',ev=>{ev.stopPropagation();ev.preventDefault()},{once:true})
  const rect=$('.board').getBoundingClientRect()
  const x=(e.clientX-rect.left)/rect.width,y=(e.clientY-rect.top)/rect.height
  const target=Number(pin.dataset.n)
  const valid=target<large?x>.544&&x<.935&&y>.188&&y<.812:x>.057&&x<.544&&y>.062&&y<.938
  change(e.type==='pointerup'&&valid?target:large)
}
document.addEventListener('pointerup',drop)
document.addEventListener('pointercancel',drop)
window.addEventListener('hashchange',()=>{render();window.scrollTo(0,0)})
render()
