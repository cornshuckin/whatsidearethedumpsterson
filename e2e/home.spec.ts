import { expect, test } from './fixtures.js'

const eastWeek = new Date('2026-12-02T12:00:00-05:00')
const westWeek = new Date('2026-12-09T12:00:00-05:00')

test('is titled with the question it answers', async ({ homePage, page }) => {
  await homePage.goto(eastWeek)
  await expect(page).toHaveTitle('What side are the dumpsters on?')
})

test('shows EAST and Grayson during an EAST week', async ({ homePage }) => {
  await homePage.goto(eastWeek)
  await expect(homePage.week('EAST', 'Grayson')).toBeVisible()
})

test('shows WEST and Olive Hill during a WEST week', async ({ homePage }) => {
  await homePage.goto(westWeek)
  await expect(homePage.week('WEST', 'Olive Hill')).toBeVisible()
})

test('has no accessibility violations', async ({ axe, homePage }) => {
  for (const week of [eastWeek, westWeek]) {
    await homePage.goto(week)
    expect((await axe().analyze()).violations).toEqual([])
  }
})
