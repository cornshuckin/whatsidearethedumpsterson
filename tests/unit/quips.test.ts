import { describe, expect, it } from 'vitest'

import { quipFor, quips } from '../../src/quips'

describe('quipFor', () => {
  it('gives the anchor week the first quip and the next week the second', () => {
    expect(quipFor(new Date('2026-12-02T12:00:00-05:00'))).toBe('Bag it, tag it, drop it off.')
    expect(quipFor(new Date('2026-12-09T12:00:00-05:00'))).toBe('Your trunk called. It wants its space back.')
  })

  it('keeps one quip from Monday 00:00 to Sunday 23:59 Eastern', () => {
    expect(quipFor(new Date('2026-12-07T00:00:00-05:00'))).toBe(quipFor(new Date('2026-12-13T23:59:59-05:00')))
    expect(quipFor(new Date('2026-12-06T23:59:59-05:00'))).not.toBe(quipFor(new Date('2026-12-07T00:00:00-05:00')))
  })

  it('comes back to the first quip after thirty weeks', () => {
    expect(quipFor(new Date('2027-06-30T12:00:00-04:00'))).toBe('Bag it, tag it, drop it off.')
  })

  it('wraps to the last quip the week before the anchor', () => {
    expect(quipFor(new Date('2026-11-25T12:00:00-05:00'))).toBe('Trash talk is welcome here. Literally.')
  })
})

describe('quips', () => {
  it('holds the thirty quips the owner approved, each once', () => {
    expect(quips).toHaveLength(30)
    expect(new Set(quips).size).toBe(30)
  })
})
