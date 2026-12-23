import type { anchorWeek } from './anchor'

import { easternDay, isoDateFromEpochDay, mondayOf } from './eastern'
import { beforeOpenDays, holidayOnAnOpenDay } from './hours'
import { type Side, sideFor } from './side'

export type NoticeCheck =
  | { dates: string; status: 'stale' }
  | { page: Side; radio: Side; status: 'disagrees' }
  | { pageWarns: boolean; status: 'closed' }
  | { side: Side; status: 'agrees' }
  | { status: 'missing' }

const closure = /clean up dumpsters will be CLOSED this week/i
const excerptAfter = 200
const excerptBefore = 100

const notice =
  /clean up dumpsters will be open on the (EAST|WEST) END of Carter County this week\D{0,6}\(((\d{1,2})\/(\d{1,2})[^)]*)\)/i

export function checkNotice(html: string, now: Date): NoticeCheck {
  const text = pageText(html)
  const closedCheck: NoticeCheck | undefined = closure.test(text) ? { pageWarns: holidayOnAnOpenDay(now), status: 'closed' } : undefined
  const [, end, dates, month, day] = notice.exec(text) ?? []
  if (!end || !dates || !month || !day) return closedCheck ?? { status: 'missing' }

  const monday = mondayOf(easternDay(now))
  const daysThisWeek = Array.from({ length: 7 }, (_, offset) => isoDateFromEpochDay(monday + offset).slice(5))
  if (!daysThisWeek.includes(`${month.padStart(2, '0')}-${day.padStart(2, '0')}`)) {
    return closedCheck ?? { dates: dates.trim(), status: 'stale' }
  }

  const radio = end.toUpperCase() as Side
  const page = sideFor(now)
  return radio === page ? { side: page, status: 'agrees' } : { page, radio, status: 'disagrees' }
}

export function needsAttention(check: NoticeCheck, now: Date): boolean {
  if (check.status === 'agrees') return false
  if (check.status === 'closed' && check.pageWarns) return false
  if (check.status === 'disagrees') return true
  return !beforeOpenDays(now)
}

export function noticeExcerpt(html: string): string {
  const text = pageText(html)
  const mention = text.search(/dumpster/i)
  if (mention === -1) return 'The page never mentions dumpsters.'
  return text.slice(Math.max(0, mention - excerptBefore), mention + excerptAfter).trim()
}

export function proposedAnchor(check: NoticeCheck, now: Date): null | typeof anchorWeek {
  if (check.status !== 'disagrees') return null
  return { monday: isoDateFromEpochDay(mondayOf(easternDay(now))), side: check.radio }
}

function pageText(html: string): string {
  return html
    .replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
}
