import assert from 'node:assert/strict'
import test from 'node:test'
import { slugify } from './slugify.ts'

test('slugify drops accents and punctuation, and spells out &', () => {
  assert.equal(slugify("It's Not Hystéria: Data & You!"), 'it-s-not-hysteria-data-and-you')
})
