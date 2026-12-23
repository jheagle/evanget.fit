/** Formats that need more than a capital letter. */
const labels: Record<string, string> = { 'e-book': 'Ebook', ecomic: 'E-comic' }

/** A book's format as shown on the page. */
export const formatLabel = (format: string): string =>
  labels[format] ?? format.charAt(0).toUpperCase() + format.slice(1)
