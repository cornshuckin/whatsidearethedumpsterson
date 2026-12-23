import { easternDay, isoDateFromEpochDay, mondayOf } from './eastern'

const closedWeeks: Record<string, string> = {
  '2026-12-21': 'Christmas',
}

export function closureFor(instant: Date): string | undefined {
  return closedWeeks[isoDateFromEpochDay(mondayOf(easternDay(instant)))]
}
