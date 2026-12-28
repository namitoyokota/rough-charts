import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: '.',
  testMatch: 'components.spec.tsx',
  outputDir: '../test-results',
  use: {
    baseURL: 'http://127.0.0.1:5177',
    channel: process.env.PLAYWRIGHT_CHANNEL,
    hasTouch: true,
    viewport: { width: 600, height: 420 },
  },
  webServer: {
    command: 'pnpm exec vite --host 127.0.0.1 --port 5177 --strictPort',
    cwd: '..',
    url: 'http://127.0.0.1:5177/tests/',
  },
})
