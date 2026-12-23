import { filterQuery } from './filterQuery.ts'
import { tagsOff } from './tagsOff.ts'

/**
 * Wire up the topic filter on /books/: one toggle per topic, and a book shows unless one of its topics is off. The
 * choice is kept in the address, so a link can share it. Every book is in the page's HTML: without JavaScript the
 * filter stays hidden and all of them show.
 */
export const initBookFilter = (filter: HTMLElement): void => {
  const hiddenByDefault = (filter.dataset['hiddenByDefault'] ?? '').split(',').filter(Boolean)
  const buttons = [...filter.querySelectorAll<HTMLButtonElement>('[data-tag]')]
  const books = [...document.querySelectorAll<HTMLElement>('li[data-tags]')]
  const status = filter.querySelector('[role=status]')
  const off = tagsOff(hiddenByDefault, new URLSearchParams(location.search))

  const apply = (): void => {
    for (const button of buttons) button.ariaPressed = String(!off.has(button.dataset['tag'] ?? ''))
    for (const book of books) book.hidden = (book.dataset['tags'] ?? '').split(',').some((tag) => off.has(tag))
    // A year with every book hidden hides its heading too
    for (const section of document.querySelectorAll<HTMLElement>('section[data-books]')) {
      section.hidden = !section.querySelector('li[data-tags]:not([hidden])')
    }
    const hidden = books.filter((book) => book.hidden).length
    if (status) {
      status.textContent = hidden
        ? `Showing ${books.length - hidden} of ${books.length} books. ${hidden} hidden by topic: ${[...off].sort().join(', ')}.`
        : `Showing all ${books.length} books.`
    }
  }

  for (const button of buttons) {
    button.addEventListener('click', () => {
      const tag = button.dataset['tag'] ?? ''
      if (!off.delete(tag)) off.add(tag)
      history.replaceState(null, '', `${location.pathname}${filterQuery(hiddenByDefault, off)}${location.hash}`)
      apply()
    })
  }
  filter.hidden = false
  apply()
}
