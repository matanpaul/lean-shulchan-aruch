// Optional browser checks. Run with Playwright and its Chromium browser installed.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const path=require('node:path')
const base=require('node:url').pathToFileURL(path.join(__dirname,'dist/index.html')).href+'#'
;(async()=>{
 const browser=await chromium.launch({headless:true})
 try {
  const errors=[]
  for(const [width,language] of [[1220,'en'],[390,'he'],[360,'en'],[1024,'he']]){
   const page=await browser.newPage({viewport:{width,height:920}})
   page.on('pageerror',e=>errors.push(e.message))
   page.on('console',msg=>{if(msg.type()==='error'&&!msg.text().includes('ERR_FAILED'))console.log(msg.text())})
   await page.route('https://api.github.com/**',r=>r.abort())
   page.setDefaultTimeout(10000)
   const go=async(hash,selector)=>{
    await page.goto(base+language+'/'+hash)
    await page.waitForSelector(selector,{state:"attached"})
    await page.evaluate(()=>document.fonts.ready)
   }
   async function wide(){
     assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),page.url()+' '+width)
   }
   await page.goto(new URL('discoveries-'+language+'.html',base).href)
   await page.waitForSelector('html[lang="'+language+'"] #tr-six')
   await go('home','.trace-invite')
   await page.click('.trace-invite')
   await page.waitForSelector('#tr-six')
   await wide()
   assert.equal(await page.locator('.tr-index .plate').count(),10)
   assert.equal(await page.locator('.tr-index .plate-art svg').count(),10)
   if(process.env.TRACE_SCREENSHOTS)await page.screenshot({path:process.env.TRACE_SCREENSHOTS+'/trace'+width+'.png'})
   await page.check('#tr-six')
   assert.equal(await page.locator('.tr-counts bdi').first().textContent(),'6')
   assert.equal(await page.locator('.tr-counts bdi').last().textContent(),'7')
   await page.click('.lang')
   await page.waitForSelector('#tr-six:checked')
   await page.click('.lang')
   await page.waitForSelector('html[lang="'+language+'"] #tr-six:checked')
   const data=await page.evaluate(()=>library.traces)
   for(const [n,d] of data.studies.entries()){
    await go('trace/'+d.id,'.tr-proof a[download="'+d.id+'.lean"]')
    assert.equal(await page.locator('h1').textContent(),d.title[language==='he'?1:0])
    assert.equal(await page.locator('.tr-source').count(),d.sources.length)
    await wide()
    for(const [i,pair] of d.results.entries()){
     await page.locator('#tr-choice input').nth(i).check()
     const result=await page.locator('.tr-outcomes strong').allTextContents()
     assert.deepEqual(result,pair.map(x=>(language==='he'?(x?'כן':'לא'):(x?'Yes':'No'))))
    }
    await page.click('.tr-jump')
    await page.click('.tr-change')
    if(n===6 && process.env.TRACE_SCREENSHOTS)await page.screenshot({path:process.env.TRACE_SCREENSHOTS+'/market'+width+'.png'})
    await page.click('.tr-proof summary')
    const downloaded=await page.locator('.tr-proof a[download]').getAttribute('href')
    assert.equal(decodeURIComponent(downloaded.split(',')[1]),d.lean)
    await wide()
    if(n===0){
     await page.locator('#tr-choice input').nth(3).check()
     await page.evaluate(()=>window.scrollTo(0,0))
     if(process.env.TRACE_SCREENSHOTS)await page.screenshot({path:process.env.TRACE_SCREENSHOTS+'/study'+width+'.png'})
     await page.click('.lang')
     await page.waitForSelector('html[lang="'+(language==='en'?'he':'en')+'"] #tr-choice')
     assert.equal(await page.inputValue('#tr-choice input:checked'),'3')
     await page.click('figcaption .tr-original')
     await page.waitForSelector('.bx-bar a[href*="/trace/"]')
     await page.click('.bx-bar a[href*="/trace/"]')
     await page.click('.tr-heading a.micro')
     await page.waitForSelector('.reader-labs a[href*="/trace/"]')
    }
   }
   await page.close()
   console.log('OK',language,width)
  }
  assert.deepEqual(errors,[])
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
