import { easternDay, isoDateFromEpochDay, mondayOf } from './eastern'
import { type Side, sideFor } from './side'

export type NoticeCheck =
  | { dates: string; status: 'stale' }
  | { page: Side; radio: Side; status: 'disagrees' }
  | { side: Side; status: 'agrees' }
  | { status: 'missing' }

const excerptAfter = 200
const excerptBefore = 100

const notice =
  /clean up dumpsters will be open on the (EAST|WEST) END of Carter County this week\D{0,6}\(((\d{1,2})\/(\d{1,2})[^)]*)\)/i

export function checkNotice(html: string, now: Date): NoticeCheck {
  const [, end, dates, month, day] = notice.exec(pageText(html)) ?? []
  if (!end || !dates || !month || !day) return { status: 'missing' }

  const monday = mondayOf(easternDay(now))
  const daysThisWeek = Array.from({ length: 7 }, (_, offset) => isoDateFromEpochDay(monday + offset).slice(5))
  if (!daysThisWeek.includes(`${month.padStart(2, '0')}-${day.padStart(2, '0')}`)) {
    return { dates: dates.trim(), status: 'stale' }
  }

  const radio = end.toUpperCase() as Side
  const page = sideFor(now)
  return radio === page ? { side: page, status: 'agrees' } : { page, radio, status: 'disagrees' }
}

export function noticeExcerpt(html: string): string {
  const text = pageText(html)
  const mention = text.search(/dumpster/i)
  if (mention === -1) return 'The page never mentions dumpsters.'
  return text.slice(Math.max(0, mention - excerptBefore), mention + excerptAfter).trim()
}

function pageText(html: string): string {
  return html
    .replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
}
