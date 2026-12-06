import { defineConfig, devices } from '@playwright/test'

const PORT = 4173

export default defineConfig({
  forbidOnly: !!process.env.CI,
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'phone', use: { ...devices['Pixel 7'] } },
  ],
  reporter: process.env.CI ? 'github' : 'list',
  testDir: './tests/feature',
  use: { baseURL: `http://localhost:${PORT}` },
  webServer: {
    command: `yarn build && yarn preview --port ${PORT} --strictPort`,
    port: PORT,
    reuseExistingServer: !process.env.CI,
  },
})
