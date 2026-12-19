import { defineConfig, devices } from '@playwright/test'

/** Sans BASE_URL, le site est construit puis servi en local. */
const externalUrl = process.env.BASE_URL
const localUrl = 'http://localhost:3100'

export default defineConfig({
  testDir: './tests/e2e',
  reporter: 'list',
  use: {
    baseURL: externalUrl || localUrl,
    trace: 'retain-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: externalUrl
    ? undefined
    : {
        command: 'pnpm build && pnpm preview --port 3100',
        url: localUrl,
        reuseExistingServer: true,
        timeout: 300_000,
      },
})
