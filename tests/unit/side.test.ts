import { describe, expect, it } from 'vitest'

import { sideFor } from '../../src/side'

describe('sideFor', () => {
  it('is WEST during the anchor week', () => {
    expect(sideFor(new Date('2026-12-02T12:00:00-05:00'))).toBe('WEST')
  })

  it('is EAST the week after the anchor week', () => {
    expect(sideFor(new Date('2026-12-09T12:00:00-05:00'))).toBe('EAST')
  })

  it('stays WEST until Sunday 23:59 Eastern', () => {
    expect(sideFor(new Date('2026-12-06T23:59:59-05:00'))).toBe('WEST')
  })

  it('flips to EAST at Monday 00:00 Eastern', () => {
    expect(sideFor(new Date('2026-12-07T00:00:00-05:00'))).toBe('EAST')
  })

  it('flips at Monday 00:00 Eastern after clocks spring forward', () => {
    expect(sideFor(new Date('2027-03-14T23:59:59-04:00'))).toBe('WEST')
    expect(sideFor(new Date('2027-03-15T00:00:00-04:00'))).toBe('EAST')
  })

  it('flips at Monday 00:00 Eastern after clocks fall back', () => {
    expect(sideFor(new Date('2027-11-07T23:59:59-05:00'))).toBe('WEST')
    expect(sideFor(new Date('2027-11-08T00:00:00-05:00'))).toBe('EAST')
  })

  it('keeps alternating across ISO week 53 into week 1', () => {
    expect(sideFor(new Date('2026-12-28T12:00:00-05:00'))).toBe('WEST')
    expect(sideFor(new Date('2027-01-04T12:00:00-05:00'))).toBe('EAST')
  })

  it('alternates backwards before the anchor week', () => {
    expect(sideFor(new Date('2026-11-29T23:59:59-05:00'))).toBe('EAST')
    expect(sideFor(new Date('2026-11-16T12:00:00-05:00'))).toBe('WEST')
  })
})
