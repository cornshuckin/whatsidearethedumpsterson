import { easternDay, epochDay, isoDateOf } from './eastern'

export type Holiday =
  | 'christmas'
  | 'easter'
  | 'fathers'
  | 'halloween'
  | 'july4'
  | 'labor'
  | 'memorial'
  | 'mlk'
  | 'mothers'
  | 'newyear'
  | 'presidents'
  | 'stpatricks'
  | 'thanksgiving'
  | 'valentines'
  | 'veterans'

const tierOne: readonly Holiday[] = ['christmas', 'easter', 'halloween', 'july4', 'newyear', 'thanksgiving']

const sunday = 0
const monday = 1
const thursday = 4

export function holidaysIn(year: number): Record<Holiday, string> {
  return {
    christmas: isoDate(year, 12, 25),
    easter: easterSunday(year),
    fathers: nthWeekday(year, 6, sunday, 3),
    halloween: isoDate(year, 10, 31),
    july4: isoDate(year, 7, 4),
    labor: nthWeekday(year, 9, monday, 1),
    memorial: lastWeekday(year, 5, monday),
    mlk: nthWeekday(year, 1, monday, 3),
    mothers: nthWeekday(year, 5, sunday, 2),
    newyear: isoDate(year, 1, 1),
    presidents: nthWeekday(year, 2, monday, 3),
    stpatricks: isoDate(year, 3, 17),
    thanksgiving: nthWeekday(year, 11, thursday, 4),
    valentines: isoDate(year, 2, 14),
    veterans: isoDate(year, 11, 11),
  }
}

export function themeFor(instant: Date): Holiday | null {
  const today = easternDay(instant)
  const weekStart = today - ((today + 3) % 7)
  const weekEnd = weekStart + 6
  const years = new Set([isoDateOf(weekStart), isoDateOf(weekEnd)].map((date) => Number(date.slice(0, 4))))
  const inWeek = [...years].flatMap((year) =>
    Object.entries(holidaysIn(year))
      .filter(([, date]) => epochDay(date) >= weekStart && epochDay(date) <= weekEnd)
      .map(([holiday]) => holiday as Holiday),
  )
  return inWeek.find((holiday) => tierOne.includes(holiday)) ?? inWeek[0] ?? null
}

function easterSunday(year: number): string {
  const golden = year % 19
  const century = Math.floor(year / 100)
  const yearOfCentury = year % 100
  const epact =
    (19 * golden + century - Math.floor(century / 4) - Math.floor((century - Math.floor((century + 8) / 25) + 1) / 3) + 15) % 30
  const weekdayOffset =
    (32 + 2 * (century % 4) + 2 * Math.floor(yearOfCentury / 4) - epact - (yearOfCentury % 4)) % 7
  const correction = Math.floor((golden + 11 * epact + 22 * weekdayOffset) / 451)
  const daysFromMarch22 = epact + weekdayOffset - 7 * correction
  return isoDate(year, 3, 22 + daysFromMarch22)
}

function isoDate(year: number, month: number, day: number): string {
  return new Date(Date.UTC(year, month - 1, day)).toISOString().slice(0, 10)
}

function lastWeekday(year: number, month: number, weekday: number): string {
  const lastDay = new Date(Date.UTC(year, month, 0))
  return isoDate(year, month, lastDay.getUTCDate() - ((lastDay.getUTCDay() - weekday + 7) % 7))
}

function nthWeekday(year: number, month: number, weekday: number, nth: number): string {
  const firstWeekday = new Date(Date.UTC(year, month - 1, 1)).getUTCDay()
  return isoDate(year, month, 1 + ((weekday - firstWeekday + 7) % 7) + 7 * (nth - 1))
}
