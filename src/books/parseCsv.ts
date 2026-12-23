/** Parse CSV text (RFC 4180: quoted fields, "" for a quote, commas and line breaks inside quotes). */
export const parseCsv = (text: string): string[][] => {
  const source = text.replace(/^\uFEFF/, '')
  const rows: string[][] = []
  let row: string[] = []
  let field = ''
  let quoted = false
  for (let index = 0; index < source.length; index++) {
    const character = source.charAt(index)
    const next = source.charAt(index + 1)
    if (quoted) {
      if (character === '"' && next === '"') {
        field += '"'
        index++
      } else if (character === '"') {
        quoted = false
      } else {
        field += character
      }
    } else if (character === '"') {
      quoted = true
    } else if (character === ',') {
      row.push(field)
      field = ''
    } else if (character === '\n' || character === '\r') {
      if (character === '\r' && next === '\n') index++
      rows.push([...row, field])
      row = []
      field = ''
    } else {
      field += character
    }
  }
  if (field || row.length) rows.push([...row, field])
  return rows
}
