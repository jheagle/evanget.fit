import assert from 'node:assert/strict'
import test from 'node:test'
import { similarTags } from './similarTags.ts'

test('names likely typos, the rarer tag first, and leaves different short tags alone', () => {
  const books = 'psychology psychology pyschology lifestyle lifestyle lifestyles fiction fiction ficion data date sex set'
    .split(' ')
    .map((tag) => ({ tags: [tag] }))
  assert.deepEqual(similarTags(books), [
    ['ficion', 'fiction'],
    ['lifestyles', 'lifestyle'],
    ['pyschology', 'psychology']
  ])
})
