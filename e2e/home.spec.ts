import { expect, test } from './fixtures.js'

const eastWeek = new Date('2026-12-02T12:00:00-05:00')
const lastMinuteOfEastWeek = new Date('2026-12-06T23:59:30-05:00')
const westWeek = new Date('2026-12-09T12:00:00-05:00')

const themeWeeks = [
  { at: new Date('2026-12-23T12:00:00-05:00'), side: 'WEST', theme: 'Christmas week', town: 'Olive Hill' },
  { at: new Date('2026-12-30T12:00:00-05:00'), side: 'EAST', theme: 'New Year week', town: 'Grayson' },
  { at: new Date('2027-01-20T12:00:00-05:00'), side: 'WEST', theme: 'MLK Day week', town: 'Olive Hill' },
  { at: new Date('2027-02-10T12:00:00-05:00'), side: 'EAST', theme: 'Valentine’s week', town: 'Grayson' },
  { at: new Date('2027-02-17T12:00:00-05:00'), side: 'WEST', theme: 'Presidents’ Day week', town: 'Olive Hill' },
  { at: new Date('2027-03-17T12:00:00-04:00'), side: 'WEST', theme: 'St Patrick’s week', town: 'Olive Hill' },
  { at: new Date('2027-05-05T12:00:00-04:00'), side: 'EAST', theme: 'Mother’s Day week', town: 'Grayson' },
  { at: new Date('2027-06-02T12:00:00-04:00'), side: 'EAST', theme: 'Memorial Day week', town: 'Grayson' },
  { at: new Date('2027-06-16T12:00:00-04:00'), side: 'EAST', theme: 'Father’s Day week', town: 'Grayson' },
  { at: new Date('2027-06-30T12:00:00-04:00'), side: 'EAST', theme: 'Fourth of July week', town: 'Grayson' },
  { at: new Date('2027-09-08T12:00:00-04:00'), side: 'EAST', theme: 'Labor Day week', town: 'Grayson' },
  { at: new Date('2027-11-10T12:00:00-05:00'), side: 'WEST', theme: 'Veterans Day week', town: 'Olive Hill' },
  { at: new Date('2027-11-24T12:00:00-05:00'), side: 'WEST', theme: 'Thanksgiving week', town: 'Olive Hill' },
  { at: new Date('2028-04-12T12:00:00-04:00'), side: 'WEST', theme: 'Easter week', town: 'Olive Hill' },
  { at: new Date('2028-11-01T12:00:00-04:00'), side: 'EAST', theme: 'Halloween week', town: 'Grayson' },
] as const

test('is titled with the question it answers', async ({ homePage, page }) => {
  await homePage.goto(eastWeek)
  await expect(page).toHaveTitle('What side are the dumpsters on?')
})

test('shows EAST and Grayson during an EAST week', async ({ homePage }) => {
  await homePage.goto(eastWeek)
  await expect(homePage.week('EAST', 'Grayson')).toBeVisible()
  await expect(homePage.needsJavaScript).toBeHidden()
  await expect(homePage.themeHeading).toBeHidden()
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

test('shows the East Carter logo during a plain EAST week', async ({ homePage }) => {
  await homePage.goto(eastWeek)
  await expect(homePage.logo('East Carter')).toBeVisible()
  await expect(homePage.logo('West Carter')).toBeHidden()
})

test('shows the West Carter logo during a plain WEST week', async ({ homePage }) => {
  await homePage.goto(westWeek)
  await expect(homePage.logo('West Carter')).toBeVisible()
  await expect(homePage.logo('East Carter')).toBeHidden()
})

test('shows no school logo in a theme week', async ({ homePage }) => {
  await homePage.goto(themeWeeks[0].at)
  await expect(homePage.theme(themeWeeks[0].theme)).toBeVisible()
  await expect(homePage.logo('East Carter')).toBeHidden()
  await expect(homePage.logo('West Carter')).toBeHidden()
})

for (const { at, side, theme, town } of themeWeeks) {
  test(`shows the ${theme} theme and keeps the side`, async ({ homePage }) => {
    await homePage.goto(at)
    await expect(homePage.theme(theme)).toBeVisible()
    await expect(homePage.week(side, town)).toBeVisible()
  })
}

for (const [name, week] of [
  ['an EAST week', eastWeek],
  ['a WEST week', westWeek],
  ...themeWeeks.map(({ at, theme }) => [theme, at] as const),
] as const) {
  test(`has no accessibility violations in ${name}`, async ({ axe, homePage }) => {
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
