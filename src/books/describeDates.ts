import type { Book } from './types.ts'

// Dates have no time, so they are read as UTC: show them as UTC too, or they'd be a day early
const readable = (date: string): string =>
  new Date(date).toLocaleDateString('en-CA', { dateStyle: 'long', timeZone: 'UTC' })

/** A book's dates and status in words ('' for one in progress with no start date). */
export const describeDates = ({ started, finished, status }: Pick<Book, 'started' | 'finished' | 'status'>): string => {
  const parts: string[] = []
  if (started) parts.push(`started ${readable(started)}`)
  if (finished) parts.push(`${status === 'dnf' ? 'stopped' : 'finished'} ${readable(finished)}`)
  if (status === 'dnf') parts.push('did not finish')
  const text = parts.join(', ')
  return text.charAt(0).toUpperCase() + text.slice(1)
}
