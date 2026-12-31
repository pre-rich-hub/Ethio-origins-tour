/** One clean line of at most `limit` characters, cut at a sentence or word. */
export function searchDescription(text: string, limit = 158) {
  const clean = text.replace(/\s+/g, ' ').trim().replace(/^tour overview:?\s+/i, '')
  const line = clean.charAt(0).toUpperCase() + clean.slice(1)
  if (line.length <= limit) return line

  const cut = line.slice(0, limit)
  const sentenceEnd = cut.lastIndexOf('. ')
  if (sentenceEnd > 90) return cut.slice(0, sentenceEnd + 1)

  return `${cut.slice(0, cut.lastIndexOf(' ', limit - 1)).replace(/[\s,;:–-]+$/, '')}…`
}
