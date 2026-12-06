import { describe, expect, it } from 'vitest'

import { hoursFor } from '../../src/hours'

describe('hoursFor', () => {
  it.each([
    ['Monday', '2026-12-07T12:00:00-05:00', 'Opens Wednesday at 8 AM.'],
    ['Tuesday night', '2026-12-08T23:59:00-05:00', 'Opens Wednesday at 8 AM.'],
    ['Wednesday 7:59', '2026-12-09T07:59:00-05:00', 'Opens today at 8 AM.'],
    ['Wednesday 8:00', '2026-12-09T08:00:00-05:00', 'Open now until 2:30 PM.'],
    ['Wednesday 2:29 PM', '2026-12-09T14:29:00-05:00', 'Open now until 2:30 PM.'],
    ['Wednesday 2:30 PM', '2026-12-09T14:30:00-05:00', 'Opens tomorrow at 8 AM.'],
    ['Thursday 2:30 PM', '2026-12-10T14:30:00-05:00', 'Opens tomorrow at 8 AM.'],
    ['Friday 2:29 PM', '2026-12-11T14:29:00-05:00', 'Open now until 2:30 PM.'],
    ['Friday 2:30 PM', '2026-12-11T14:30:00-05:00', 'Done for this week. Next Wednesday they’re on the WEST side.'],
    ['Saturday', '2026-12-12T12:00:00-05:00', 'Done for this week. Next Wednesday they’re on the WEST side.'],
    ['Sunday 23:59', '2026-12-13T23:59:00-05:00', 'Done for this week. Next Wednesday they’re on the WEST side.'],
    ['a WEST week’s Saturday', '2026-12-19T12:00:00-05:00', 'Done for this week. Next Wednesday they’re on the EAST side.'],
    ['a summer Wednesday 7:59 EDT', '2027-06-30T07:59:00-04:00', 'Opens today at 8 AM.'],
    ['the Sunday night before clocks spring forward', '2027-03-07T23:30:00-05:00', 'Done for this week. Next Wednesday they’re on the WEST side.'],
  ])('on %s says the dumpsters’ hours', (_, instant, expected) => {
    expect(hoursFor(new Date(instant))).toBe(expected)
  })

  it('warns when a holiday falls on an open day this week', () => {
    expect(hoursFor(new Date('2026-12-23T10:00:00-05:00'))).toBe('Open now until 2:30 PM. May close for the holiday.')
    expect(hoursFor(new Date('2027-11-22T10:00:00-05:00'))).toBe('Opens Wednesday at 8 AM. May close for the holiday.')
  })

  it('does not warn when the holiday falls on a closed day', () => {
    expect(hoursFor(new Date('2027-06-30T10:00:00-04:00'))).toBe('Open now until 2:30 PM.')
    expect(hoursFor(new Date('2027-06-02T10:00:00-04:00'))).toBe('Open now until 2:30 PM.')
  })

  it('stops warning once the open days have passed', () => {
    expect(hoursFor(new Date('2026-12-26T10:00:00-05:00'))).toBe('Done for this week. Next Wednesday they’re on the WEST side.')
  })
})
