import { anchorWeek } from './anchor'
import { easternDay, epochDay } from './eastern'

export type Side = 'EAST' | 'WEST'

export function otherSide(side: Side): Side {
  return side === 'EAST' ? 'WEST' : 'EAST'
}

export function sideFor(instant: Date): Side {
  return weekNumber(instant) % 2 === 0 ? anchorWeek.side : otherSide(anchorWeek.side)
}

export function weekNumber(instant: Date): number {
  return Math.floor((easternDay(instant) - epochDay(anchorWeek.monday)) / 7)
}
