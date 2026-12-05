import { easternDay, isoDateFromEpochDay, mondayOf } from './eastern'
import { type Side, sideFor } from './side'

export type NoticeCheck =
  | { dates: string; status: 'stale' }
  | { page: Side; radio: Side; status: 'disagrees' }
  | { side: Side; status: 'agrees' }
  | { status: 'missing' }

const notice =
  /clean up dumpsters will be open on the (EAST|WEST) END of Carter County this week\D{0,6}\((\d{1,2})\/(\d{1,2})\s*-\s*(\d{1,2}\/\d{1,2})\)/i

export function checkNotice(html: string, now: Date): NoticeCheck {
  const text = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ')
  const [, end, month, day, lastDay] = notice.exec(text) ?? []
  if (!end || !month || !day || !lastDay) return { status: 'missing' }

  const monday = mondayOf(easternDay(now))
  const daysThisWeek = Array.from({ length: 7 }, (_, offset) => isoDateFromEpochDay(monday + offset).slice(5))
  if (!daysThisWeek.includes(`${month.padStart(2, '0')}-${day.padStart(2, '0')}`)) {
    return { dates: `${month}/${day} - ${lastDay}`, status: 'stale' }
  }

  const radio = end.toUpperCase() as Side
  const page = sideFor(now)
  return radio === page ? { side: page, status: 'agrees' } : { page, radio, status: 'disagrees' }
}
