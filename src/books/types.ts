export type BookStatus = 'finished' | 'dnf' | 'reading'

/** A book as stored in src/content/books.json. */
export interface Book {
  /** From the title; also the book's anchor on /books/. */
  id: string
  title: string
  author: string
  /** Dates are YYYY-MM-DD. */
  started: string | null
  finished: string | null
  status: BookStatus
  notes: string | null
  /** book, ebook, audiobook, ecomic... */
  format: string | null
  tags: string[]
}

/** Fixes for what comes out of the sheet, applied on every import (corrections.json). */
export interface Corrections {
  /** A tag as typed, and the tag (or tags) meant. */
  tags: Record<string, string | string[]>
  /** Tags to add to a book, by its title. */
  books: Record<string, string[]>
}
