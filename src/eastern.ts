const easternFormat = new Intl.DateTimeFormat('en-CA', {
  day: '2-digit',
  month: '2-digit',
  timeZone: 'America/New_York',
  year: 'numeric',
})

const dayMs = 24 * 60 * 60 * 1000

const epochThursdayDaysAfterMonday = 3

export function easternDay(instant: Date): number {
  return epochDay(easternFormat.format(instant))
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
