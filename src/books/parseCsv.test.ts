import assert from 'node:assert/strict'
import test from 'node:test'
import { parseCsv } from './parseCsv.ts'

test('parseCsv handles quotes, doubled quotes, commas and line breaks inside quotes, CRLF and a BOM', () => {
  assert.deepEqual(parseCsv('\uFEFFa,"b, c","say ""hi"""\r\n"two\nlines",,x'), [
    ['a', 'b, c', 'say "hi"'],
    ['two\nlines', '', 'x']
  ])
})
