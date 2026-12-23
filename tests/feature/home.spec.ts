import { expect, test } from './fixtures.js'

const closedWeek = new Date('2026-12-23T10:00:00-05:00')
const eastWeek = new Date('2026-12-09T12:00:00-05:00')
const lastMinuteOfWestWeek = new Date('2026-12-06T23:59:30-05:00')
const westWeek = new Date('2026-12-02T12:00:00-05:00')

const shareCard = {
  'og:description': 'Which end of Carter County, KY has the public dumpsters this week: east (Grayson) or west (Olive Hill).',
  'og:image': 'https://whatsidearethedumpsterson.com/share-card.png',
  'og:image:alt': 'An orange trash can beside the words: What side are the dumpsters on? Carter County, KY',
  'og:image:height': '630',
  'og:image:width': '1200',
  'og:title': 'What side are the dumpsters on?',
  'og:type': 'website',
  'og:url': 'https://whatsidearethedumpsterson.com/',
  'twitter:card': 'summary_large_image',
}

const themeWeeks = [
  { at: new Date('2027-12-22T12:00:00-05:00'), side: 'EAST', theme: 'Christmas week', town: 'Grayson' },
  { at: new Date('2026-12-30T12:00:00-05:00'), side: 'WEST', theme: 'New Year week', town: 'Olive Hill' },
  { at: new Date('2027-01-20T12:00:00-05:00'), side: 'EAST', theme: 'MLK Day week', town: 'Grayson' },
  { at: new Date('2027-02-10T12:00:00-05:00'), side: 'WEST', theme: 'Valentine’s week', town: 'Olive Hill' },
  { at: new Date('2027-02-17T12:00:00-05:00'), side: 'EAST', theme: 'Presidents’ Day week', town: 'Grayson' },
  { at: new Date('2027-03-17T12:00:00-04:00'), side: 'EAST', theme: 'St Patrick’s week', town: 'Grayson' },
  { at: new Date('2027-05-05T12:00:00-04:00'), side: 'WEST', theme: 'Mother’s Day week', town: 'Olive Hill' },
  { at: new Date('2027-06-02T12:00:00-04:00'), side: 'WEST', theme: 'Memorial Day week', town: 'Olive Hill' },
  { at: new Date('2027-06-16T12:00:00-04:00'), side: 'WEST', theme: 'Father’s Day week', town: 'Olive Hill' },
  { at: new Date('2027-06-30T12:00:00-04:00'), side: 'WEST', theme: 'Fourth of July week', town: 'Olive Hill' },
  { at: new Date('2027-09-08T12:00:00-04:00'), side: 'WEST', theme: 'Labor Day week', town: 'Olive Hill' },
  { at: new Date('2027-11-10T12:00:00-05:00'), side: 'EAST', theme: 'Veterans Day week', town: 'Grayson' },
  { at: new Date('2027-11-24T12:00:00-05:00'), side: 'EAST', theme: 'Thanksgiving week', town: 'Grayson' },
  { at: new Date('2028-04-12T12:00:00-04:00'), side: 'EAST', theme: 'Easter week', town: 'Grayson' },
  { at: new Date('2028-11-01T12:00:00-04:00'), side: 'WEST', theme: 'Halloween week', town: 'Olive Hill' },
] as const

test('is titled with the question it answers', async ({ homePage, page }) => {
  await homePage.goto(eastWeek)
  await expect(page).toHaveTitle('What side are the dumpsters on?')
})

test('tells link previews to show the trash-can share card', async ({ homePage }) => {
  await homePage.open()
  for (const [property, content] of Object.entries(shareCard)) {
    await expect(homePage.meta(property)).toHaveAttribute('content', content)
  }
})

test('serves the share card as a 1200×630 PNG', async ({ homePage }) => {
  await homePage.open()
  expect(await homePage.image(shareCard['og:image'])).toEqual({ contentType: 'image/png', height: 630, width: 1200 })
})

test('shows a trash-can icon in the browser tab', async ({ homePage }) => {
  await homePage.open()
  await expect(homePage.link('icon')).toHaveAttribute('href', '/favicon.svg')
  expect(await homePage.image('/favicon.svg')).toMatchObject({ contentType: 'image/svg+xml' })
})

