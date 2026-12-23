import type { Book } from './types.ts'

/** How many single-letter edits turn one word into the other (Levenshtein distance). */
const editDistance = (a: string, b: string): number => {
  let previous = Array.from({ length: b.length + 1 }, (_, index) => index)
  for (let i = 1; i <= a.length; i++) {
    const current = [i]
    for (let j = 1; j <= b.length; j++) {
      const replaced = (previous[j - 1] ?? 0) + (a[i - 1] === b[j - 1] ? 0 : 1)
      current.push(Math.min((previous[j] ?? 0) + 1, (current[j - 1] ?? 0) + 1, replaced))
    }
    previous = current
  }
  return previous[b.length] ?? 0
}

/**
 * Tags that look like typos of another: one letter apart, or two for tags of 8 letters or more. Tags under 5 letters
 * are left alone (sex and set are different words). Each pair names the rarer tag first, as the likely typo.
 */
export const similarTags = (books: Array<Pick<Book, 'tags'>>): Array<[string, string]> => {
  const counts = new Map<string, number>()
  for (const tag of books.flatMap((book) => book.tags)) counts.set(tag, (counts.get(tag) ?? 0) + 1)
  const tags = [...counts].sort(([a], [b]) => (a < b ? -1 : 1))
  return tags.flatMap(([a, countA], index) =>
    tags.slice(index + 1).flatMap(([b, countB]): Array<[string, string]> => {
      const shorter = Math.min(a.length, b.length)
      const limit = shorter < 5 ? 0 : shorter < 8 ? 1 : 2
      if (!limit || editDistance(a, b) > limit) return []
      return [countA <= countB ? [a, b] : [b, a]]
    })
  )
}
