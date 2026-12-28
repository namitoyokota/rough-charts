import { test, expect, type Page } from '@playwright/test'
import { renderToString } from 'react-dom/server'
import { fixture, series, type Settings, type Kind } from './fixture'

async function mount(page: Page, initial: Settings) {
  const markup = renderToString(fixture(initial))
  expect(markup).toContain('<svg')
  expect(markup).not.toContain('role="tooltip"')
  await page.addInitScript(({ markup, initial }) => Object.assign(window, { markup, initial }), {
    markup,
    initial,
  })
  await page.goto('/tests/')
  const svg = page.getByRole('group', { name: 'Results' })
  await expect(svg).toHaveAccessibleDescription('Four samples')
  await expect(svg).toHaveAttribute('width', '480')
  return svg
}
test.beforeEach(({ page }) => {
  page.on('pageerror', (error) => {
    throw error
  })
  page.on('console', (message) => {
    if (message.type() === 'error' || message.type() === 'warning') throw Error(message.text())
  })
})
for (const kind of Object.keys(series) as Kind[]) {
  test(kind + ' hydrates, updates and unmounts in Strict Mode', async ({ page }, testInfo) => {
    const chart = await mount(page, { kind })
    const marks = chart.getByRole('img')
    const count = kind === 'Composed' ? 8 : 4
    await expect(marks).toHaveCount(count)
    await expect(chart.locator('[opacity="0"]')).toHaveCount(count)
    if (testInfo.project.name === 'chromium') {
      await page.evaluate(() => document.fonts.load('16px "Patrick Hand"'))
      await expect(chart).toHaveScreenshot(kind + '.png', { maxDiffPixelRatio: 0.005 })
    }
    await marks.first().focus()
    const tip = page.getByRole('tooltip')
    await expect(tip).toHaveText(
      kind === 'Arc'
        ? 'value 30: 12.5%'
        : ['Bar', 'Composed'].includes(kind)
          ? 'value: 30'
          : 'A value: 30',
    )
    await page.keyboard.press('Escape')
    await expect(tip).toHaveCount(0)
    await page.locator('main').evaluate((el) => (el.style.width = '320px'))
    await expect(chart).toHaveAttribute('width', '320')
    await expect(marks).toHaveCount(count)
    await page.evaluate((kind) => window.update({ kind, mode: 'empty' }), kind)
    await expect(marks).toHaveCount(0)
    await page.evaluate((kind) => window.update({ kind }), kind)
    await expect(marks).toHaveCount(count)
    await marks.first().focus()
    await expect(tip).toHaveCount(1)
    await page.evaluate(() => window.unmount())
    await expect(page.locator('svg')).toHaveCount(0)
  })
}
test('tracks mounted marks, handles zero size and copies scales', async ({ page }) => {
  const chart = await mount(page, { kind: 'Composed' })
  const marks = chart.getByRole('img')
  await expect(marks).toHaveCount(8)
  await page.evaluate(() => window.update({ kind: 'Composed', mode: 'single' }))
  await expect(marks).toHaveCount(4)
  await page.evaluate(() => window.update({ kind: 'Bar', mode: 'custom' }))
  await expect(marks).toHaveCount(2)
  expect(await page.evaluate(() => window.ranges())).toEqual([
    [1, 2],
    [3, 4],
  ])
  await page.evaluate(() => window.update({ kind: 'Bar', mode: 'negative' }))
  await expect(marks).toHaveCount(4)
  await expect(chart.getByText('-90', { exact: true })).toHaveCount(1)
  expect(await chart.innerHTML()).not.toMatch(/NaN|Infinity/)
  await page.locator('main').evaluate((el) => (el.style.width = '0'))
  await expect(marks).toHaveCount(0)
  await page.locator('main').evaluate((el) => (el.style.width = '480px'))
  await expect(marks).toHaveCount(4)
})
test('preserves identity, defaults, focus and current callbacks', async ({ page }) => {
  const chart = await mount(page, { kind: 'Bar', callback: 'old' })
  const mark = chart.getByRole('button').first()
  await expect(mark).toBeVisible()
  const host = await mark.elementHandle()
  await expect(mark).toHaveAccessibleName('A value: 30')
  const path = await mark.locator('path').first().elementHandle()
  await mark.hover()
  const tip = page.getByRole('tooltip')
  await expect(tip).toHaveText('value: 30')
  await page.mouse.move(590, 410)
  await expect(tip).toHaveCount(0)
  await mark.focus()
  await page.evaluate(() => window.update({ kind: 'Bar', callback: 'new' }))
  await mark.press('Enter')
  await expect(page.locator('body')).toHaveAttribute('data-clicked', 'new')
  await expect(page.locator('body')).toHaveAttribute('data-count', '1')
  expect(await path.evaluate((el) => el.isConnected)).toBe(true)
  await mark.press('Escape')
  await expect(tip).toHaveCount(0)
  await page.evaluate(() => window.update({ kind: 'Bar', mode: 'zero', callback: 'new' }))
  await expect(mark).toHaveAttribute('opacity', '0')
  await expect(chart.locator('g').first()).toHaveAttribute('transform', 'translate(0, 0)')
  // Start a new focus cycle after Escape.
  await mark.blur()
  await mark.focus()
  await expect(tip.locator('svg')).toHaveAttribute('height', '4')
  await expect(tip.locator('text')).toHaveAttribute('font-size', '0')
  const before = await page.locator('body').getAttribute('data-count')
  await page.evaluate(() => window.unmount())
  await host.evaluate((el) => el.dispatchEvent(new MouseEvent('click')))
  expect(await host.evaluate((el) => el.childElementCount)).toBe(0)
  expect(await page.locator('body').getAttribute('data-count')).toBe(before)
})

test('zero-total arcs have no interactive slices', async ({ page }) => {
  const chart = await mount(page, { kind: 'Arc' })
  await expect(chart.getByRole('img')).toHaveCount(4)
  await page.evaluate(() => window.update({ kind: 'Arc', mode: 'noTotal' }))
  await expect(chart.getByRole('img')).toHaveCount(0)
  expect(await chart.innerHTML()).not.toMatch(/NaN|Infinity/)
})

test('bar layout follows the measured plot and handles pointer clicks', async ({ page }) => {
  const chart = await mount(page, { kind: 'Bar', callback: 'picked' })
  const mark = chart.getByRole('button').first()
  await expect(mark).toBeVisible()
  const box = await mark.boundingBox()
  expect(box).not.toBeNull()
  // Plot width 420 / 4 bands with 10% inset. Rough strokes extend a few pixels.
  expect(Math.abs(box!.x - 60.5)).toBeLessThan(5)
  expect(Math.abs(box!.y - 170)).toBeLessThan(5)
  expect(Math.abs(box!.width - 84)).toBeLessThan(8)
  expect(Math.abs(box!.height - 80)).toBeLessThan(8)
  await mark.click()
  await expect(page.locator('body')).toHaveAttribute('data-count', '1')
  await page.locator('main').evaluate((el) => (el.style.width = '320px'))
  await expect(chart).toHaveAttribute('width', '320')
  await expect.poll(async () => (await mark.boundingBox())?.width).toBeLessThan(60)
})

test('touch opens a tooltip and tapping outside dismisses it', async ({ page }) => {
  const chart = await mount(page, { kind: 'Bar' })
  const mark = chart.getByRole('img').first()
  const tip = page.getByRole('tooltip')
  await mark.tap()
  await expect(tip).toHaveText('value: 30')
  await page.touchscreen.tap(590, 410)
  await expect(tip).toHaveCount(0)
})
