import { expect, test } from './fixtures.js'

test('shows the site title', async ({ homePage }) => {
  await homePage.goto()
  await expect(homePage.title).toBeVisible()
})
