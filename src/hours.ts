import { easternDay, easternMinutes, isoDateFromEpochDay, mondayOf } from './eastern'
import { holidaysIn, themeFor } from './holidays'
import { sideFor } from './side'

const closingTime = 14 * 60 + 30
const friday = 4
const openingTime = 8 * 60
const thursday = 3
const wednesday = 2
const weekMs = 7 * 24 * 60 * 60 * 1000

export function hoursFor(instant: Date): string {
  const day = easternDay(instant)
  const weekday = day - mondayOf(day)
  const minutes = easternMinutes(instant)

  if (weekday > friday || (weekday === friday && minutes >= closingTime)) {
    return `Done for this week. Next Wednesday they’re on the ${sideFor(new Date(instant.getTime() + weekMs))} side.`
  }

  const status =
    weekday < wednesday
      ? 'Opens Wednesday at 8 AM.'
      : minutes < openingTime
        ? 'Opens today at 8 AM.'
        : minutes < closingTime
          ? 'Open now until 2:30 PM.'
          : 'Opens tomorrow at 8 AM.'
  return holidayOnAnOpenDay(instant) ? `${status} May close for the holiday.` : status
}

function holidayOnAnOpenDay(instant: Date): boolean {
  const holiday = themeFor(instant)
  if (!holiday) return false
  const monday = mondayOf(easternDay(instant))
  return [wednesday, thursday, friday].some((offset) => {
    const date = isoDateFromEpochDay(monday + offset)
    return holidaysIn(Number(date.slice(0, 4)))[holiday] === date
  })
}
