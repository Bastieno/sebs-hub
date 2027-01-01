import assert from 'node:assert/strict'
import { test } from 'node:test'
import { homePage } from './schedule.ts'

// 4 January 2027 is a Monday.
const at = (day: number, time = '12:00') => new Date(`2027-01-${String(day).padStart(2, '0')}T${time}:00Z`)

test('one neon sign day gives six days of the power cut', () => {
  const week = [4, 5, 6, 7, 8, 9, 10].map((d) => homePage(at(d), ['Friday'], []))
  assert.deepEqual(week, ['/idea-1', '/idea-1', '/idea-1', '/idea-1', '/idea-2', '/idea-1', '/idea-1'])
})

test('the day changes at midnight in Nigeria, not in London', () => {
  assert.equal(homePage(at(7, '22:59'), ['Friday'], []), '/idea-1')
  assert.equal(homePage(at(7, '23:00'), ['Friday'], []), '/idea-2')
  assert.equal(homePage(at(8, '23:00'), ['Friday'], []), '/idea-1')
})

test('a single date turns the neon sign on for that day only', () => {
  assert.equal(homePage(at(5), [], ['2027-01-05']), '/idea-2')
  assert.equal(homePage(at(5), [], ['2027-1-5']), '/idea-2')
  assert.equal(homePage(at(6), [], ['2027-01-05']), '/idea-1')
})

test('with nothing listed, the power cut always shows', () => {
  assert.equal(homePage(at(8), [], []), '/idea-1')
})
