/** The address's query for these topics: only what differs from the defaults, so '' when nothing does. */
export const filterQuery = (hiddenByDefault: string[], off: Set<string>): string => {
  const params = new URLSearchParams()
  const show = hiddenByDefault.filter((tag) => !off.has(tag))
  const hide = [...off].filter((tag) => !hiddenByDefault.includes(tag)).sort()
  if (show.length) params.set('show', show.join(','))
  if (hide.length) params.set('hide', hide.join(','))
  const text = params.toString().replaceAll('%2C', ',')
  return text ? `?${text}` : ''
}
