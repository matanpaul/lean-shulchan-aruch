// Run after site/build.py. Check all reviewed addresses against the browser snapshot.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const root=__dirname+'/dist/'
const library={}
const ctx=vm.createContext({assert,window:{library},library,console,document:{querySelector(){}},addEventListener(){}})
const read=file=>fs.readFileSync(root+file,'utf8')
for(const file of ['data/oc.js','data/yd.js','data/eh.js','data/cm.js','data/get.js','data/halitzah.js','data/beyond.js',...Array.from(read('index.html').matchAll(/<script defer src="([^"?]+)/g),m=>m[1])]){
 const code=read(file)
 vm.runInContext(file==='app.js'?code.replace(/\nrender\(\)\s*$/,''):code,ctx,{filename:file})
}
vm.runInContext(`
const all=library.beyond
assert.equal(all.length,2212)
assert.equal(new Set(all.map(d=>d.id)).size,2212)
assert.equal(all.filter(d=>d.stage===2).length,1227)
assert.equal(all.filter(d=>d.stage===3).length,871)
assert.equal(all.filter(d=>d.test).length,16)
assert.equal(all.filter(d=>!!d.links).length,277)
for(const d of all){
 const page=library[d.part][d.s-1][d.k-1],row=page.rows[d.i]
 assert.equal(row.role,'reason')
 assert.equal(page.text.split(' ').slice(row.first-1,row.last).join(' '),d.reason)
 assert.ok(d.en&&d.he)
 assert.equal(!!d.paraphrase,library.meta.beyond.includes(d.id))
 for(const x of d.links||[])assert.ok(library[x.part][x.s-1][x.k-1].text)
}
for(lang of ['en','he']){
 const find=(mode,q='',volume='',stage='')=>beyond.find(all,{mode,q,volume,stage})
 for(const [cat,total] of Object.entries({N:80,A:133,P:277,R:1457,E:265,illustrated:213,questions:213,new:70,followup:92,prints:74,ahs:213,focus:5,all:2212})){
  assert.equal(find(cat).length,total)
 }
 assert.equal(find('questions','','oc',2).length,39)
 assert.equal(find('questions','','yd',2).length,36)
 assert.equal(find('questions','YD 87:3')[0].id,'yd-87-3')
 assert.equal(find('questions','OC 399:2')[0].id,'oc-399-2')
 assert.ok(find('questions','חצר').some(d=>d.id==='oc-55-16'))
 const questions=find('questions')
 assert.equal(all.filter(d=>d.review).length,213)
 assert.equal(questions.filter(d=>d.review.views.length).length,90)
 assert.equal(questions.flatMap(d=>d.review.views).length,190)
 const citations=questions.flatMap(d=>d.review.sources)
 assert.equal(citations.length,640)
 assert.equal(new Set(citations.map(s=>s.url)).size,636)
 for(const [cat,n] of Object.entries({D:42,G:166,R:5}))
  assert.equal(questions.filter(d=>d.review.beforeAhs===cat).length,n)
 for(const [cat,n] of Object.entries({D:17,G:184,R:12}))
  assert.equal(questions.filter(d=>d.review.ahs.cat===cat).length,n)
 assert.deepEqual(find('focus').map(d=>d.id).sort(),Object.keys(beyondRequests).sort())
 assert.equal(find('ahs','ערוך השולחן').length,213)
 assert.equal(find('ahs').flatMap(d=>d.review.ahs.sources).length,220)
 assert.equal(find('ahs').filter(d=>d.review.ahs.parallel).length,21)
 for(const [cat,n] of Object.entries({D:46,G:167,R:0}))
  assert.equal(questions.filter(d=>d.review.cat===cat).length,n)
 assert.deepEqual(Object.keys(beyondRequests).sort(),find('open').map(d=>d.id).sort())
 assert.equal(find('open').length,5)
 assert.deepEqual(find('focus','38169').map(d=>d.id),['yd-331-89'])
 assert.equal(find('questions').filter(d=>d.review.focus).length,5)
 for(const d of find('focus')){
  const r=d.review, f=r.focus, added=r.sources.slice(f.start)
  assert.deepEqual(f.request,beyondRequests[d.id])
  assert.ok(added.some(s=>s.category==='Responsa'))
  assert.ok(added.some(s=>['Talmud','Commentary'].includes(s.category)))
  const html=beyondReview.reading(d,2),prompt=beyondReview.prompt(d)
  assert.ok(html.includes(esc(t(f.en,f.he)))&&!prompt.includes(esc(t(f.en,f.he))))
  assert.ok(html.includes('bx-focus-sources'))
  for(const s of added){
   assert.ok(find('focus',s.ref).includes(d))
   assert.ok(!prompt.includes(s.url))
   if(s.printUrl)assert.ok(html.includes(esc(s.printUrl)))
  }
  if(r.ladder){
   assert.ok(!prompt.includes('heatid-zeraim-iii.pdf'))
   for(const s of r.ladder.heatid.leaves){
    assert.ok(html.includes('heatid-zeraim-iii.pdf#page='+s.page))
    assert.ok(html.includes(esc(s.quote))&&html.includes(esc(t(s.en,s.he))))
   }
  }
 }
 assert.equal(find('followup','','eh').length,3)
 assert.equal(find('followup','','cm').length,17)
 assert.equal(find('open','','cm').length,0)
 assert.deepEqual(find('prints','','cm').map(d=>d.id).sort(),['cm-321-1','cm-97-2'])
 assert.deepEqual(find('open').map(d=>d.id).sort(),['oc-339-2','yd-190-28','yd-201-71','yd-286-6','yd-331-89'])
 for(const [volume,total,first] of [['oc',33,16],['yd',39,16]]){
  const readings=find('prints','',volume)
  assert.equal(readings.length,total)
  assert.equal(find('prints','',volume,1).length,first)
  assert.equal(find('prints','',volume,2).length,total-first)
  // Compare each short printed excerpt to its own se'if, expanding the
  // three abbreviations documented in the Amsterdam print notes.
  const letters=text=>text.replace(/[^א-ת]/g,'')
  for(const d of readings){
   assert.equal(d.review.scans.length,1)
   const printed=d.review.scans[0].quote.replace('י״ב חדש','שנים עשר חודש')
     .replace('דא״כ','דאם כן').replace('שא״א','שאי אפשר')
   const passage=library[d.part][d.s-1][d.k-1].text
   assert.ok(letters(passage).includes(letters(printed)),d.id)
  }
 }
 assert.deepEqual(Object.keys(printQuestions).sort(),find('prints').filter(d=>d.review.beforeAhs==='G').map(d=>d.id).sort())
 assert.equal(find('prints').flatMap(d=>d.review.scans).length,81)
 for(const d of find('prints')){
  const r=d.review,html=beyondReview.reading(d,2),earliest=r.previous.previous
  if(d.part==='cm'){
   assert.equal(r.cat,'G')
   assert.equal(earliest.cat,'R')
   assert.ok(earliest.sourceCount<r.previous.sourceCount)
   assert.ok(html.includes(esc(t(earliest.en,earliest.he))))
  }
  assert.equal(r.previous.cat,'R')
  assert.ok(html.includes(esc(t(r.printNote.en,r.printNote.he))))
  assert.ok(html.includes(esc(t(...(printQuestions[d.id]||beyondRequests[d.id])))))
  for(const s of r.scans){
   assert.ok(html.includes(esc(s.url))&&html.includes(esc(s.quote)))
   assert.ok(!beyondReview.prompt(d).includes(s.url))
   assert.ok(find('prints',t(s.en,s.he)).includes(d))
  }
 }
 assert.equal(find('open','','eh').length,0)
 for(const d of find('followup')){
  const r=d.review, prior=r.previous
  assert.equal(d.stage===3,d.part==='eh'||d.part==='cm')
  const extra=r.sources.slice(prior.sourceCount)
  assert.ok(prior.sourceCount>=(d.stage===3?2:1)&&extra.some(s=>s.category==='Responsa'))
  assert.ok(extra.some(s=>s.category.endsWith('Commentary')))
  assert.ok(find('followup',extra[0].ref).includes(d))
  const html=beyondReview.reading(d,2)
  assert.ok(html.includes('bx-prior')&&html.includes(esc(t(prior.en,prior.he))))
  assert.ok(html.indexOf(esc(extra[0].url))<html.indexOf('bx-prior'))
  assert.ok(html.lastIndexOf(esc(r.sources[0].url))>html.indexOf('bx-prior'))
  assert.ok(!beyondReview.reading(d,undefined).includes('bx-prior'))
 }
 for(const [part,count] of [['eh',18],['cm',52]]){
  const fresh=find('questions','',part,3)
  assert.equal(fresh.length,count)
  for(const d of fresh){
   const refs=d.review.sources
   assert.ok(refs.some(r=>r.category==='Responsa'),d.id)
   assert.ok(refs.some(r=>r.category.endsWith('Commentary')),d.id)
   assert.ok(refs.every(r=>r.edition&&r.license))
   assert.ok(find('questions',refs[0].ref,part).includes(d))
   assert.ok(bxScenes.has(d.id))
   if(d.test)assert.deepEqual(beyond.choices(d),d.test.values)
  }
 }
 assert.ok(find('new','אה״ע י״ב ב׳').some(d=>d.id==='eh-12-2'))
 assert.ok(find('new','CM 308:4').some(d=>d.id==='cm-308-4'))
 const findings=homeResearch(),activity=homeCommunity()
 assert.ok(!/undefined|NaN/.test(findings+activity))
 assert.deepEqual(research.keys,['explicit','inferred','related','disagreements'])
 const categories={explicit:'D',inferred:'G',related:'R'}
 const overlap={explicit:20,inferred:70,related:0}
 const idsOf=rows=>rows.map(d=>d.id).sort()
 for(const key of research.keys){
  const mode='research-'+key
  const expected=questions.filter(d=>key==='disagreements'?d.review.views.length>0:d.review.cat===categories[key])
  const words=lang==='he'?/[א-ת]/:/[A-Za-z]/
  assert.match(research.label(key),words)
  assert.match(research.description(key),words)
  const card=findings.split('href="'+href('beyond/'+mode)+'"')[1]?.split('</a>')[0]
  if(!expected.length){
   assert.equal(research.counts[key],0)
   assert.equal(research.overlap[key],0)
   assert.ok(!card&&findings.includes(href('beyond/focus')))
   assert.equal(find(mode).length,0)
   continue
  }
  assert.ok(card,mode)
  assert.ok(card.includes(esc(research.label(key)))&&card.includes(esc(research.description(key))),mode)
  assert.ok(card.includes('<bdi>'+expected.length+'</bdi>'),mode)
  assert.equal(research.counts[key],expected.length,mode)
  assert.deepEqual(idsOf(find(mode)),idsOf(expected),mode)
  assert.deepEqual(idsOf(questions.filter(d=>research.matches(d,key))),idsOf(expected),mode)
  for(const part of ['oc','yd','eh','cm','get','halitzah']){
   assert.deepEqual(idsOf(find(mode,'',part)),idsOf(expected.filter(d=>d.part===part)))
  }
  if(key!=='disagreements'){
   assert.equal(research.overlap[key],overlap[key])
   assert.equal(expected.filter(d=>d.review.views.length).length,overlap[key])
   const marks=card.split('class="home-marks"')[1].split('</span>')[0]
   assert.equal(marks.split('</i>').length-1,expected.length)
   assert.equal(marks.split('home-diamond').length-1,overlap[key])
  }
 }
 assert.equal(Object.keys(categories).reduce((n,key)=>n+research.counts[key],0),questions.length)
 assert.equal(Object.keys(categories).reduce((n,key)=>n+research.overlap[key],0),research.counts.disagreements)
 const state=community.snapshot()
 assert.deepEqual(community.keys,['open','proposed','disputed','reviewed'])
 const grouped=community.keys.flatMap(key=>{
  assert.ok(activity.includes('href="'+href('beyond/community-'+key)+'"'))
  assert.ok(!findings.includes('href="'+href('beyond/community-'+key)+'"'))
  const matches=find('community-'+key)
  assert.equal(matches.length,state.counts[key])
  assert.ok(matches.every(d=>community.status(d.id)===key))
  for(const part of ['oc','yd','eh','cm','get','halitzah']){
   assert.deepEqual(find('community-'+key,'',part),matches.filter(d=>d.part===part))
  }
  return matches
 })
 assert.deepEqual(idsOf(grouped),[...new Set(state.items.map(item=>item.id))].sort())
 for(const d of questions){
  const prompt=beyondReview.prompt(d), review=d.review
  assert.equal(prompt.split('data-opinion').length-1,3)
  assert.equal(beyondReview.reading(d,undefined),'')
  const html=beyondReview.reading(d,0)
  assert.ok(html.includes(esc(t(review.en,review.he))))
  assert.ok(!prompt.includes(esc(t(review.en,review.he))))
  const status=community.status(d.id)
  if(community.issue(d.id)){
   assert.ok(html.includes(community.badge(status))&&html.includes(community.description(status)))
  }else{
   assert.equal(status,null)
   assert.ok(!html.includes('community-badge'))
  }
  assert.ok(!prompt.includes('community-badge')&&!prompt.includes('/issues/'))
  for(const s of review.sources){
   assert.ok(html.includes(esc(s.url))&&html.includes(esc(s.quote)))
   assert.ok(!prompt.includes(s.url))
  }
  for(const v of review.views){
   assert.ok(html.includes(esc(t(v.en,v.he)))&&html.includes(esc(v.quote)))
   assert.ok(html.includes(v.kind==='direct'?t('Author’s view','דעת המחבר'):t('View cited by the author','דעה המובאת בשם אחרים')))
  }
  assert.ok(html.includes(esc(beyondReview.thread(d))))
  assert.ok(html.includes('bx-guidelines'))
  assert.ok(!/undefined|NaN/.test(html))
  if(d.id==='oc-55-16')assert.ok(html.includes('/issues/1'))
  const issue=community.issue(d.id)
  if(issue){
   assert.ok(html.includes(esc(issue.url))&&!html.includes('/issues/new'))
  }else{
   const draft=beyondReview.draft(d), text=decodeURIComponent(draft)
   assert.ok(html.includes(esc(draft))&&text.includes('BTE-'+d.id.toUpperCase()))
   assert.ok(text.includes('#'+lang+'/beyond/'+d.id+'/1')&&text.includes(t(d.en,d.he)))
   assert.ok(text.includes(beyondReview.request(d)))
  }
  const a=review.ahs
  assert.ok(html.includes(esc(t(a.en,a.he)))&&!prompt.includes(esc(t(a.en,a.he))))
  for(const s of a.sources){
   assert.ok(s.scan.endsWith('#page='+s.page))
   assert.ok(html.includes(esc(s.scan))&&html.includes(esc(s.url)))
   assert.ok(html.includes(esc(s.excerpt||s.quote))&&html.includes(s.bookId))
   assert.ok(!prompt.includes(s.scan)&&!prompt.includes(s.url))
  }
  if(d.id==='yd-331-89'){
   assert.equal(a.cat,'R')
   assert.equal(review.cat,'D')
   for(const s of review.ladder.sources)
    assert.ok(html.includes(esc(s.url))&&html.includes(esc(s.quote)))
   assert.ok(html.includes(esc(review.ladder.secondary.url)))
  }else assert.ok(!review.ladder)
  if(a.focus){
   const q=beyondReview.request(d)
   assert.match(q,lang==='he'?/[א-ת]/:/[A-Za-z]/)
   assert.ok(find('open',q).includes(d))
  }
 }
 assert.equal(bxScenes.size,201)
 assert.deepEqual(find('illustrated').map(d=>d.id).sort(),find('questions').map(d=>d.id).sort())
 assert.equal(find('illustrated','','oc').length,77)
 assert.equal(find('illustrated','','yd').length,66)
 const ids=new Set(),artworks=new Set()
 let stateCount=0
 for(const [id,entry] of bxScenes){
  for(const pair of [entry.title,...entry.labels]){
   assert.match(pair[0],/[a-zA-Z0-9]/,id)
   assert.match(pair[1],/[א-ת0-9]/,id)
  }
  assert.notEqual(t(...entry.labels[0]),t(...entry.labels[1]),id)
  const [x,y]=entry.anchor
  assert.ok(x>0&&x<800&&y>0&&y<420,id)
 }
 for(const d of find('illustrated')){
  const values=beyond.choices(d)
  const drawings=values.map((n,i)=>{
   const svg=beyondArt(d,n)
   stateCount++
   const drawing=svg.replaceAll('beyond-'+d.id+'-','')
   assert.ok(!artworks.has(drawing),d.id+' repeated drawing')
   artworks.add(drawing)
   assert.ok(svg.includes('<svg')&&!/undefined|NaN/.test(svg))
   const local=new Set(Array.from(svg.matchAll(/ id="([^"]+)"/g),m=>m[1]))
   if(!i)for(const id of local){assert.ok(!ids.has(id));ids.add(id)}
   for(const match of svg.matchAll(/url\\(#([^)]+)\\)/g))assert.ok(local.has(match[1]))
   const html=beyond.outcome(d,i)
   assert.ok(!/undefined|NaN/.test(html))
   if(d.test){
    assert.equal(!!d.test.results[i].length,i===0)
    assert.equal(html.includes(t('No matching example','אין דוגמה מתאימה')),i===1)
   }else if(bxScenes.has(d.id)){
    assert.ok(html.includes(t('Thought experiment','ניסוי מחשבתי')))
    assert.ok(!html.includes('Lean'))
   }else assert.ok(html.includes(t('Arithmetic only','חישוב בלבד')))
   return svg
  })
  assert.equal(new Set(drawings).size,values.length)
 }
 assert.equal(stateCount,436)
 console.log(lang, 'verified 2,212 reviews, 213 illustrated questions and all',stateCount,'states')
}
`,ctx)
