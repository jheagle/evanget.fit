import assert from 'node:assert/strict'
import test from 'node:test'
import { booksOnTopic } from './booksOnTopic.ts'

const plain = { tags: ['relationships', 'healing'] }
const poly = { tags: ['relationships', 'polyamory'] }
const explicit = { tags: ['sex', 'polyamory', 'nsfw'] }
const books = [plain, poly, explicit, { tags: ['history'] }]

test('leaves out books with a hidden topic, and says which', () => {
  assert.deepEqual(booksOnTopic(books, 'relationships'), { books: [plain], leftOut: 1, hiddenBy: ['polyamory'] })
})

test("a hidden topic's own page shows its books, but not those another topic hides", () => {
  assert.deepEqual(booksOnTopic(books, 'polyamory'), { books: [poly], leftOut: 1, hiddenBy: ['nsfw'] })
})

test('shows them all when there would be nothing else', () => {
  assert.deepEqual(booksOnTopic(books, 'sex'), { books: [explicit], leftOut: 0, hiddenBy: [] })
})
