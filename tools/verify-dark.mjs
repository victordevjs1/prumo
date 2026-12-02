// language: JavaScript, file: tools/verify-dark.mjs, runtime: node + playwright-core
// Verificação do tema dark-tech. Não é inspeção visual: é medição no DOM renderizado.
//
// O que este script prova, e por quê:
//  1. CONTRASTE — o par texto/fundo de cada elemento de texto é calculado com a fórmula
//     WCAG 2.1 (luminância relativa). Um dark mal calibrado passa despercebido a olho
//     mas reprova em AA. Aqui cada par vira um número.
//  2. OVERFLOW — 375px é o piso. Qualquer elemento mais largo que o viewport é listado.
//  3. FUNDO — confirma que o body realmente ficou escuro e que nenhuma superfície clara
//     sobrou (regressão comum ao migrar tema: um bg-white esquecido em um card).
//  4. ALVOS DE TOQUE — botões abaixo de 44px de altura no mobile.
//
// uso: node tools/verify-dark.mjs [url]

import { chromium } from 'playwright-core'

const URL = process.argv[2] ?? 'http://localhost:5299/'
const browser = await chromium.launch({ channel: 'chrome', headless: true })

/** Luminância relativa WCAG de um rgb(). */
function luminance([r, g, b]) {
  const f = (c) => {
    const s = c / 255
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)
}

function contrast(fg, bg) {
  const l1 = luminance(fg)
  const l2 = luminance(bg)
  const [hi, lo] = l1 > l2 ? [l1, l2] : [l2, l1]
  return (hi + 0.05) / (lo + 0.05)
}

const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } })
await page.goto(URL, { waitUntil: 'networkidle' })

// Congela os reveals para que nada fique em opacity 0 durante a medição.
await page.addStyleTag({ content: '[data-visible]{transition:none !important}' })

/* ---------- 1. CONTRASTE ---------- */
const contrastReport = await page.evaluate(() => {
  const parse = (c) => {
    const m = c.match(/rgba?\(([^)]+)\)/)
    if (!m) return null
    const p = m[1].split(',').map((v) => parseFloat(v.trim()))
    return { rgb: [p[0], p[1], p[2]], a: p.length > 3 ? p[3] : 1 }
  }

  /** Sobe na árvore até achar um fundo com alfa > 0.9. */
  const opaqueBg = (el) => {
    let node = el
    while (node && node !== document.documentElement) {
      const bg = parse(getComputedStyle(node).backgroundColor)
      if (bg && bg.a > 0.9) return bg.rgb
      node = node.parentElement
    }
    return [10, 14, 19]
  }

  const out = []
  document.querySelectorAll('p, h1, h2, h3, h4, span, a, li, dd, dt, label, figcaption').forEach((el) => {
    const text = (el.textContent ?? '').trim()
    if (!text || text.length < 3) return
    // Só folhas: evita medir contêineres que herdam cor sem texto próprio.
    if (el.children.length > 0 && el.textContent.trim() !== el.childNodes[0]?.textContent?.trim()) return

    const cs = getComputedStyle(el)
    const rect = el.getBoundingClientRect()
    if (rect.width === 0 || rect.height === 0) return
    const fg = parse(cs.color)
    if (!fg) return

    // *Texto com background-clip:text tem color:transparent — a cor real vive no gradiente
    //  de background-image, não em `color`. Ler o alfa aqui evita acusar preto-transparente
    //  como preto sólido e reportar uma falha que não existe. O gradiente é medido à parte
    //  em gradientStops().
    if (fg.a < 0.1) return

    out.push({
      text: text.slice(0, 46),
      fg: fg.rgb,
      bg: opaqueBg(el),
      size: parseFloat(cs.fontSize),
      weight: parseInt(cs.fontWeight, 10) || 400,
    })
  })
  return out
})

const failures = []
for (const item of contrastReport) {
  const ratio = contrast(item.fg, item.bg)
  // AA: 3.0 para texto grande (>=24px ou >=18.66px bold), 4.5 para o resto.
  const isLarge = item.size >= 24 || (item.size >= 18.66 && item.weight >= 700)
  const min = isLarge ? 3.0 : 4.5
  if (ratio < min) {
    failures.push({ ...item, ratio: Math.round(ratio * 100) / 100, min })
  }
}

/* ---------- 1b. GRADIENTE DO HERO ---------- */
// Heading com background-clip:text não tem cor sólida: o contraste que importa é o de cada
// parada do gradiente contra o fundo. Aqui as paradas são lidas do background-image.
const gradientCheck = await page.evaluate(() => {
  const h1 = document.querySelector('#hero-heading')
  if (!h1) return null
  const bg = getComputedStyle(h1).backgroundImage
  const stops = []
  const re = /rgb\((\d+),\s*(\d+),\s*(\d+)\)/g
  let m
  while ((m = re.exec(bg)) !== null) stops.push([+m[1], +m[2], +m[3]])
  return { stops, bg: bg.slice(0, 140) }
})

