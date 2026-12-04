import { easternDay, epochDay, isoDateFromEpochDay, mondayOf } from './eastern'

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

const tierOf: Record<Holiday, 1 | 2> = {
  christmas: 1,
  easter: 1,
  fathers: 2,
  halloween: 1,
  july4: 1,
  labor: 2,
  memorial: 2,
  mlk: 2,
  mothers: 2,
  newyear: 1,
  presidents: 2,
  stpatricks: 2,
  thanksgiving: 1,
  valentines: 2,
  veterans: 2,
}

const sunday = 0
const monday = 1
const thursday = 4

export function holidaysIn(year: number): Record<Holiday, string> {
  return {
    christmas: isoDateFromParts(year, 12, 25),
    easter: easterSunday(year),
    fathers: nthWeekday(year, 6, sunday, 3),
    halloween: isoDateFromParts(year, 10, 31),
    july4: isoDateFromParts(year, 7, 4),
    labor: nthWeekday(year, 9, monday, 1),
    memorial: lastWeekday(year, 5, monday),
    mlk: nthWeekday(year, 1, monday, 3),
    mothers: nthWeekday(year, 5, sunday, 2),
    newyear: isoDateFromParts(year, 1, 1),
    presidents: nthWeekday(year, 2, monday, 3),
    stpatricks: isoDateFromParts(year, 3, 17),
    thanksgiving: nthWeekday(year, 11, thursday, 4),
    valentines: isoDateFromParts(year, 2, 14),
    veterans: isoDateFromParts(year, 11, 11),
  }
}

export function themeFor(instant: Date): Holiday | null {
  const weekStart = mondayOf(easternDay(instant))
  const weekEnd = weekStart + 6
  const years = new Set([weekStart, weekEnd].map((day) => Number(isoDateFromEpochDay(day).slice(0, 4))))
  const inWeek = [...years].flatMap((year) =>
    (Object.entries(holidaysIn(year)) as [Holiday, string][])
      .map(([holiday, date]) => ({ day: epochDay(date), holiday }))
      .filter(({ day }) => day >= weekStart && day <= weekEnd)
      .map(({ holiday }) => holiday),
  )
  return winningHoliday(inWeek)
}

export function winningHoliday(holidays: readonly Holiday[]): Holiday | null {
  return [...holidays].sort((a, b) => tierOf[a] - tierOf[b])[0] ?? null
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
  return isoDateFromParts(year, 3, 22 + daysFromMarch22)
}

function isoDateFromParts(year: number, month: number, day: number): string {
  return new Date(Date.UTC(year, month - 1, day)).toISOString().slice(0, 10)
}

function lastWeekday(year: number, month: number, weekday: number): string {
  const lastDay = new Date(Date.UTC(year, month, 0))
  return isoDateFromParts(year, month, lastDay.getUTCDate() - ((lastDay.getUTCDay() - weekday + 7) % 7))
}

function nthWeekday(year: number, month: number, weekday: number, nth: number): string {
  const firstWeekday = new Date(Date.UTC(year, month - 1, 1)).getUTCDay()
  return isoDateFromParts(year, month, 1 + ((weekday - firstWeekday + 7) % 7) + 7 * (nth - 1))
}
