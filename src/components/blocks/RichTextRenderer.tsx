import { RichText } from '@payloadcms/richtext-lexical/react'

import type { RichTextBlock } from '@/payload-types'

/** Lexical rich text → prose typography (styles in globals.css `.prose`). */
export function RichTextRenderer({ block }: { block: RichTextBlock }) {
  return (
    <div className="prose">
      <RichText data={block.content} />
    </div>
  )
}
