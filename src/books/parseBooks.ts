import { parseCsv } from './parseCsv.ts'
import { slugify } from './slugify.ts'
import type { Book, Corrections } from './types.ts'

/** The tag that keeps a book off the site entirely. */
const privateTag = 'private'

/** Each field and the sheet headings it accepts (lower case, single spaces). */
const headings = {
  title: ['title'],
  author: ['author', 'authors', 'author(s)'],
  started: ['date', 'start', 'started', 'start date'],
  finished: ['finished', 'end', 'end date', 'finish'],
  notes: ['notes', 'note'],
  format: ['format', 'formats', 'medium', 'type'],
  tags: ['tags', 'tag', 'topics']
}
type Field = keyof typeof headings
const required: Field[] = ['title', 'author', 'started', 'finished']

const datePattern = /^\d{4}-\d{2}-\d{2}$/
const tidy = (text: string): string => text.trim().replace(/\s+/g, ' ')

/** Read the Finished cell: a date, DNF, "<date> DNF", or empty while still reading. */
const parseFinished = (value: string, line: number): Pick<Book, 'status' | 'finished'> => {
  if (!value) return { status: 'reading', finished: null }
  if (/^dnf$/i.test(value)) return { status: 'dnf', finished: null }
  const stopped = value.match(/^(\d{4}-\d{2}-\d{2})\s+dnf$/i)?.[1]
  if (stopped) return { status: 'dnf', finished: stopped }
  if (datePattern.test(value)) return { status: 'finished', finished: value }
  throw new Error(`Line ${line}: Finished should be a date (YYYY-MM-DD), DNF, "<date> DNF" or empty, not "${value}"`)
}

interface ParsedBooks {
  books: Book[]
  skippedPrivate: number
  /** Titles in the corrections that no book has (renamed in the sheet, say). */
  unmatchedCorrections: string[]
}

/** The reading list's CSV as books, with the corrections applied. Rows with no title (spacers) are skipped. */
export const parseBooks = (text: string, corrections: Corrections = { tags: {}, books: {} }): ParsedBooks => {
  const [headingRow = [], ...rows] = parseCsv(text)
  const names = headingRow.map((heading) => tidy(heading).toLowerCase())
  const columnOf = (field: Field): number => names.findIndex((name) => headings[field].includes(name))
  for (const field of required) {
    if (columnOf(field) < 0) throw new Error(`The CSV needs a ${field} column (headings found: ${names.join(', ')})`)
  }
  const cell = (row: string[], field: Field): string => (row[columnOf(field)] ?? '').trim()

  const addedTags = new Map(Object.entries(corrections.books).map(([title, tags]) => [tidy(title).toLowerCase(), tags]))
  const matched = new Set<string>()
  const ids = new Set<string>()
  const books: Book[] = []
  let skippedPrivate = 0

  rows.forEach((row, index) => {
    const line = index + 2
    const title = tidy(cell(row, 'title'))
    if (!title) return
    const key = title.toLowerCase()
    if (addedTags.has(key)) matched.add(key)
    const tags = [...cell(row, 'tags').split(','), ...(addedTags.get(key) ?? [])]
      .map((tag) => tag.trim().toLowerCase())
      .filter(Boolean)
      .flatMap((tag) => corrections.tags[tag] ?? tag)
    if (tags.includes(privateTag)) {
      skippedPrivate++
      return
    }
    const started = cell(row, 'started')
    if (started && !datePattern.test(started)) {
      throw new Error(`Line ${line}: the start date should be YYYY-MM-DD, not "${started}"`)
    }
    const author = tidy(cell(row, 'author'))
    const base = slugify(title) || 'book'
    const id = ids.has(base) ? `${base}-${slugify(author) || line}` : base
    ids.add(id)
    books.push({
      id,
      title,
      author,
      started: started || null,
      ...parseFinished(cell(row, 'finished'), line),
      notes: cell(row, 'notes') || null,
      format: cell(row, 'format').toLowerCase() || null,
      tags: [...new Set(tags)]
    })
  })

  const unmatchedCorrections = Object.keys(corrections.books).filter((title) => !matched.has(tidy(title).toLowerCase()))
  return { books, skippedPrivate, unmatchedCorrections }
}
