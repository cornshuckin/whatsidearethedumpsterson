const easternFormat = new Intl.DateTimeFormat('en-CA', {
  day: '2-digit',
  month: '2-digit',
  timeZone: 'America/New_York',
  year: 'numeric',
})

const easternTime = new Intl.DateTimeFormat('en-GB', {
  hour: '2-digit',
  hourCycle: 'h23',
  minute: '2-digit',
  timeZone: 'America/New_York',
})

const dayMs = 24 * 60 * 60 * 1000

const epochThursdayDaysAfterMonday = 3

export function easternDay(instant: Date): number {
  return epochDay(easternFormat.format(instant))
}

export function easternMinutes(instant: Date): number {
  const [hours = 0, minutes = 0] = easternTime.format(instant).split(':').map(Number)
  return hours * 60 + minutes
}

export function epochDay(isoDate: string): number {
  return Date.parse(`${isoDate}T00:00:00Z`) / dayMs
}

export function isoDateFromEpochDay(day: number): string {
  return new Date(day * dayMs).toISOString().slice(0, 10)
}

export function mondayOf(day: number): number {
  return day - ((day + epochThursdayDaysAfterMonday) % 7)
}
