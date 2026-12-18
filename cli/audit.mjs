#!/usr/bin/env node
import { chromium } from 'playwright'
import { mkdir, writeFile, copyFile } from 'node:fs/promises'
import { resolve, join } from 'node:path'
import { parseArgs } from 'node:util'

const help = 'taste-index audit URL [--compare URL] [--out NEW_DIRECTORY]'
function address(value) {
  const url = new URL(value)
  if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password)
    throw Error('Use an HTTP(S) page without embedded credentials.')
  return url.href
}

async function audit() {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: { compare: {type:'string'}, out: {type:'string'}, help: {type:'boolean'} }
  })
  if (values.help || !positionals.length) return console.log(help)
  if (positionals.length !== 2 || positionals[0] !== 'audit') throw Error(help)
  const urls = [address(positionals[1])]
  if (values.compare !== undefined) urls.push(address(values.compare))
  const out = resolve(values.out || 'taste-report')
  const browser = await chromium.launch()
  try {
    const results = []
    const images = []
    for (const [index, url] of urls.entries()) {
      for (const [width, height] of [[390,844], [1440,900]]) {
        const page = await browser.newPage({viewport:{width,height}, reducedMotion:'reduce', acceptDownloads:false})
        try {
          const response = await page.goto(url, {waitUntil:'load', timeout:30000})
          if (!response?.ok() || !response.headers()['content-type']?.includes('text/html'))
            throw Error('Expected HTML, received HTTP ' + response?.status())
          await page.evaluate(() => Promise.race([document.fonts.ready, new Promise(r => setTimeout(r,3000))]))
          const checks = await page.evaluate(() => {
            const visible = e => {
              const r = e.getBoundingClientRect()
              return r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < innerHeight &&
                r.left < innerWidth && r.right > 0 && e.checkVisibility({opacityProperty:true,visibilityProperty:true})
            }
            const action = [...document.querySelectorAll('a[href],button:enabled')].some(e =>
              visible(e) && (e.innerText.trim() || e.getAttribute('aria-label')?.trim()))
            return {
              'No horizontal overflow': document.documentElement.scrollWidth <= innerWidth,
              'One main landmark': document.querySelectorAll('main,[role="main"]').length === 1,
              'H1 text in view': [...document.querySelectorAll('h1')].some(e=>visible(e) && e.innerText.trim()),
              'Labelled link or button in view': action
            }
          })
          const file = (index ? 'after' : 'before') + '-' + width + '.png'
          images.push([file, await page.screenshot({animations:'disabled',timeout:10000})])
          results.push({variant:index, width, height, file, checks})
        } finally { await page.close() }
      }
    }
    await mkdir(out)
    for (const [file, data] of images) await writeFile(join(out,file),data)
    const data = JSON.stringify(results,null,2)
    await writeFile(join(out,'checks.json'),data)
    await writeFile(join(out,'checks.js'),'const results = '+data)
    await copyFile(new URL('report.html',import.meta.url), join(out,'index.html'))
    console.log('Open',join(out,'index.html'))
    for (const item of results) {
      console.log(item.file, Object.values(item.checks).filter(Boolean).length + '/4 layout checks passed')
      for (const [label,ok] of Object.entries(item.checks)) if (!ok) console.log('  Review:',label)
    }
  } finally { await browser.close() }
}
audit().catch(error=>{console.error(error.code==='EEXIST'?'Choose a new directory with --out.':error.message);process.exitCode=1})
