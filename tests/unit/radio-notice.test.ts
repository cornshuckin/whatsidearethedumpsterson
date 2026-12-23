import { describe, expect, it } from 'vitest'

import { checkNotice, needsAttention, noticeExcerpt, proposedAnchor } from '../../src/radio-notice'

const closedForChristmas = 'Carter County clean up dumpsters will be CLOSED this week due to Christmas'
const fridayOfTheNovember30Week = new Date('2026-12-04T12:00:00-05:00')
const mondayOfTheDecember28Week = new Date('2026-12-28T07:00:00-05:00')
const radioPage = (notice: string) => `<div class="et_pb_code_inner"><div class="scrolling-text">
  <div class="scrolling-inner">
    ${notice}
  </div>
</div>`
const wednesdayOfTheDecember21Week = new Date('2026-12-23T07:00:00-05:00')
const wednesdayOfTheNovember30Week = new Date('2026-12-02T07:00:00-05:00')

describe('checkNotice', () => {
  it('agrees when the radio names the side the page computes for this week', () => {
    const page = radioPage('Carter County clean up dumpsters will be open on the WEST END of Carter County this week m(12/2 - 12/4), 8:00 AM until 2:30 PM')
    expect(checkNotice(page, wednesdayOfTheNovember30Week)).toEqual({ side: 'WEST', status: 'agrees' })
    expect(checkNotice(page, fridayOfTheNovember30Week)).toEqual({ side: 'WEST', status: 'agrees' })
  })

  it('reports a disagreement when the radio names the other side', () => {
    const page = radioPage('Carter County clean up dumpsters will be open on the EAST END of Carter County this week (12/2 - 12/4), 8:00 AM until 2:30 PM')
    expect(checkNotice(page, wednesdayOfTheNovember30Week)).toEqual({ page: 'WEST', radio: 'EAST', status: 'disagrees' })
  })

  it('reports a stale notice when its dates are not in this week', () => {
    const page = radioPage('Carter County clean up dumpsters will be open on the EAST END of Carter County this week (11/25 - 11/27), 8:00 AM until 2:30 PM')
    expect(checkNotice(page, wednesdayOfTheNovember30Week)).toEqual({ dates: '11/25 - 11/27', status: 'stale' })
  })

  it('reads a notice whose date range has typos after the start date', () => {
    const page = radioPage('Carter County clean up dumpsters will be open on the EAST END of Carter County this week (12/9 -- 1`2/11), 8:00 AM until 2:30 PM')
    expect(checkNotice(page, new Date('2026-12-09T21:44:00-05:00'))).toEqual({ side: 'EAST', status: 'agrees' })
  })

  it('reports a stale notice with its dates as written', () => {
    const page = radioPage('Carter County clean up dumpsters will be open on the EAST END of Carter County this week (11/25 -- 1`1/27), 8:00 AM until 2:30 PM')
    expect(checkNotice(page, wednesdayOfTheNovember30Week)).toEqual({ dates: '11/25 -- 1`1/27', status: 'stale' })
  })

  it('reports a closure the page already warns about', () => {
    expect(checkNotice(radioPage(closedForChristmas), wednesdayOfTheDecember21Week)).toEqual({ pageWarns: true, status: 'closed' })
  })

  it('reads the side notice before a closure line on the same page', () => {
    const page = radioPage(`${closedForChristmas}. Carter County clean up dumpsters will be open on the EAST END of Carter County this week (12/2 - 12/4)`)
    expect(checkNotice(page, wednesdayOfTheNovember30Week)).toEqual({ page: 'WEST', radio: 'EAST', status: 'disagrees' })
  })

  it('reports a closure when the side notice beside it is from another week', () => {
    const page = radioPage(`${closedForChristmas}. Carter County clean up dumpsters will be open on the EAST END of Carter County this week (12/16 - 12/18)`)
    expect(checkNotice(page, wednesdayOfTheDecember21Week)).toEqual({ pageWarns: true, status: 'closed' })
  })

  it('reports a closure the page gives no warning for', () => {
    expect(checkNotice(radioPage(closedForChristmas), wednesdayOfTheNovember30Week)).toEqual({ pageWarns: false, status: 'closed' })
  })

  it('reports a missing notice when the page has none', () => {
    expect(checkNotice(radioPage('Saul Goodman & Associates: better call today'), wednesdayOfTheNovember30Week)).toEqual({ status: 'missing' })
  })

  it('reads a notice for the week that crosses New Year', () => {
    const page = radioPage('Carter County clean up dumpsters will be open on the WEST END of Carter County this week (12/30 - 1/1), 8:00 AM until 2:30 PM')
    expect(checkNotice(page, new Date('2026-12-30T07:00:00-05:00'))).toEqual({ side: 'WEST', status: 'agrees' })
    expect(checkNotice(page, new Date('2027-01-01T12:00:00-05:00'))).toEqual({ side: 'WEST', status: 'agrees' })
  })
})

