// Run from the repository root with Playwright available locally.
import { chromium } from 'playwright'
import { strict as assert } from 'node:assert'

const browser = await chromium.launch()
try {
  const page = await browser.newPage()
  for (const width of [320, 390, 1080]) {
    await page.setViewportSize({ width, height: width === 1080 ? 680 : 844 })
    for (const variant of ['before', 'after']) {
      await page.goto(new URL('poster.html#' + variant, import.meta.url).href)
      await page.reload()
      const heading = variant === 'before' ? 'Discover a world of creativity' : 'Small Press Fair'
      const main = page.getByRole('main')
      assert.equal(await main.count(), 1, 'Expected one main landmark')
      const title = main.getByRole('heading', { level: 1, name: heading, exact: true })
      assert.ok(await title.isVisible(), 'Unexpected preview heading')
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false)
      await page.keyboard.press('Tab')
      await page.keyboard.press('Enter')
      assert.equal(await page.locator('#programme:focus').count(), 1)
      console.log(width, variant, 'pass')
    }
  }
} finally {
  await browser.close()
}
