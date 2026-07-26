/** Average adult reading speed; good enough for a "5 min read" label. */
const WORDS_PER_MINUTE = 200

/** Recursively pull every `text` string out of a Lexical editor value. */
const lexicalText = (node: unknown): string => {
  if (!node || typeof node !== 'object') return ''
  const n = node as Record<string, unknown>
  const here = typeof n.text === 'string' ? n.text : ''
  const kids = Array.isArray(n.children) ? n.children.map(lexicalText).join(' ') : ''
  const root = n.root ? lexicalText(n.root) : ''
  return [here, kids, root].filter(Boolean).join(' ')
}

/** Words contributed by a single content block, by its type. */
const blockText = (block: Record<string, unknown>): string => {
  switch (block.blockType) {
    case 'richText':
      return lexicalText(block.content)
    case 'callout':
      return lexicalText(block.body)
    case 'quote':
      return [block.quote, block.attribution].filter((v) => typeof v === 'string').join(' ')
    case 'code':
      return typeof block.code === 'string' ? block.code : ''
    case 'columns':
      return Array.isArray(block.columns)
        ? block.columns
            .flatMap((col) =>
              Array.isArray((col as Record<string, unknown>).content)
                ? ((col as Record<string, unknown>).content as Record<string, unknown>[])
                : [],
            )
            .map(blockText)
            .join(' ')
        : ''
    default:
      // image/gallery/video/divider carry no prose worth counting.
      return typeof block.caption === 'string' ? block.caption : ''
  }
}

/**
 * Estimated minutes to read a block-based body, rounded up, never below 1.
 * Accepts the raw `content` array from Posts/Projects/Research.
 */
export const computeReadingTime = (content: unknown): number => {
  if (!Array.isArray(content)) return 1
  const words = content
    .map((b) => blockText(b as Record<string, unknown>))
    .join(' ')
    .split(/\s+/)
    .filter(Boolean).length
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE))
}
