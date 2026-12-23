/**
 * Replace the reading list with a CSV export of Evan's Google Sheet, which is the source of truth:
 *
 *   npm run books:import -- path/to/books.csv
 *
 * Columns: Title, Author, Date (when reading began), Finished (a date, DNF, "<date> DNF", or empty while reading), and
 * optionally Notes, Format and Tags (comma-separated). Typos are fixed by src/books/corrections.json; the tag
 * `private` keeps a book off the site. Keep the CSV itself out of the repo, since it has the private ones too.
 * Each book needs a cover: src/images/books/<id>.webp, about 240px wide.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import corrections from '../src/books/corrections.json' with { type: 'json' }
import { parseBooks } from '../src/books/parseBooks.ts'
import { similarTags } from '../src/books/similarTags.ts'

const csv = process.argv[2]
if (!csv) throw new Error('Usage: npm run books:import -- path/to/books.csv')

const { books, skippedPrivate, unmatchedCorrections } = parseBooks(readFileSync(csv, 'utf8'), corrections)
const stored = books.map((book) => ({ ...book, cover: `../images/books/${book.id}.webp` }))
writeFileSync(new URL('../src/content/books.json', import.meta.url), `${JSON.stringify(stored, null, 2)}\n`)

console.log(`Imported ${books.length} books${skippedPrivate ? ` (${skippedPrivate} private, left out)` : ''}.`)
for (const { id } of books) {
  if (!existsSync(new URL(`../src/images/books/${id}.webp`, import.meta.url))) {
    console.warn(`No cover yet: add src/images/books/${id}.webp, or the build fails`)
  }
}
for (const title of unmatchedCorrections) console.warn(`corrections.json names "${title}", which isn't in the CSV (renamed?)`)
for (const [typo, tag] of similarTags(books)) console.warn(`Tag "${typo}" looks like "${tag}": fix it in corrections.json if it's a typo`)
