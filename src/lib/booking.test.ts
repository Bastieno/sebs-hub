import assert from 'node:assert/strict'
import { test } from 'node:test'
import { cheapest, cheapestDay, clock, hoursBetween } from './booking.ts'

test('clock and hours go past midnight', () => {
  assert.deepEqual([0, 9, 12, 20].map(clock), ['12am', '9am', '12pm', '8pm'])
  assert.deepEqual(hoursBetween(22, 2), [22, 23, 0, 1])
  assert.equal(hoursBetween(8, 8).length, 24)
})

test('one visit', () => {
  const day = (s: number, e: number) => {
    const { price, label } = cheapestDay(s, e)
    return [price, label]
  }
  assert.deepEqual(day(9, 11), [2000, '2 hours'])
  assert.deepEqual(day(8, 12), [3000, 'Morning pass'])
  assert.deepEqual(day(9, 12), [3000, 'Morning pass'])
  assert.deepEqual(day(20, 2), [5000, 'Night pass'])
  assert.deepEqual(day(8, 17), [7000, 'Morning and Afternoon passes'])
  assert.deepEqual(day(12, 18), [5000, 'Afternoon pass + 1 hour'])
  assert.deepEqual(day(8, 8), [15000, 'Morning, Afternoon and Night passes + 3 hours'])
})

test('several days', () => {
  const stay = (s: number, e: number, d: number) => {
    const { price, label } = cheapest(s, e, d)
    return [price, label]
  }
  assert.deepEqual(stay(8, 12, 2), [6000, 'Morning pass, 2 days'])
  assert.deepEqual(stay(18, 6, 3), [15000, '1 week'])
  assert.deepEqual(stay(8, 12, 8), [18000, '1 week + 1 day (Morning pass)'])
  assert.deepEqual(stay(8, 17, 15), [25000, '1 half month'])
  assert.deepEqual(stay(8, 17, 30), [40000, '1 month'])
})

test('never costs more than paying by the hour', () => {
  for (let s = 0; s < 24; s++)
    for (let e = 0; e < 24; e++)
      for (const d of [1, 5, 12, 30])
        assert.ok(cheapest(s, e, d).price <= hoursBetween(s, e).length * 1000 * d)
})
