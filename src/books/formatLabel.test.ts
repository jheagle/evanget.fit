import assert from 'node:assert/strict'
import test from 'node:test'
import { formatLabel } from './formatLabel.ts'

test('known formats have their own spelling, others get a capital', () => {
  assert.deepEqual(['audiobook', 'ecomic', 'e-book', 'graphic novel'].map(formatLabel), ['Audiobook', 'E-comic', 'Ebook', 'Graphic novel'])
})