describe('noticeExcerpt', () => {
  it('quotes the text around the first mention of dumpsters', () => {
    const page = radioPage('Carter County clean up dumpsters will be open on the WEST END of Carter County this weak (12/16 - 12/18), 8:00 AM until 2:30 PM')
    expect(noticeExcerpt(page)).toBe('Carter County clean up dumpsters will be open on the WEST END of Carter County this weak (12/16 - 12/18), 8:00 AM until 2:30 PM')
  })

  it('quotes at most 100 characters before the mention and 200 from it', () => {
    const before = 'Heisenberg'.repeat(20)
    const after = 'Pinkman'.repeat(40)
    const mention = 'dumpsters'
    expect(noticeExcerpt(radioPage(`${before}${mention}${after}`))).toBe(`${before.slice(-100)}${mention}${after.slice(0, 200 - mention.length)}`)
  })

  it('leaves out styles and scripts beside the notice', () => {
    const page = radioPage('<style>.scrolling-inner { color: #000; }</style>Clean up dumpsters are on the EAST END<script>heisenberg()</script> this week')
    expect(noticeExcerpt(page)).toBe('Clean up dumpsters are on the EAST END this week')
  })

  it('says so when the page never mentions dumpsters', () => {
    expect(noticeExcerpt(radioPage('Saul Goodman & Associates: better call today'))).toBe('The page never mentions dumpsters.')
  })
})

describe('needsAttention', () => {
  it('needs none when the radio agrees or announces a closure the page warns about', () => {
    expect(needsAttention({ side: 'EAST', status: 'agrees' }, wednesdayOfTheDecember21Week)).toBe(false)
    expect(needsAttention({ pageWarns: true, status: 'closed' }, wednesdayOfTheDecember21Week)).toBe(false)
    expect(needsAttention({ side: 'EAST', status: 'agrees' }, mondayOfTheDecember28Week)).toBe(false)
    expect(needsAttention({ pageWarns: true, status: 'closed' }, mondayOfTheDecember28Week)).toBe(false)
  })

  it('needs attention from Wednesday when the notice is wrong, old, missing or an unwarned closure', () => {
    expect(needsAttention({ page: 'WEST', radio: 'EAST', status: 'disagrees' }, wednesdayOfTheNovember30Week)).toBe(true)
    expect(needsAttention({ dates: '11/25 - 11/27', status: 'stale' }, wednesdayOfTheNovember30Week)).toBe(true)
    expect(needsAttention({ status: 'missing' }, wednesdayOfTheNovember30Week)).toBe(true)
    expect(needsAttention({ pageWarns: false, status: 'closed' }, wednesdayOfTheNovember30Week)).toBe(true)
  })

  it('waits until Wednesday unless this week\'s notice names the other side', () => {
    expect(needsAttention({ page: 'WEST', radio: 'EAST', status: 'disagrees' }, mondayOfTheDecember28Week)).toBe(true)
    expect(needsAttention({ dates: '12/23 - 12/25', status: 'stale' }, mondayOfTheDecember28Week)).toBe(false)
    expect(needsAttention({ status: 'missing' }, mondayOfTheDecember28Week)).toBe(false)
    expect(needsAttention({ pageWarns: false, status: 'closed' }, mondayOfTheDecember28Week)).toBe(false)
  })
})

describe('proposedAnchor', () => {
  it('moves the anchor to this week and the radio\'s side when the radio names the other side', () => {
    expect(proposedAnchor({ page: 'WEST', radio: 'EAST', status: 'disagrees' }, mondayOfTheDecember28Week)).toEqual({ monday: '2026-12-28', side: 'EAST' })
    expect(proposedAnchor({ page: 'EAST', radio: 'WEST', status: 'disagrees' }, wednesdayOfTheDecember21Week)).toEqual({ monday: '2026-12-21', side: 'WEST' })
  })

  it('proposes nothing for any other result', () => {
    expect(proposedAnchor({ side: 'EAST', status: 'agrees' }, mondayOfTheDecember28Week)).toBeNull()
    expect(proposedAnchor({ pageWarns: false, status: 'closed' }, mondayOfTheDecember28Week)).toBeNull()
    expect(proposedAnchor({ dates: '12/23 - 12/25', status: 'stale' }, mondayOfTheDecember28Week)).toBeNull()
    expect(proposedAnchor({ status: 'missing' }, mondayOfTheDecember28Week)).toBeNull()
  })
})
