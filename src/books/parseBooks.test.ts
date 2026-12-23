import assert from 'node:assert/strict'
import test from 'node:test'
import { parseBooks } from './parseBooks.ts'

// The sheet's export as it really comes out: a trailing space in a heading, quoted authors with commas, a spacer row,
// every kind of Finished cell, and a note with a comma in it
const csv = `Title ,Author,Date,Finished,Notes,Format,Tags
The Silk Roads,Peter Frankopan,2026-11-05,,,book,history
"Unlearning Shame","Devon Price, Phd",2026-09-13,2026-09-20,,Audiobook,psychology
The Communist Manifesto ,Karl Marx,2026-08-09,DNF,,,"politics, history"
All about love,Bell Hooks,2026-01-20,2026-01-21 DNF,"Did not finish, didn't like it",,
,,,,,,
Not For The Site,Anyone,2025-05-01,2025-05-02,,,private
The Last Wish,Andrzej Sapkowski,,2025-03-20,,,fantasy
Running is my Therapy,Scott Douglas,,,,,
`

test('reads every kind of row, and private books never leave the CSV', () => {
  const { books, skippedPrivate } = parseBooks(csv)
  assert.equal(skippedPrivate, 1)
  assert.deepEqual(books.map((book) => [book.id, book.status, book.started, book.finished]), [
    ['the-silk-roads', 'reading', '2026-11-05', null],
    ['unlearning-shame', 'finished', '2026-09-13', '2026-09-20'],
    ['the-communist-manifesto', 'dnf', '2026-08-09', null],
    ['all-about-love', 'dnf', '2026-01-20', '2026-01-21'],
    ['the-last-wish', 'finished', null, '2025-03-20'],
    ['running-is-my-therapy', 'reading', null, null]
  ])
  assert.equal(books[1]?.author, 'Devon Price, Phd')
  assert.equal(books[1]?.format, 'audiobook')
  assert.equal(books[2]?.title, 'The Communist Manifesto')
  assert.deepEqual(books[2]?.tags, ['politics', 'history'])
  assert.equal(books[3]?.notes, "Did not finish, didn't like it")
  assert.ok(!JSON.stringify(books).includes('Not For The Site'))
})

const refused: Array<[string, string, RegExp]> = [
  ['a missing column', 'Name,Author,Date,Finished\nX,Y,,', /needs a title column/],
  ['a bad start date', 'Title,Author,Date,Finished\nX,Y,5 Nov,', /Line 2: the start date should be YYYY-MM-DD/],
  ['a bad Finished cell', 'Title,Author,Date,Finished\nX,Y,,soon', /Line 2: Finished should be a date/]
]
for (const [name, text, message] of refused) {
  test(`refuses ${name}, saying where`, () => assert.throws(() => parseBooks(text), message))
}

test('two books with the same title get different ids', () => {
  const { books } = parseBooks('Title,Author,Date,Finished\nEmma,Jane Austen,,\nEmma,Someone Else,,')
  assert.deepEqual(books.map((book) => book.id), ['emma', 'emma-someone-else'])
})

test('corrections fix tags as typed, add tags by title, and name the titles no book has', () => {
  const corrections = {
    tags: { psyhology: 'psychology', 'philosophy.resiliance': ['philosophy', 'resilience'] },
    books: { 'a spicy one': ['nsfw'], 'Keep It Quiet': ['private'], 'Renamed In The Sheet': ['nsfw'] }
  }
  const text = 'Title,Author,Date,Finished,Tags\nA Spicy One,X,,,"Psyhology, psychology"\nDeep,Y,,,philosophy.resiliance\nKeep It Quiet,Z,,,\n'
  const { books, skippedPrivate, unmatchedCorrections } = parseBooks(text, corrections)
  assert.deepEqual(books.map((book) => [book.title, book.tags]), [
    ['A Spicy One', ['psychology', 'nsfw']],
    ['Deep', ['philosophy', 'resilience']]
  ])
  assert.equal(skippedPrivate, 1)
  assert.deepEqual(unmatchedCorrections, ['Renamed In The Sheet'])
})
