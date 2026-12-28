import { mkdirSync } from 'node:fs'
import { chromium, type Page } from '@playwright/test'

export async function withPage(name: string, run: (page: Page) => Promise<void>) {
  const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL })
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } })
    const trace = page.context().tracing
    await trace.start({ screenshots: true, snapshots: true, sources: true })
    try {
      await run(page)
    } catch (error) {
      const dir = 'test-results/' + name
      mkdirSync(dir, { recursive: true })
      await Promise.allSettled([
        page.screenshot({ path: dir + '/failure.png' }),
        trace.stop({ path: dir + '/trace.zip' }),
      ])
      throw error
    }
  } finally {
    await browser.close()
  }
}