test('offers a 180×180 home-screen icon', async ({ homePage }) => {
  await homePage.open()
  await expect(homePage.link('apple-touch-icon')).toHaveAttribute('href', '/apple-touch-icon.png')
  expect(await homePage.image('/apple-touch-icon.png')).toEqual({ contentType: 'image/png', height: 180, width: 180 })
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
  await homePage.goto(lastMinuteOfWestWeek)
  await expect(homePage.week('WEST', 'Olive Hill')).toBeVisible()
  await homePage.leaveOpenFor(90_000)
  await expect(homePage.week('EAST', 'Grayson')).toBeVisible()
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

test('colours a plain EAST week in East Carter navy', async ({ homePage }) => {
  await homePage.goto(eastWeek)
  await expect.poll(() => homePage.background()).toBe('rgb(22, 36, 74)')
})

test('colours a plain WEST week in West Carter maroon', async ({ homePage }) => {
  await homePage.goto(westWeek)
  await expect.poll(() => homePage.background()).toBe('rgb(122, 31, 61)')
})

test('keeps the holiday colours in a theme week', async ({ homePage }) => {
  await homePage.goto(themeWeeks[0].at)
  await expect(homePage.theme(themeWeeks[0].theme)).toBeVisible()
  await expect.poll(() => homePage.background()).toBe('rgb(142, 27, 27)')
})

test('shows the week’s quip in a plain week', async ({ homePage }) => {
  await homePage.goto(eastWeek)
  await expect(homePage.says('Your trunk called. It wants its space back.')).toBeVisible()
})

test('shows no school logo in a theme week', async ({ homePage }) => {
  await homePage.goto(themeWeeks[0].at)
  await expect(homePage.theme(themeWeeks[0].theme)).toBeVisible()
  await expect(homePage.logo('East Carter')).toBeHidden()
  await expect(homePage.logo('West Carter')).toBeHidden()
})

for (const { at, logos, week } of [
  { at: eastWeek, logos: ['east'], week: 'a plain EAST week' },
  { at: westWeek, logos: ['west'], week: 'a plain WEST week' },
  { at: themeWeeks[0].at, logos: [], week: 'a theme week' },
]) {
  test(`downloads only the logo it shows in ${week}`, async ({ homePage }) => {
    await homePage.goto(at)
    expect(await homePage.downloadedLogos()).toEqual(logos)
  })
}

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
  ['a closed week', closedWeek],
  ...themeWeeks.map(({ at, theme }) => [theme, at] as const),
] as const) {
  test(`has no accessibility violations in ${name}`, async ({ axe, homePage }) => {
    await homePage.goto(week)
    expect((await axe().analyze()).violations).toEqual([])
  })
}

for (const [moment, at, hours] of [
  ['Wednesday 7:59', '2026-12-09T07:59:00-05:00', 'Opens today at 8 AM.'],
  ['Wednesday 8:00', '2026-12-09T08:00:00-05:00', 'Open now until 2:30 PM.'],
  ['Wednesday 2:29 PM', '2026-12-09T14:29:00-05:00', 'Open now until 2:30 PM.'],
  ['Wednesday 2:30 PM', '2026-12-09T14:30:00-05:00', 'Opens tomorrow at 8 AM.'],
  ['Saturday', '2026-12-12T12:00:00-05:00', 'Done for this week. Next Wednesday they’re on the WEST side.'],
  ['Monday', '2026-12-14T12:00:00-05:00', 'Opens Wednesday at 8 AM.'],
  ['Tuesday', '2026-12-15T12:00:00-05:00', 'Opens Wednesday at 8 AM.'],
  ['New Year week', '2026-12-30T10:00:00-05:00', 'Open now until 2:30 PM. May close for the holiday.'],
] as const) {
  test(`says when the dumpsters are open on ${moment}`, async ({ homePage }) => {
    await homePage.goto(new Date(at))
    await expect(homePage.says(hours)).toBeVisible()
  })
}

test('says the dumpsters are closed, not a side or hours, in a closed week', async ({ homePage }) => {
  await homePage.goto(closedWeek)
  await expect(homePage.closed).toBeVisible()
  await expect(homePage.says('Closed this week for Christmas.')).toBeVisible()
  await expect(homePage.theme('Christmas week')).toBeVisible()
})

test('updates the hours when 2:30 PM passes in an open tab', async ({ homePage }) => {
  await homePage.goto(new Date('2026-12-09T14:29:30-05:00'))
  await expect(homePage.says('Open now until 2:30 PM.')).toBeVisible()
  await homePage.leaveOpenFor(90_000)
  await expect(homePage.says('Opens tomorrow at 8 AM.')).toBeVisible()
})

test.describe('with JavaScript off', () => {
  test.use({ javaScriptEnabled: false })

  test('says it needs JavaScript instead of half a heading', async ({ homePage }) => {
    await homePage.open()
    await expect(homePage.needsJavaScript).toBeVisible()
    await expect(homePage.heading).toBeHidden()
  })
})
