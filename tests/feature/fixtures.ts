import AxeBuilder from '@axe-core/playwright'
import { test as base } from '@playwright/test'

import { HomePage } from './pages/home-page.js'

export const test = base.extend<{ axe: () => AxeBuilder; homePage: HomePage }>({
  axe: async ({ page }, use) => {
    await use(() => new AxeBuilder({ page }))
  },
  homePage: async ({ page }, use) => {
    await use(new HomePage(page))
  },
})

export { expect } from '@playwright/test'
