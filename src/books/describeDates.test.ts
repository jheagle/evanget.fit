import assert from 'node:assert/strict'
import test from 'node:test'
import { describeDates } from './describeDates.ts'

test('says what happened, and nothing with no dates', () => {
  const started = '2026-01-20'
  assert.equal(describeDates({ started, finished: '2026-02-01', status: 'finished' }), 'Started January 20, 2026, finished February 1, 2026')
  assert.equal(describeDates({ started, finished: null, status: 'dnf' }), 'Started January 20, 2026, did not finish')
  assert.equal(describeDates({ started, finished: '2026-01-21', status: 'dnf' }), 'Started January 20, 2026, stopped January 21, 2026, did not finish')
  assert.equal(describeDates({ started: null, finished: null, status: 'reading' }), '')
})
