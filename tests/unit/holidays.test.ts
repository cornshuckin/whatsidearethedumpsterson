import { describe, expect, it } from 'vitest'

import { holidaysIn, themeFor, winningHoliday } from '../../src/holidays'

describe('holidaysIn', () => {
  it.each([2025, 2026, 2027])('puts the fixed-date holidays on their dates in %i', (year) => {
    expect(holidaysIn(year)).toMatchObject({
      christmas: `${year}-12-25`,
      halloween: `${year}-10-31`,
      july4: `${year}-07-04`,
      newyear: `${year}-01-01`,
      stpatricks: `${year}-03-17`,
      valentines: `${year}-02-14`,
      veterans: `${year}-11-11`,
    })
  })

  it.each([
    [2025, { fathers: '2025-06-15', labor: '2025-09-01', memorial: '2025-05-26', mlk: '2025-01-20', mothers: '2025-05-11', presidents: '2025-02-17', thanksgiving: '2025-11-27' }],
    [2026, { fathers: '2026-06-21', labor: '2026-09-07', memorial: '2026-05-25', mlk: '2026-01-19', mothers: '2026-05-10', presidents: '2026-02-16', thanksgiving: '2026-11-26' }],
    [2027, { fathers: '2027-06-20', labor: '2027-09-06', memorial: '2027-05-31', mlk: '2027-01-18', mothers: '2027-05-09', presidents: '2027-02-15', thanksgiving: '2027-11-25' }],
  ])('puts the weekday-rule holidays on their dates in %i', (year, dates) => {
    expect(holidaysIn(year)).toMatchObject(dates)
  })

  it.each([
    [1900, '1900-04-15'],
    [2008, '2008-03-23'],
    [2024, '2024-03-31'],
    [2025, '2025-04-20'],
    [2026, '2026-04-05'],
    [2027, '2027-03-28'],
    [2038, '2038-04-25'],
    [2100, '2100-03-28'],
  ])('puts Easter %i on %s', (year, easter) => {
    expect(holidaysIn(year).easter).toBe(easter)
  })
})

describe('themeFor', () => {
  it('gives a week the theme of the holiday inside it', () => {
    expect(themeFor(new Date('2026-12-21T00:00:00-05:00'))).toBe('christmas')
    expect(themeFor(new Date('2026-12-27T23:59:59-05:00'))).toBe('christmas')
  })

  it('gives Halloween week its theme across the end of daylight saving time', () => {
    expect(themeFor(new Date('2028-10-29T23:59:59-04:00'))).toBeNull()
    expect(themeFor(new Date('2028-10-30T00:00:00-04:00'))).toBe('halloween')
    expect(themeFor(new Date('2028-11-05T23:59:59-05:00'))).toBe('halloween')
  })

  it('gives Thanksgiving week its theme from Monday to Sunday', () => {
    expect(themeFor(new Date('2027-11-22T00:00:00-05:00'))).toBe('thanksgiving')
    expect(themeFor(new Date('2027-11-28T23:59:59-05:00'))).toBe('thanksgiving')
    expect(themeFor(new Date('2027-11-29T00:00:00-05:00'))).toBeNull()
  })

  it.each([
    ['2027-01-18T00:00:00-05:00', 'mlk'],
    ['2027-02-14T23:59:59-05:00', 'valentines'],
    ['2027-02-15T00:00:00-05:00', 'presidents'],
    ['2027-03-17T12:00:00-04:00', 'stpatricks'],
    ['2027-05-09T23:59:59-04:00', 'mothers'],
    ['2027-05-10T00:00:00-04:00', null],
    ['2027-05-30T23:59:59-04:00', null],
    ['2027-05-31T00:00:00-04:00', 'memorial'],
    ['2027-06-20T23:59:59-04:00', 'fathers'],
    ['2027-06-21T00:00:00-04:00', null],
    ['2027-09-08T12:00:00-04:00', 'labor'],
    ['2027-11-11T12:00:00-05:00', 'veterans'],
  ])('gives the week holding %s the theme %s', (instant, holiday) => {
    expect(themeFor(new Date(instant))).toBe(holiday)
  })

  it('gives a week with no holiday no theme', () => {
    expect(themeFor(new Date('2026-12-09T12:00:00-05:00'))).toBeNull()
  })

  it("gives St Patrick's week in 2008 to Easter, the higher tier", () => {
    expect(themeFor(new Date('2008-03-17T12:00:00-04:00'))).toBe('easter')
  })

  it("gives New Year's week to the new year when the week starts in December", () => {
    expect(themeFor(new Date('2026-12-28T00:00:00-05:00'))).toBe('newyear')
    expect(themeFor(new Date('2027-01-03T23:59:59-05:00'))).toBe('newyear')
    expect(themeFor(new Date('2027-01-04T00:00:00-05:00'))).toBeNull()
  })
})

describe('winningHoliday', () => {
  it('lets a tier 1 holiday beat a tier 2 holiday listed before it', () => {
    expect(winningHoliday(['valentines', 'christmas'])).toBe('christmas')
    expect(winningHoliday(['veterans', 'halloween'])).toBe('halloween')
  })

  it('gives no theme when there is no holiday', () => {
    expect(winningHoliday([])).toBeNull()
  })
})
