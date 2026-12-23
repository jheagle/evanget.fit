import { hiddenTopics } from './hiddenTopics.ts'
import type { Book } from './types.ts'

/**
 * The books for a topic's own page, how many were left out, and the hidden topics that did it. A page about a hidden topic shows
 * that topic's books, and one with nothing else to show shows them all: the visitor asked for it by name.
 */
export const booksOnTopic = <T extends Pick<Book, 'tags'>>(books: T[], topic: string): { books: T[]; leftOut: number; hiddenBy: string[] } => {
  const onTopic = books.filter((book) => book.tags.includes(topic))
  const hiding = (book: T): string[] => hiddenTopics.filter((tag) => tag !== topic && book.tags.includes(tag))
  const shown = onTopic.filter((book) => !hiding(book).length)
  if (!shown.length) return { books: onTopic, leftOut: 0, hiddenBy: [] }
  return { books: shown, leftOut: onTopic.length - shown.length, hiddenBy: [...new Set(onTopic.flatMap(hiding))].sort() }
}
