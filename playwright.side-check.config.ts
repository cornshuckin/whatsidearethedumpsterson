import { defineConfig } from '@playwright/test'

export default defineConfig({
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? 'github' : 'list',
  retries: 1,
  testDir: './tests/side-check',
  use: {
    extraHTTPHeaders: { 'user-agent': 'whatsidearethedumpsterson side check (+https://whatsidearethedumpsterson.com)' },
  },
})
