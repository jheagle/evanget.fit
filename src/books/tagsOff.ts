/** Which topics are off: the ones hidden by default, changed by the address (?show= and ?hide=). */
export const tagsOff = (hiddenByDefault: string[], params: URLSearchParams): Set<string> => {
  const list = (name: string): string[] =>
    (params.get(name) ?? '')
      .split(',')
      .map((tag) => tag.trim())
      .filter(Boolean)
  const shown = list('show')
  return new Set([...hiddenByDefault.filter((tag) => !shown.includes(tag)), ...list('hide')])
}
