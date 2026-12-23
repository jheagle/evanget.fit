import type { Book } from './types.ts'

type Dated = Pick<Book, 'title' | 'started' | 'finished' | 'status'>

/** The date a book is filed under: when it was finished (or stopped), else when it was started. */
const sortDate = (book: Dated): string => book.finished ?? book.started ?? ''

/** The page's sections: what's in progress, then each year (newest first), then books with no dates. */
export const groupBooks = <T extends Dated>(books: T[]): Array<{ heading: string; books: T[] }> => {
  const sorted = [...books].sort((a, b) => sortDate(b).localeCompare(sortDate(a)) || a.title.localeCompare(b.title))
  const headingOf = (book: T): string =>
    book.status === 'reading' ? 'In progress' : sortDate(book).slice(0, 4) || 'Undated'
  const years = [...new Set(sorted.map(headingOf))].filter((heading) => /^\d/.test(heading))
  return ['In progress', ...years, 'Undated']
    .map((heading) => ({ heading, books: sorted.filter((book) => headingOf(book) === heading) }))
    .filter((section) => section.books.length)
}
