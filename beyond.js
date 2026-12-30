'use strict'
const beyond=(()=>{
 const title=()=>t('Beyond the Example','מעבר לדוגמה')
 // Keep the original arithmetic models and Lean results separate from open comparisons.
 const cache=new Map()
 const both=(en,he)=>en+' '+he
 function plates(tLocal=t){
  const key=tLocal===both?'both':lang
  if(cache.has(key))return cache.get(key)
  const catalog={
   'oc-399-2':[tLocal('A rope to the river','חבל עד הנהר'),t('Distance in cubits','מרחק באמות'),[75,80,85,90,95,55,60,65,70]],
   'oc-55-16':[tLocal('A majority in the courtyard','רוב בחצר הגדולה'),t('Large / small','גדולה / קטנה'),null,'They count together.'],
   'oc-197-2':[tLocal('Ten at the table','עשרה סביב השולחן'),t('Grain / vegetables','דגן / ירק'),null,'They count together for zimmun.'],
   'yd-201-19':[tLocal('Two pools, three log','שני מקוואות ושלושה לוגים'),t('Drawn water in each pool (log)','מים שאובים בכל מקווה בלוגים'),[1.5,2,2.5,0.5,1]],
   'yd-279-3':[tLocal('Errors in a scroll','טעויות בספר תורה'),t('Errors found','מספר הטעויות'),null,'Reading must wait until the scroll is corrected.'],
   'oc-275-2':[tLocal('Reading by lamplight','קריאה לאור הנר'),t('Readers on the same subject','קוראים באותו עניין'),null,'They may read together.'],
   'oc-193-6':[tLocal('Three groups of diners','שלוש חבורות'),t('Diners per group','סועדים בכל חבורה'),null,'One diner from each group may leave to form a zimmun together.'],
   'oc-333-2':[tLocal('Too many trips?','כמה הליכות?'),t('Original baskets','מספר הקופות בתחילה'),null,'Do not divide the load into smaller baskets for more trips.'],
   'oc-360-2':[tLocal('Before nightfall','בכניסת השבת'),t('People present at the start','שובתים בתחילה'),null,'The restriction remains after others arrive.'],
   'oc-372-12':[tLocal('Ledges on the wall','זיזים בכותל'),t('Height in handbreadths','גובה בטפחים'),null,'Two ledges are required, one in the lower ten and the other in the upper ten.'],
   'oc-397-5':[tLocal('Who tends the flock?','למי נמסרה הבהמה?'),t('Shepherds','רועים'),null,'The animal follows its owner’s festival travel limits.'],
   'oc-439-3':[tLocal('One loaf missing','כיכר אחת חסרה'),t('Left / found','הונחו / נמצאו'),null,'Search for all ten original loaves.']
  }
  for(const [id,scene] of bxScenes){
   if(catalog[id])throw new Error('Duplicate question '+id)
   catalog[id]=[tLocal(...scene.title),t('Compare','השוואה'),[0,1]]
  }
  // Mix comparisons from all four books with the original tested cases.
  const featured=['eh-12-2','cm-308-4','oc-399-2','yd-87-3','oc-55-16','yd-279-3','oc-588-3','yd-251-12',
   'eh-17-26','cm-155-7','eh-62-2','cm-232-1','oc-197-2','yd-201-19','oc-8-4','yd-331-89','oc-275-2','yd-129-6']
  const ordered=Object.fromEntries([...new Set([...featured,...Object.keys(catalog)])].map(id=>[id,catalog[id]]))
  cache.set(key,ordered)
  return ordered
 }
 const choices=d=>d.test?.values||plates()[d.id]?.[2]
 // Drawings use a binary scene state. Lean uses the actual case inputs.
 const testedText={
  'eh-12-2':'The lone expert may not marry her.',
  'cm-143-1':'The cited view restricts this rule to villages where market business occupies people.',
  'cm-227-10':'Only the buyer can withdraw.',
  'cm-227-12':'The seller returns one unit of overcharge.',
  'cm-232-1':'The sale stands. The error is corrected even years later.',
  'cm-308-4':'The renter is liable.'
 }
 const stateLabel=(d,n)=>bxScenes.has(d.id)?t(...bxScenes.get(d.id).labels[d.test?d.test.values.indexOf(n):n]):!['oc-197-2','oc-55-16','oc-439-3','yd-201-19'].includes(d.id)?String(n):n+' / '+(d.s===439?n-1:(d.s===201?3:10)-n)
 const kind=d=>d.test?t('Lean test','בדיקת Lean'):bxScenes.has(d.id)?categories()[d.cat]:choices(d)?t('Arithmetic','חישוב'):categories()[d.cat]
 const communityMode=key=>'community-'+key
 const communityKey=mode=>community.keys.find(key=>communityMode(key)===mode)
 const researchMode=key=>'research-'+key
 const researchKey=mode=>research.keys.find(key=>researchMode(key)===mode)
 function overlapNote(key){
  const n=research.overlap[key]
  if(key!=='disagreements')return t(
   'Across all four books, '+n+' of the '+research.counts[key]+' questions in this group also appear under “'+research.label('disagreements')+'”.',
   'בכל ארבעת החלקים, '+n+' מתוך '+research.counts[key]+' השאלות בקבוצה זו מופיעות גם ברשימת ״'+research.label('disagreements')+'״.')
  const {explicit,inferred,related}=research.overlap
  return t(
   'These questions also appear in the research totals. '+explicit+' have explicit discussions, '+inferred+' involve inferences and '+related+' have only related sources.',
   'השאלות האלה נכללות גם בסיכום הממצאים. ב־'+explicit+' מהן מצאנו דיון מפורש, ב־'+inferred+' הסקנו מכלל רחב וב־'+related+' מצאנו רק דיון קרוב.')
 }
 const categories=()=>({
  illustrated:t('Gallery','גלריה'),questions:t('Question list','רשימת שאלות'),open:t('Help find sources','חיפוש מקורות'),new:t('New questions','שאלות חדשות'),followup:t('Further study','עיון נוסף'),prints:t('Se’if scans','סריקות הסעיפים'),ahs:t('Arukh HaShulchan','ערוך השולחן'),focus:t('Five questions revisited','חמש שאלות בעיון חוזר'),N:t('Numbers and measures','מספרים ומידות'),A:t('Analogies','מקרים דומים'),
  E:t('Extended in the text','הרחבה מפורשת'),P:t('Parallel wording','לשון מקבילה'),R:t('Set aside','נותרו בצד'),all:t('Full review','כל הסקירה')
 })
 const isQuestion=d=>d.cat==='A'||d.cat==='N'
 const path=(d,i=0)=>'beyond/'+d.id+(i?'/'+i:'')
 const label=d=>t(d.en,d.he)
 const defaults={mode:'illustrated',volume:'',q:'',stage:'',page:0}
 let filters={...defaults}
 let updateCommunity=null
 const galleryPath=()=>filters.volume?'beyond/'+filters.mode+'/'+filters.volume:
  filters.mode==='illustrated'?'beyond':'beyond/'+filters.mode
 function noteLink(d){
  const open=filters.mode==='open'
  return `<a class="bx-row" href="${href(path(d))}">
   <span><strong>${cite(d,true)}</strong><small>${open?esc(plates()[d.id][0]):kind(d)}</small></span>
   <span>${esc(open?beyondReview.request(d):label(d))}${!isQuestion(d)?`<small dir="rtl" lang="he">${esc(d.reason)}</small>`:''}</span>${icon('arrow',19)}</a>`
 }
 function plate(d){
  const [name,what]=plates()[d.id], [a,b]=choices(d)
  return `<a href="${href(path(d))}" class="plate" data-drawing="${d.id}">
   <span class="plate-no">${kind(d)}</span>
   <span class="plate-art" dir="ltr" aria-hidden="true">${beyondArt(d,a)}</span>
   <div class="plate-caption"><div><h2>${esc(name)}</h2><span>${cite(d,true)}</span>
    <div class="bx-switch"><bdi>${esc(stateLabel(d,a))}</bdi> ${t('→','←')} <bdi>${esc(stateLabel(d,b))}</bdi></div></div>${icon('arrow',22)}</div>
   <span class="sr-only">${what}</span></a>`
 }
 function find(data,f){
  const namesById=plates(both),q=normal(f.q),status=communityKey(f.mode),finding=researchKey(f.mode)
  const byId=new Map(data.map(d=>[d.id,d]))
  const pool=f.mode==='illustrated'?Object.keys(namesById).map(key=>byId.get(key)):data
  return pool.filter(d=>{
   if(f.mode==='new'&&(!isQuestion(d)||d.stage!==3))return false
   if(f.mode==='ahs'&&!d.review?.ahs)return false
   if(f.mode==='focus'&&!d.review?.ahs?.focus)return false
   if(f.mode==='prints'&&!d.review?.scans)return false
   if(f.mode==='followup'&&!d.review?.previous)return false
   if(f.mode==='questions'&&!isQuestion(d))return false
   if(f.mode==='open'&&!beyondRequests[d.id])return false
   if(finding&&(!isQuestion(d)||!research.matches(d,finding)))return false
   if(status&&(!isQuestion(d)||community.status(d.id)!==status))return false
   if(f.mode.length===1&&f.mode!==d.cat)return false
   if(f.volume&&f.volume!==d.part||f.stage&&+f.stage!==d.stage)return false
   if(!q)return true
   const hebRef=heb(d.s)+' '+heb(d.k)
   const abbreviation=({oc:'או״ח',yd:'יו״ד',eh:'אה״ע',cm:'חו״מ'})[d.part]||books[d.part].he
   return normal([...(f.mode==='open'?beyondRequests[d.id]:[]),...(bxScenes.get(d.id)?.labels.flat()||[]),abbreviation+' '+hebRef,books[d.part].he+' '+hebRef,namesById[d.id]?.[0]||'',d.id,cite(d),cite(d,true),names[d.part],books[d.part].he,d.en,d.he,d.reason,d.paraphrase||'',...(d.review?.ahs?['Arukh HaShulchan','Aruch HaShulchan','ערוך השולחן','ערוך השלחן',...d.review.ahs.sources.flatMap(s=>[s.ref,ahsAddress(s,'en'),ahsAddress(s,'he')])]:[]),...(d.review?.focus?.request||[]),...(d.review?.ladder?['Arukh HaShulchan HeAtid','ערוך השולחן העתיד','38169']:[]),...(d.review?.sources||[]).flatMap(s=>[s.ref,s.he]),...(d.review?.recheck?.scans||[]).flatMap(s=>[s.en,s.he]),...(d.review?.scans||[]).flatMap(s=>[s.en,s.he])].join(' ')).includes(q)
  })
 }
 function credit(){
  return t('Inspired by the courtyard question from ','בעקבות שאלת החצרות של ')+external(projectRepo+'/issues/1',t('Ohav Ben Yanai','אוהב בן ינאי')+' (@ohavben)')
 }
 function gallery(data){
  document.title=title()+' · '+t('Playground','ניסויים')
  const f=filters, cats=categories()
  const evidenceCount=category=>data.filter(d=>d.review?.cat===category).length
  const counts=Object.fromEntries(Object.keys(cats).map(key=>[key,find(data,{...defaults,mode:key}).length]))
  const option=(key,text,value)=>`<option value="${key}" ${value===key?'selected':''}>${text}</option>`
  const findings=t('Research findings','ממצאי המחקר'),group=t('Community activity','פעילות הקהילה')
  const heading=(area,text)=>`<div class="bx-overview"><h2 class="micro">${text}</h2>
   <a href="${href('home/'+area)}">${t('Overview','סקירה כללית')}${icon('arrow',16)}</a></div>`
  const statusOption=key=>community.label(key)+' · '+community.snapshot().counts[key]
  app.innerHTML=`<section class="gallery bx">
   <div class="gallery-head"><div><h1>${title()}</h1>
    <p>${t('Change the example and make a prediction to reveal the commentaries.','שנו את הדוגמה ובחרו השערה כדי לגלות מה כתבו המפרשים.')}</p></div>
    <div class="volumes">${['illustrated','questions','all'].map(m=>`<button data-mode="${m}">${cats[m]} <bdi>${counts[m]}</bdi></button>`).join('')}</div>
   </div>
   <div class="review-nav">
    <span>${t('Explore by book','עיון לפי חלק')}</span>
    ${['oc','yd','eh','cm'].map(p=>`<a href="${href('beyond/illustrated/'+p)}" ${p===f.volume?'aria-current="page"':''}>${book(p)} <bdi>${data.filter(d=>d.part===p&&isQuestion(d)).length}</bdi></a>`).join('')}
   </div>
   <div class="bx-tools">
    <input type="search" id="bx-query" dir="auto" value="${esc(f.q)}" aria-label="${t('Search the review','חיפוש בסקירה')}" placeholder="${t('Topic, author or citation','נושא, מחבר או מראה מקום')}">
    <select id="bx-type" aria-label="${t('Collection','אוסף')}">
     ${Object.entries(cats).map(([k,v])=>option(k,v+' · '+counts[k],f.mode)).join('')}
     <optgroup label="${findings}">${research.keys.map(key=>option(researchMode(key),research.label(key)+' · '+research.counts[key],f.mode)).join('')}</optgroup>
     <optgroup label="${group}">${community.keys.map(key=>option(communityMode(key),statusOption(key),f.mode)).join('')}</optgroup>
    </select>
    <select id="bx-volume" aria-label="${t('Volume','חלק')}">${['',...Object.keys(books)].map(p=>option(p,p?book(p):t('All books','כל החלקים'),f.volume)).join('')}</select>
    <select id="bx-stage" aria-label="${t('Review round','סבב סקירה')}">${['',1,2,3].map(n=>option(n,[t('All rounds','כל הסבבים'),t('First review','סקירה ראשונה'),t('Second review','סקירה שנייה'),t('Third review','סקירה שלישית')][+n],f.stage)).join('')}</select>
   </div>
   <div class="bx-status"><span role="status"></span><button data-mode="ahs">${cats.ahs} <bdi>${counts.ahs}</bdi></button><button data-mode="new">${t('New questions','שאלות חדשות')} <bdi>${counts.new}</bdi></button><button data-mode="followup">${cats.followup} <bdi>${counts.followup}</bdi></button><button data-mode="prints">${cats.prints} <bdi>${counts.prints}</bdi></button><button data-mode="open">${cats.open} <bdi>${counts.open}</bdi></button><button id="bx-clear">${icon('reset',15)}${t('Clear filters','ניקוי מסננים')}</button></div>
   <div id="bx-ahs" class="bx-queue" hidden>
    <div><h2>${cats.ahs}</h2><p>${t('Choose a question and make a prediction to see the Hebrew excerpt, its printed page and the limits of the comparison. Some passages come from another chapter.','בחרו שאלה והשערה כדי לראות את המובאה, את העמוד הסרוק ואת גבולות ההשוואה. חלק מהמקורות מובאים מסימן אחר.')}</p></div>
    <button class="bx-link" data-mode="focus">${cats.focus} ${icon('arrow',18)}</button>
   </div>
   <div id="bx-queue" hidden>${beyondReview.queue()}</div>
   <section id="bx-research" hidden>
    ${heading('research',findings)}
    <div class="bx-legend">${research.keys.map(key=>`<button data-mode="${researchMode(key)}"><span>${research.label(key)}</span><bdi>${research.counts[key]}</bdi></button>`).join('')}</div>
    <p></p><small></small>
   </section>
   <section id="bx-community" hidden>
    ${heading('community',group)}
    <div class="bx-legend">${community.keys.map(key=>`<button data-mode="${communityMode(key)}">${community.badge(key)}<bdi>${community.snapshot().counts[key]}</bdi></button>`).join('')}</div>
    <p></p><small>${beyondReview.communityNote()}</small>
    <small class="bx-freshness"></small>
   </section>
   <div id="bx-jump" class="bx-jump"></div>
   <div id="bx-list"></div><div class="bx-paging"></div>
   <details class="bx-method"><summary>${t('How we reviewed the passages','איך סקרנו את הסעיפים')}</summary>
    <p>${t('In Orach Chayim and Yoreh De’ah we screened 4,884 reasons and reviewed 1,341 selected passages. In Even HaEzer, its two appendices and Choshen Mishpat we reviewed every passage with a reason, covering 1,081 reasons in 871 passages. Each entry highlights one reason.','באורח חיים וביורה דעה סיננו 4,884 טעמים וסקרנו 1,341 סעיפים שנבחרו. באבן העזר, בשני הנספחים ובחושן משפט בדקנו כל סעיף עם טעם מסומן, בסך הכול 1,081 טעמים ב־871 סעיפים. בכל סעיף מודגש טעם אחד.')}</p>
    <p>${t('Each of the 72 follow-ups in Orach Chayim and Yoreh De’ah pairs a commentary with a responsum and links to a scan of the se’if. The 70 questions in Even HaEzer and Choshen Mishpat also pair both kinds of sources. We tested 16 pairs across the collection with Lean. The questions and AI-assisted summaries await human review.','בכל אחד מ־72 העיונים החוזרים באורח חיים וביורה דעה נבדקו פירוש ותשובה וצורף קישור לסריקת הסעיף. גם ב־70 השאלות באבן העזר ובחושן משפט נבדקו שני סוגי המקורות. באוסף כולו נבדקו 16 זוגות ב־Lean. השאלות והתמציות שנערכו בסיוע בינה מלאכותית ממתינות לביקורת אנושית.')}</p>
    <p>${credit()}</p>
   </details>
  </section>`
  let displayed=[]
  function draw(fromUpdate=false){
   const matches=find(data,f), illustrated=['illustrated','N','A','new','followup','prints','ahs','focus'].includes(f.mode), size=24
   const total=matches.length, pages=Math.ceil(total/size)
   const status=communityKey(f.mode),finding=researchKey(f.mode)
   $('#bx-research').hidden=!finding
   if(finding){
    $('#bx-research p').textContent=research.description(finding)
    $('#bx-research small').textContent=overlapNote(finding)
   }
   if(status){
    $('#bx-community .bx-freshness').textContent=beyondReview.freshness()
    if(fromUpdate&&matches.length===displayed.length&&matches.every((d,i)=>displayed[i]===d))return
    $('#bx-community p').textContent=community.description(status)
   }
   displayed=matches
   $('#bx-community').hidden=!status
   f.page=Math.max(0,Math.min(f.page,pages-1))
   const start=f.page*size,rows=matches.slice(start,start+size)
   for(const b of app.querySelectorAll('[data-mode]:not(.bx-link)'))b.setAttribute('aria-pressed',b.dataset.mode===f.mode)
   $('#bx-ahs').hidden=!['ahs','focus'].includes(f.mode)
   $('#bx-ahs h2').textContent=f.mode==='focus'?cats.focus:cats.ahs
   const switchView=$('#bx-ahs button')
   switchView.dataset.mode=f.mode==='ahs'?'focus':'ahs'
   switchView.innerHTML=(f.mode==='ahs'?cats.focus:t('All 213 questions','כל 213 השאלות'))+icon('arrow',18)
   $('#bx-queue').hidden=f.mode!=='open'
   for(const a of app.querySelectorAll('.review-nav a')){
    if(a.hash===href('beyond/illustrated/'+f.volume))a.setAttribute('aria-current','page')
    else a.removeAttribute('aria-current')
   }
   $('#bx-type').value=f.mode
   $('#bx-stage').disabled=f.mode==='new'
   if($('#bx-stage').disabled)$('#bx-stage').value=3
   else $('#bx-stage').value=f.stage
   $('.bx-status span').innerHTML=total?(t('Showing ','מציגים ')+'<bdi dir="ltr">'+(start+1)+'–'+(start+rows.length)+'</bdi>'+t(' of ',' מתוך ')+total):t('No results in this collection','אין תוצאות באוסף הזה')
   const list=$('#bx-list')
   list.className=illustrated?'plates':'bx-rows'
   list.innerHTML=rows.map(illustrated?plate:noteLink).join('')
   if(!total&&f.mode!=='all')list.innerHTML=`<button class="bx-link" data-all>${t('Search the full review','חיפוש בכל הסקירה')} ${icon('arrow',18)}</button>`
   const all=$('[data-all]')
   if(all)all.onclick=()=>set('mode','all')
   for(const a of list.querySelectorAll('a')){
    a.onclick=()=>history.replaceState({fromBeyond:a.hash.split('/')[2]},'')
    if(!fromUpdate&&history.state?.fromBeyond===a.hash.split('/')[2]&&document.activeElement===document.body){
     a.focus({preventScroll:true});a.scrollIntoView({block:'nearest'})
    }
    if(!a.dataset.drawing)continue
    const d=rows.find(x=>x.id===a.dataset.drawing)
    const preview=i=>{
     if(!matchMedia('(prefers-reduced-motion: reduce)').matches)a.querySelector('.plate-art').innerHTML=beyondArt(d,choices(d)[i])
    }
    a.onpointerenter=e=>{if(e.pointerType==='mouse')preview(1)}
    a.onpointerleave=()=>preview(0)
    a.onfocus=()=>preview(1)
    a.onblur=()=>preview(0)
   }
   $('.bx-paging').innerHTML=pages<=1?'':`<button data-go="-1" ${f.page?'':'disabled'}>${t('Previous','הקודם')}</button><bdi>${f.page+1} / ${pages}</bdi><button data-go="1" ${f.page===pages-1?'disabled':''}>${t('Next','הבא')}</button>`
   const jump=$('#bx-jump')
   jump.hidden=!illustrated||pages<=1
   jump.innerHTML=jump.hidden?'':repeat(pages,i=>`<button data-page="${i}" aria-label="${t('Page','עמוד')} ${i+1}" ${f.page===i?'aria-current="page"':''}>${i+1}</button>`)
   for(const b of app.querySelectorAll('[data-go],[data-page]'))b.onclick=()=>{
    f.page=b.dataset.go?f.page+Number(b.dataset.go):Number(b.dataset.page)
    draw()
    $('.bx-tools').scrollIntoView({block:'start'})
    $('#bx-list a')?.focus({preventScroll:true})
   }
  }
  function set(key,value){
   f[key]=value;f.page=0
   if(key==='mode'||key==='volume'){
    if(['new','followup','prints','open','ahs','focus'].includes(value)||communityKey(value)||researchKey(value))f.stage=''
    route=galleryPath()
    history.replaceState(null,'',href(route));chrome()
   }
   draw()
  }
  for(const b of app.querySelectorAll('[data-mode]'))b.onclick=()=>set('mode',b.dataset.mode)
  $('#bx-ahs button').onclick=e=>{
   Object.assign(f,defaults)
   $('#bx-volume').value=$('#bx-query').value=''
   set('mode',e.currentTarget.dataset.mode)
  }
  $('#bx-type').onchange=e=>set('mode',e.target.value)
  $('#bx-query').oninput=e=>set('q',e.target.value)
  $('#bx-volume').onchange=e=>set('volume',e.target.value)
  $('#bx-stage').onchange=e=>set('stage',+e.target.value||'')
  $('#bx-clear').onclick=()=>{Object.assign(f,{...defaults,mode:f.mode});route=galleryPath();history.replaceState(null,'',href(route));chrome();gallery(data);$('#bx-query').focus()}
  updateCommunity=()=>{
   for(const key of community.keys){
    const mode=communityMode(key)
    $('#bx-type option[value="'+mode+'"]').textContent=statusOption(key)
    $('#bx-community [data-mode="'+mode+'"] bdi').textContent=community.snapshot().counts[key]
   }
   if(!communityKey(f.mode))return
   const active=document.activeElement
   draw(true)
   if(active&&!active.isConnected){
    const replacement=Array.from(app.querySelectorAll('.bx-row')).find(a=>a.hash===active.hash)||$('#bx-type')
    replacement.focus({preventScroll:true})
   }
  }
  draw()
 }
 function evidence(d,page){
  const {part:p,s,k}=d
  const en=page.translation
  return `<div class="bx-evidence">
   <div class="micro">${t('Reason','הטעם')} · ${layer(page.rows[d.i].layer)}</div>
   ${lang==='he'&&bxScenes.has(d.id)&&!d.test?'':`<blockquote lang="he" dir="rtl">${esc(d.reason)}</blockquote>`}
   ${d.paraphrase&&lang==='en'&&(!bxScenes.has(d.id)||d.test)?`<p>${esc(d.paraphrase)} <small> · AI-assisted paraphrase</small></p>`:''}
   <details><summary>${t('Read the passage in context','קריאת הסעיף בהקשרו')}</summary>
    <div class="passage" dir="rtl" lang="he">${sourceText(page,[d.i])}</div>
    <div class="byline">${external(sefaria(p,s,k,'he'),t('Sefaria','ספריא'))} · ${t('Lemberg','למברג')} ${books[p].year}</div>
    ${en?`<p lang="en" dir="ltr">${en.partial?t('Partial translation','תרגום חלקי')+' · ':''}${esc(en.text)}</p>${creditLine(en)}`:
     `<small>${t('A full English translation is unavailable in the selected editions.','במהדורות שנבחרו אין תרגום אנגלי מלא לסעיף זה.')}</small>`}
   </details>
   ${d.links?`<div class="bx-links"><small>${t('Compare passages','השוואה לסעיפים נוספים')}</small>${d.links.map(x=>`<a href="${href(readPath(x.part,x.s,x.k))}">${cite(x,true)}</a>`).join('')}</div>`:''}
   <div class="bx-links">
    ${reviewLinks(p,page)}
    <a href="${href(readPath(p,s,k,d.i))}">${icon('book',17)}${t('Open in Explorer','עיון בסעיף')}</a>
    ${library.meta.rules[p]?.some(([a,b])=>a===s&&b===k)?`<a href="${href('lab/'+p+'/'+s+'/'+k)}">${icon('play',17)}${t('Inspect rules','בדיקת הכללים')}</a>`:''}
   </div></div>`
 }
 function outcome(d,i){
  const n=choices(d)[i]
  if(bxScenes.has(d.id)&&!d.test){
   const prompt=t('Reason to consider','הטעם לבחינה')
   return `<span class="micro">${t('Thought experiment','ניסוי מחשבתי')} · ${i?t('Variation','שינוי'):t('Starting case','מקרה מוצא')}</span>
    <h2>${prompt}</h2><p>${esc(t(d.paraphrase,d.reason))}</p>
    ${lang==='en'?'<small>AI-assisted paraphrase</small>':''}`
  }
  if(!d.test){
   const sum=d.s===399?`50 − ${100-n} + 50 = ${n}`:`${n} + ${3-n} = 3`
   const text=d.s===399?t(`Step back ${100-n} cubits from the first mark. A full rope now reaches the river.`,`חוזרים ${100-n} אמות מהסימון הראשון. כעת חבל שלם מגיע עד הנהר.`):
    t('The total stays fixed. Each pool receives less than three log before they are joined.','הכמות הכוללת קבועה. לפני החיבור הגיעו לכל מקווה פחות משלושה לוגים.')
   return `<span class="micro">${t('Arithmetic only','חישוב בלבד')}</span><h2 dir="ltr">${sum}</h2><p>${text}</p>`
  }
  const matches=d.test.results[i]
  const result=matches.length?t(testedText[d.id]||plates()[d.id][3],matches.join(' · ')):t('No matching example','אין דוגמה מתאימה')
  return `<span class="micro">${t('Lean model','מודל Lean')} · ${i?t('Changed case','המקרה ששינינו'):t('Printed example','דוגמה מהסעיף')}</span>
   <h2>${esc(result)}</h2>
   <p>${matches.length?t('Change the count to see where this rule stops matching.','שנו את המספר ובדקו היכן הכלל מפסיק להתאים.'):
    t('The original condition fails. The model leaves the changed case open.','התנאי המקורי אינו מתקיים. המקרה החדש נשאר פתוח במודל.')}</p>`
 }
 function interactive(d,i){
  const [name,what]=plates()[d.id],values=choices(d)
  const figure=$('.bx-art'),scene=bxScenes.get(d.id)
  const marker=scene?`style="left:${scene.anchor[0]/8}%;top:${scene.anchor[1]/4.2}%"`:''
  const change=j=>{
   closeObjectPreview()
   i=j
   route=path(d,i)
   history.replaceState(null,'',href(route))
   chrome()
   const n=values[i], next=values[(i+1)%values.length]
   button.innerHTML=beyondArt(d,n)+`<i aria-hidden="true" class="brass-mark" ${marker}></i>`
   button.setAttribute('aria-label',name+' · '+what+' · '+stateLabel(d,n)+' → '+stateLabel(d,next))
   for(const b of figure.querySelectorAll('[data-nth]'))b.setAttribute('aria-pressed',+b.dataset.nth===i)
   $('#bx-number').textContent=stateLabel(d,n)
   $('#bx-result').innerHTML=outcome(d,i)
  }
  figure.classList.toggle('bx-pair',!!scene)
  figure.innerHTML=`<button id="bx-artwork" dir="ltr" type="button"></button>
    <figcaption ${scene?'class="sr-only"':''}>${what} <bdi dir="auto" id="bx-number"></bdi></figcaption>
    <div class="bx-choices" role="group" aria-label="${what}">
    ${values.map((n,j)=>[n,j]).sort(([a],[b])=>d.test?0:a-b).map(([n,j])=>`<button data-nth="${j}">
     ${d.test?`<span>${j?t('Change','שינוי'):t('Example','דוגמה')}</span>`:''}<bdi>${esc(stateLabel(d,n))}</bdi></button>`).join('')}</div>
    <small class="bx-mouse">${t('Select the drawing or a value to change the case.','בחרו באיור או בערך כדי לשנות את המקרה.')}</small>
    <small class="bx-touch">${t('Tap the drawing to preview. Tap again to apply.','לחצו על האיור לתצוגה מקדימה ושוב להחלת השינוי.')}</small>`
  for(const b of figure.querySelectorAll('[data-nth]'))b.onclick=()=>change(+b.dataset.nth)
  const button=$('#bx-artwork')
  bindObjectPreview(button,'#bx-artwork',()=>{
   const next=(i+1)%values.length
   return {key:String(next),anchor:button.querySelector('i'),html:transitionText(scene?t('Switch the example','החלפת הדוגמה'):what,stateLabel(d,values[i]),stateLabel(d,values[next]),false),apply:()=>change(next)}
  },item=>button.classList.toggle('lit',!!item))
  change(i)
 }
 function show(d,page,i,data){
  const art=choices(d), name=plates()[d.id]?.[0]||cite(d)
  let list=find(data,filters)
  if(!list.includes(d)){
   filters={...defaults,mode:art?'illustrated':'all'}
   list=find(data,filters)
  }
  const position=list.indexOf(d),next=list[(position+1)%list.length]
  const finding=researchKey(filters.mode)
  filters.page=Math.floor(position/24)
  document.title=name+' · '+title()
  app.innerHTML=`<article class="bx bx-detail">
   <div class="bx-bar"><a id="bx-back" href="${href(galleryPath())}">${icon('gallery',18)}${finding?research.label(finding):title()}</a>
   ${library.meta.traces.includes(d.id)?`<a href="${href('trace/'+d.id)}">${icon('book',17)}${t('Biblical roots & sources','שורשים במקרא ומקורות')}</a>`:''}
   ${next!==d?`<a href="${href(path(next))}">${t('Next','הבא')} · ${cite(next,true)}${icon('arrow',17)}</a>`:''}</div>
   <div class="bx-spread">
    <div class="bx-intro">
     <span class="locus">${art?cite(d)+' · ':''}${kind(d)}</span>
     <h1>${name}</h1><p>${esc(label(d))}</p>
    </div>
    ${art?'<figure class="bx-art"></figure>':evidence(d,page)}
    ${art?'<div class="bx-reason"><div id="bx-result" aria-live="polite" aria-atomic="true"></div><div id="bx-vote"></div></div>':''}
   </div>
   ${art?`<div id="bx-reading" hidden></div><div class="bx-follow bx-original">${evidence(d,page)}
    <div class="bx-next-reading">${next!==d?`<a class="bx-link" href="${href(path(next))}">${t('Next question','השאלה הבאה')} · ${cite(next,true)}${icon('arrow',18)}</a>`:''}
    <a href="${href('beyond/open')}">${t('Help find sources','עזרה בחיפוש מקורות')}</a></div></div>`:''}
   ${d.test?`<details class="bx-method"><summary>${t('What did Lean check?','מה נבדק ב־Lean?')}</summary>
    <p>${t('The two shown inputs were tested at build time. Lean checked that a conditional rule matched the first input and that a condition of each earlier match failed on the second input. No conditional outcome matched the second input after classifications were excluded. Other facts may be unknown.','שני המצבים נבדקו בעת בניית האתר. במצב הראשון נמצא כלל מותנה מתאים. במצב השני נכשל תנאי בכל כלל שהתאים קודם ולא נמצאה תוצאה מותנית מתאימה לאחר שהוצאו כללי הסיווג. ייתכן שחסרות עובדות אחרות.')}</p>
    ${d.s===372?`<p>${t('Only the wall height is tested. Ledge placement is illustrative.','רק גובה הכותל נבדק. מיקום הזיזים נועד להמחשה.')}</p>`:''}
    <pre dir="ltr">${esc(d.test.values.map((n,j)=>stateLabel(d,n)+' → '+JSON.stringify(d.test.results[j])).join('\n'))}</pre>
    ${d.id==='eh-12-2'?`<p>${t('Two experts no longer meet the lone-expert condition. Membership in a court is left unknown.','שני מומחים אינם יחיד מומחה. השאלה אם היו חברי בית דין נשארת פתוחה.')}</p>`:''}
    ${d.id==='cm-143-1'?`<p>${t('This test isolates the opinion about time at the fair. The state of the roads is unspecified.','בדיקה זו מבודדת את הדעה העוסקת בשהות בשוק. מצב הדרכים אינו נקבע.')}</p>`:''}
    <div class="micro">${t('Test inputs','קלט לבדיקה')} · site/beyond.lean</div>
    <pre dir="ltr">${esc(d.test.source)}</pre>
    <div class="micro">${t('Reason clause','שורת הטעם')}</div>
    ${definition(page,d.i)}</details>`:''}
  </article>`
  if(art){
   interactive(d,i)
   beyondReview.mount(d)
   updateCommunity=()=>beyondReview.updateDiscussion(d)
  }
 }
 async function open(parts,turn){
  updateCommunity=null
  const fromHome=!!$('.home')
  route='beyond'
  chrome()
  app.innerHTML=`<p class="bx-status">${t('Opening the review…','הסקירה נטענת…')}</p>`
  const data=await loadBook('beyond')
  if(turn!==token)return
  const d=data.find(x=>x.id===parts[1])
  if(!d){
   const mode=Object.hasOwn(categories(),parts[1])||communityKey(parts[1])||researchKey(parts[1])?parts[1]:'illustrated'
   const volume=Object.hasOwn(books,parts[2])?parts[2]:''
   if(fromHome||filters.mode!==mode||filters.volume!==volume)filters={...defaults,mode,volume}
   route=galleryPath()
   chrome()
   gallery(data)
   return
  }
  const i=/^\d+$/.test(parts[2])&&+parts[2]<(choices(d)?.length||0)?+parts[2]:0
  route=path(d,i)
  lastRead=readPath(d.part,d.s,d.k,d.i)
  chrome()
  const bookData=await loadBook(d.part)
  if(turn===token)show(d,bookData[d.s-1][d.k-1],i,data)
 }
 return {open,plates,choices,find,outcome,updateCommunity:()=>updateCommunity?.()}
})()
