import { expect, test } from './fixtures.js'

const eastWeek = new Date('2026-12-02T12:00:00-05:00')
const lastMinuteOfEastWeek = new Date('2026-12-06T23:59:30-05:00')
const westWeek = new Date('2026-12-09T12:00:00-05:00')

test('is titled with the question it answers', async ({ homePage, page }) => {
  await homePage.goto(eastWeek)
  await expect(page).toHaveTitle('What side are the dumpsters on?')
})

test('shows EAST and Grayson during an EAST week', async ({ homePage }) => {
  await homePage.goto(eastWeek)
  await expect(homePage.week('EAST', 'Grayson')).toBeVisible()
  await expect(homePage.needsJavaScript).toBeHidden()
})

test('shows WEST and Olive Hill during a WEST week', async ({ homePage }) => {
  await homePage.goto(westWeek)
  await expect(homePage.week('WEST', 'Olive Hill')).toBeVisible()
})

test('flips a tab left open past Monday 00:00 Eastern', async ({ homePage }) => {
  await homePage.goto(lastMinuteOfEastWeek)
  await expect(homePage.week('EAST', 'Grayson')).toBeVisible()
  await homePage.leaveOpenFor(90_000)
  await expect(homePage.week('WEST', 'Olive Hill')).toBeVisible()
})

for (const [name, week] of [
  ['an EAST', eastWeek],
  ['a WEST', westWeek],
] as const) {
  test(`has no accessibility violations in ${name} week`, async ({ axe, homePage }) => {
    await homePage.goto(week)
    expect((await axe().analyze()).violations).toEqual([])
  })
}

test.describe('with JavaScript off', () => {
  test.use({ javaScriptEnabled: false })

  test('says it needs JavaScript instead of half a heading', async ({ homePage }) => {
    await homePage.open()
    await expect(homePage.needsJavaScript).toBeVisible()
    await expect(homePage.heading).toBeHidden()
  })
})
