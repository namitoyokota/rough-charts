// Run from the isolated directory described in README.md.
const { chromium } = require('playwright-core')
const { buildSync } = require('esbuild')
const assert = require('node:assert/strict')

const script = buildSync({
  bundle: true, write: false, minify: true,
  stdin: { resolveDir: process.cwd(), loader: 'jsx', contents: `
    import React from 'react'
    import ReactDOM from 'react-dom'
    import * as charts from 'rough-charts'
    const { ChartProvider, XAxis, YAxis, Tooltip } = charts
    const data = [30, 90, 50, 70].map((value, i) => ({
      name: 'ABCD'[i], value, trend: [60, 40, 80, 45][i]
    }))
    window.render = kind => {
      const Series = charts[kind === 'Composed' ? 'BarSeries' : kind + 'Series']
      const arc = kind === 'Arc'
      ReactDOM.render(
        <ChartProvider width={480} height={300} data={data}>
          {!arc && <XAxis dataKey="name" />}
          {!arc && <YAxis />}
          <Series dataKey="value" options={{ stroke: '#234866', fill: kind === 'Line' ? undefined : '#559bcb' }} />
          {kind === 'Composed' && <charts.LineSeries dataKey="trend" options={{stroke:'#bd452b'}} />}
          <Tooltip />
        </ChartProvider>, document.querySelector('main'))
    }
  ` }
}).outputFiles[0].text

async function capture() {
  const browser = await chromium.launch({ channel: 'chrome' })
  try {
    console.log(browser.version())
    for (const kind of ['Bar', 'Line', 'Area', 'Circle', 'Arc', 'Composed']) {
      const page = await browser.newPage({ viewport: { width: 480, height: 300 } })
      page.on('pageerror', error => { throw error })
      await page.setContent('<body style="margin:0"><main></main></body>')
      await page.addScriptTag({ content: script })
      await page.evaluate(kind => window.render(kind), kind)
      await page.waitForSelector('main svg path', { state: 'attached' })
      await page.screenshot({ path: kind + '.png' })
      const tooltip = page.locator('body > div svg')
      const result = await page.evaluate(() => {
        const targets = document.querySelectorAll('main [opacity="0"]')
        for (const target of targets) {
          const fire = type => target.dispatchEvent(new MouseEvent(type, {
            bubbles: true, clientX: 100, clientY: 140
          }))
          fire('mouseover')
          fire('mousemove')
          const label = document.querySelector('body > div svg')?.textContent
          fire('mouseout')
          if (label) return label
        }
      })
      console.log(kind, result)
      assert.ok(result)
      assert.equal(await tooltip.count(), 0)
      await page.close()
    }
  } finally {
    await browser.close()
  }
}
capture()
