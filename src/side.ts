import { anchorWeek } from './anchor'

export type Side = 'EAST' | 'WEST'

const easternDate = new Intl.DateTimeFormat('en-CA', {
  day: '2-digit',
  month: '2-digit',
  timeZone: 'America/New_York',
  year: 'numeric',
})

const dayMs = 24 * 60 * 60 * 1000

export function sideFor(instant: Date): Side {
  const days = dayNumber(easternDate.format(instant)) - dayNumber(anchorWeek.monday)
  const weeks = Math.floor(days / 7)
  const otherSide = anchorWeek.side === 'EAST' ? 'WEST' : 'EAST'
  return weeks % 2 === 0 ? anchorWeek.side : otherSide
}

function dayNumber(isoDate: string): number {
  return Date.parse(`${isoDate}T00:00:00Z`) / dayMs
}
