import { describe, expect, it } from 'vitest'
import { getCountdownParts, getUpcomingNewYearTarget } from '../countdown'
import { buildShareUrl, parseGreetingParams } from '../cardParams'

describe('countdown helpers', () => {
  it('targets upcoming January 1 from December 2026', () => {
    const dec = new Date(2026, 11, 7, 14, 0, 0)
    const target = getUpcomingNewYearTarget(dec)
    expect(target.year).toBe(2027)
    expect(target.isNewYearDay).toBe(false)

    const parts = getCountdownParts(dec, target.targetDate)
    expect(parts.isMidnight).toBe(false)
    expect(parts.days).toBeGreaterThan(20)
  })

  it('recognizes January 1 as New Year Day celebration', () => {
    const janFirst = new Date(2027, 0, 1, 10, 0, 0)
    const target = getUpcomingNewYearTarget(janFirst)
    expect(target.year).toBe(2027)
    expect(target.isNewYearDay).toBe(true)
  })
})

describe('greeting URL params', () => {
  it('round-trips personalized card parameters cleanly', () => {
    const url = buildShareUrl('https://example.com/card', {
      to: 'Maya',
      from: 'Alex',
      msg: 'Wishing you bright days ahead',
      mood: 'sky-lanterns',
    })
    const search = url.slice(url.indexOf('?'))
    const parsed = parseGreetingParams(search)

    expect(parsed.hasCustomParams).toBe(true)
    expect(parsed.to).toBe('Maya')
    expect(parsed.from).toBe('Alex')
    expect(parsed.msg).toBe('Wishing you bright days ahead')
    expect(parsed.mood).toBe('sky-lanterns')
  })

  it('falls back safely when mood is invalid or params are empty', () => {
    const parsed = parseGreetingParams('?mood=invalid-theme')
    expect(parsed.mood).toBe('midnight-gold')
    expect(parsed.hasCustomParams).toBe(false)
  })
})
