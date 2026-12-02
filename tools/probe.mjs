import { chromium } from 'playwright-core'
const b = await chromium.launch({ channel: 'chrome', headless: true })
const p = await b.newPage({ viewport: { width: 375, height: 812 } })
await p.goto('http://localhost:5299/', { waitUntil: 'networkidle' })
const r = await p.evaluate(() => {
  const out = []
  document.querySelectorAll('a, button').forEach(el => {
    const rect = el.getBoundingClientRect()
    if (rect.height > 0 && rect.height < 24) {
      out.push({ tag: el.tagName, cls: el.className.toString().slice(0,120), h: Math.round(rect.height), w: Math.round(rect.width), aria: el.getAttribute('aria-label') })
    }
  })
  return out
})
console.log(JSON.stringify(r, null, 2))
await b.close()
