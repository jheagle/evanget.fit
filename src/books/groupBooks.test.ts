import assert from 'node:assert/strict'
import test from 'node:test'
import { groupBooks } from './groupBooks.ts'
import type { BookStatus } from './types.ts'

const book = (title: string, status: BookStatus, started: string | null, finished: string | null) => ({ title, status, started, finished })

test('in progress first, then years newest first (by finish, else start), then undated', () => {
  const sections = groupBooks([
    book('Finished in 2025', 'finished', null, '2025-03-20'),
    book('Undated', 'dnf', null, null),
    book('Over new year', 'finished', '2025-12-28', '2026-01-02'),
    book('Stopped', 'dnf', '2026-08-09', null),
    book('Reading', 'reading', '2026-11-05', null),
    book('Reading, no date', 'reading', null, null)
  ])
  assert.deepEqual(sections.map(({ heading, books }) => [heading, books.map(({ title }) => title)]), [
    ['In progress', ['Reading', 'Reading, no date']],
    ['2026', ['Stopped', 'Over new year']],
    ['2025', ['Finished in 2025']],
    ['Undated', ['Undated']]
  ])
})