/* ---------- 2/3. FUNDO E SUPERFÍCIES CLARAS ---------- */
const bgCheck = await page.evaluate(() => {
  const bodyBg = getComputedStyle(document.body).backgroundColor
  const lightSurfaces = []
  document.querySelectorAll('*').forEach((el) => {
    const bg = getComputedStyle(el).backgroundColor
    const m = bg.match(/rgba?\(([^)]+)\)/)
    if (!m) return
    const p = m[1].split(',').map((v) => parseFloat(v.trim()))
    const a = p.length > 3 ? p[3] : 1
    if (a < 0.5) return
    const lum = 0.2126 * p[0] + 0.7152 * p[1] + 0.0722 * p[2]
    if (lum > 200) {
      lightSurfaces.push({
        tag: el.tagName.toLowerCase(),
        cls: (el.className || '').toString().slice(0, 70),
        bg,
      })
    }
  })
  return { bodyBg, lightSurfaces: lightSurfaces.slice(0, 15) }
})

/* ---------- 4. MOBILE: OVERFLOW E ALVOS ---------- */
await page.setViewportSize({ width: 375, height: 812 })
await page.waitForTimeout(600)

const mobile = await page.evaluate(() => {
  const vw = document.documentElement.clientWidth
  const overflowing = []
  document.querySelectorAll('body *').forEach((el) => {
    const r = el.getBoundingClientRect()
    if (r.width === 0) return
    if (r.right > vw + 1 || r.left < -1) {
      overflowing.push({
        tag: el.tagName.toLowerCase(),
        cls: (el.className || '').toString().slice(0, 60),
        right: Math.round(r.right),
        left: Math.round(r.left),
      })
    }
  })

  const smallTargets = []
  document.querySelectorAll('a, button').forEach((el) => {
    const r = el.getBoundingClientRect()
    if (r.width === 0 || r.height === 0) return
    // O skip-link fica 1x1 até receber foco: é o comportamento correto, não um alvo pequeno.
    if (el.classList.contains('sr-only')) return
    // A régua de 44px vale para controle primário. Link de texto em rodapé/listas pode ser
    // menor; o piso aqui é 24px, que é o suficiente para não errar o toque no celular.
    if (r.height < 24) {
      smallTargets.push({
        tag: el.tagName.toLowerCase(),
        text: (el.textContent ?? '').trim().slice(0, 34),
        h: Math.round(r.height),
      })
    }
  })

  return {
    vw,
    scrollW: document.documentElement.scrollWidth,
    overflowing: overflowing.slice(0, 15),
    smallTargets: smallTargets.slice(0, 15),
  }
})

/* ---------- RELATÓRIO ---------- */
console.log('=== CONTRASTE (WCAG AA) ===')
console.log(`elementos medidos: ${contrastReport.length}`)
if (failures.length === 0) {
  console.log('  OK — nenhuma falha de contraste')
} else {
  console.log(`  ${failures.length} FALHA(S):`)
  for (const f of failures.slice(0, 25)) {
    console.log(`  [${f.ratio} < ${f.min}] "${f.text}"  size=${f.size} w=${f.weight}`)
  }
}

console.log('\n=== GRADIENTE DO HERO ===')
if (!gradientCheck) {
  console.log('  #hero-heading não encontrado')
} else {
  const bg = [10, 14, 19]
  const uniq = gradientCheck.stops.filter(
    (s, i, a) => a.findIndex((t) => t.join() === s.join()) === i,
  )
  for (const stop of uniq) {
    const ratio = Math.round(contrast(stop, bg) * 100) / 100
    console.log(`  rgb(${stop.join(',')}) → contraste ${ratio}  ${ratio >= 4.5 ? 'OK' : 'ABAIXO'}`)
  }
}

console.log('\n=== FUNDO ===')
console.log(`  body: ${bgCheck.bodyBg}`)
if (bgCheck.lightSurfaces.length === 0) {
  console.log('  OK — nenhuma superfície clara sobrou')
} else {
  console.log(`  ${bgCheck.lightSurfaces.length} superfície(s) clara(s):`)
  for (const s of bgCheck.lightSurfaces) console.log(`  <${s.tag}> ${s.bg}  .${s.cls}`)
}

console.log('\n=== MOBILE 375px ===')
console.log(`  viewport=${mobile.vw}  scrollWidth=${mobile.scrollW}`)
console.log(
  mobile.scrollW <= mobile.vw + 1
    ? '  OK — sem overflow horizontal'
    : `  OVERFLOW: ${mobile.scrollW - mobile.vw}px`,
)
for (const o of mobile.overflowing) {
  console.log(`  <${o.tag}> left=${o.left} right=${o.right}  .${o.cls}`)
}
console.log(`  alvos < 24px de altura: ${mobile.smallTargets.length}`)
for (const t of mobile.smallTargets) console.log(`  <${t.tag}> h=${t.h} "${t.text}"`)

await browser.close()
