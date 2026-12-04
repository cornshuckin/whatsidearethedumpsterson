import { anchorWeek } from './anchor'
import { easternDay, epochDay } from './eastern'

export type Side = 'EAST' | 'WEST'

export function sideFor(instant: Date): Side {
  const weeks = Math.floor((easternDay(instant) - epochDay(anchorWeek.monday)) / 7)
  const otherSide = anchorWeek.side === 'EAST' ? 'WEST' : 'EAST'
  return weeks % 2 === 0 ? anchorWeek.side : otherSide
}
