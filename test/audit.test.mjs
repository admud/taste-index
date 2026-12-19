import test from 'node:test'
import assert from 'node:assert/strict'
import {createServer} from 'node:http'
import {mkdtemp,readFile,rm} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
import {execFile} from 'node:child_process'
import {promisify} from 'node:util'
import {chromium} from 'playwright'

const run = (...args)=>promisify(execFile)(process.execPath,['cli/audit.mjs','audit',...args])

test('refuses non-web targets', async()=>{
  await assert.rejects(run('file:///tmp/example'),/HTTP/)
})

test('compare captures, score visible dimensions and reject failed pages', async t=>{
  const dir = await mkdtemp(join(tmpdir(),'taste-'))
  t.after(()=>rm(dir,{recursive:true,force:true}))
  const server=createServer((req,res)=>{
    res.setHeader('Content-Type','text/html')
    if(req.url==='/missing') res.statusCode=404
    res.end(req.url==='/good'?'<main><h1>Print fair</h1><button>Book</button></main>':'<div style="width:800px">Example</div>')
  })
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
  t.after(()=>server.close())
  const base='http://127.0.0.1:'+server.address().port
  const out=join(dir,'audit')
  await run(base,'--compare',base+'/good','--out',out)
  const data=JSON.parse(await readFile(join(out,'checks.json')))
  assert.deepEqual(data.map(d=>Object.values(d.checks).filter(Boolean).length),[0,1,4,4])
  const browser=await chromium.launch()
  try{
    const page=await browser.newPage({viewport:{width:390,height:844}})
    await page.goto(pathToFileURL(join(out,'index.html')).href)
    const card=page.locator('article:visible').first()
    assert.equal(await page.locator('article:visible').count(),2)
    await card.locator('select').first().selectOption('0')
    await card.locator('select').nth(1).selectOption('2')
    assert.equal(await card.locator('output').textContent(),'2 / 4')
    await page.getByText('Mobile',{exact:true}).click()
    assert.equal(await card.locator('output').textContent(),'Unrated')
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false)
    assert.ok(await page.evaluate(()=>[...document.images].every(i=>i.naturalWidth>0)))
  }finally{await browser.close()}
  await assert.rejects(run(base+'/missing','--out',join(dir,'bad')),/404/)
  await assert.rejects(run(base,'--out',out),/new directory/)
})
