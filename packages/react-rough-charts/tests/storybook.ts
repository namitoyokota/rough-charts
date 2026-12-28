import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { chromium, expect } from '@playwright/test'
import { preview } from 'vite'

async function check(base: string) {
  const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL })
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } })
    page.setDefaultTimeout(10000)
    const errors: string[] = []
    page.on('pageerror', (error) => errors.push(error.message))
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.location().url + ' ' + message.text())
    })
    page.on('response', (response) => {
      if (response.status() >= 400) errors.push(response.status() + ' ' + response.url())
    })
    const response = await page.request.get(new URL('index.json', base).href)
    assert.ok(response.ok())
    const { entries }: { entries: Record<string, { id: string; type: string }> } =
      await response.json()
    const stories = Object.values(entries).filter((entry) => entry.type === 'story')
    const docs = Object.values(entries).filter((entry) => entry.type === 'docs')
    assert.ok(stories.length >= 26 && docs.length >= 2)
    for (const { id } of stories) {
      console.log('Checking', id)
      await page.goto(new URL('iframe.html?viewMode=story&id=' + id, base).href)
      const root = page.locator('#storybook-root')
      await root.locator('svg path').first().waitFor({ state: 'attached' })
      if (id === 'chartprovider--empty') {
        await expect(root.getByRole('status')).toContainText('No observations')
      } else if (!id.startsWith('drawing-')) {
        const mark = root.locator('svg [tabindex="0"]').first()
        await mark.focus()
        const tip = page.getByRole('tooltip')
        await expect(tip.locator('text').first()).toBeVisible()
        if (id === 'barseries--with-event-handler') {
          await page.keyboard.press('Enter')
          await expect(root.locator('output')).toContainText('Selected A')
        }
        await page.keyboard.press('Escape')
        await expect(tip).toHaveCount(0)
      }
      assert.doesNotMatch(await root.innerHTML(), /NaN|Infinity/)
    }
    const frame = page.frameLocator('#storybook-preview-iframe')
    for (const { id } of docs) {
      console.log('Checking', id)
      await page.goto(base + '?path=/docs/' + id)
      await expect(frame.locator('#storybook-docs h1')).toBeVisible()
      const example = id === 'roughcharts--docs' ? 'Visits' : 'Swatch'
      const source = readFileSync('stories/example/' + example + '.tsx', 'utf8')
      await expect(frame.locator('#storybook-docs pre').first()).toHaveText(source)

      const links = await frame
        .locator('a[href^="?path="]')
        .evaluateAll((nodes) => nodes.map((node) => node.getAttribute('href')))
      assert.ok(links.length)
      for (const href of links) assert.ok(entries[href!.split('/').pop()!], href!)
      if (id === 'roughcharts--docs') {
        await frame.getByRole('link', { name: 'responsive example' }).click()
        await expect(page).toHaveURL(/chartprovider--responsive/)
        await expect(frame.getByRole('group', { name: 'Container-sized chart' })).toBeVisible()
      }
    }
    await page.goto(base + '?path=/story/barseries--basic')
    const height = page.locator('#control-height')
    await height.focus()
    await height.press('ArrowRight')
    await expect(frame.getByRole('group', { name: 'Values by category' })).toHaveAttribute(
      'height',
      '310',
    )
    assert.deepEqual(errors, [])
    console.log(base, stories.length, 'stories and', docs.length, 'docs pages passed')
  } finally {
    await browser.close()
  }
}

const devUrl = process.env.STORYBOOK_URL
if (devUrl) await check(devUrl)
else {
  const server = await preview({
    configFile: false,
    base: '/rough-charts/',
    build: { outDir: 'storybook-static' },
    preview: { host: '127.0.0.1', port: 0 },
  })
  try {
    await check(server.resolvedUrls!.local[0])
  } finally {
    await server.close()
  }
}
