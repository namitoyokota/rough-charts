import { defineConfig } from '@playwright/test'

const channel = process.env.PLAYWRIGHT_CHANNEL
export default defineConfig({
  testDir: '.',
  testMatch: 'components.spec.tsx',
  outputDir: '../test-results/components',
  snapshotPathTemplate: '{testDir}/snapshots/{arg}{ext}',
  updateSnapshots: 'none',
  forbidOnly: !!process.env.CI,
  projects: channel
    ? [
        {
          name: channel,
          use: {
            browserName: 'chromium',
            channel,
            launchOptions: { executablePath: process.env.EDGE_EXECUTABLE },
          },
        },
      ]
    : [
        { name: 'chromium', use: { browserName: 'chromium' } },
        { name: 'firefox', use: { browserName: 'firefox' } },
        { name: 'webkit', use: { browserName: 'webkit' } },
      ],
  use: {
    baseURL: 'http://127.0.0.1:5177',
    hasTouch: true,
    viewport: { width: 600, height: 420 },
    deviceScaleFactor: 1,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  webServer: {
    command: 'pnpm exec vite --host 127.0.0.1 --port 5177 --strictPort',
    cwd: '..',
    url: 'http://127.0.0.1:5177/tests/',
  },
})
