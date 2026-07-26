import type { Post } from '@/payload-types'

import { CalloutRenderer } from './blocks/CalloutRenderer'
import { CodeRenderer } from './blocks/CodeRenderer'
import { DividerRenderer } from './blocks/DividerRenderer'
import { ImageGalleryRenderer } from './blocks/ImageGalleryRenderer'
import { ImageRenderer } from './blocks/ImageRenderer'
import { QuoteRenderer } from './blocks/QuoteRenderer'
import { RichTextRenderer } from './blocks/RichTextRenderer'
import { VideoEmbedRenderer } from './blocks/VideoEmbedRenderer'

/** The union of every block the `content` field can hold. */
type ContentBlock = NonNullable<Post['content']>[number]

/**
 * Renders a single block by its `blockType`. `columns` is handled here so it can
 * recurse into its nested blocks without a circular import. Unknown types render
 * a dev-only notice and nothing in production, so a block added to the CMS ahead
 * of its renderer never crashes the page (§6 "fallback for unknown types").
 */
function renderBlock(block: ContentBlock, key: string) {
  switch (block.blockType) {
    case 'richText':
      return <RichTextRenderer key={key} block={block} />
    case 'image':
      return <ImageRenderer key={key} block={block} />
    case 'imageGallery':
      return <ImageGalleryRenderer key={key} block={block} />
    case 'code':
      return <CodeRenderer key={key} block={block} />
    case 'quote':
      return <QuoteRenderer key={key} block={block} />
    case 'videoEmbed':
      return <VideoEmbedRenderer key={key} block={block} />
    case 'callout':
      return <CalloutRenderer key={key} block={block} />
    case 'divider':
      return <DividerRenderer key={key} block={block} />
    case 'columns':
      return (
        <div
          key={key}
          className={`grid gap-6 ${block.columns.length >= 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}
        >
          {block.columns.map((column, ci) => (
            <div key={column.id ?? ci} className="flex flex-col gap-6">
              {(column.content ?? []).map((inner, ii) => renderBlock(inner, `${key}-${ci}-${ii}`))}
            </div>
          ))}
        </div>
      )
    default:
      // `block` is `never` here once every case is handled — this only runs for
      // a blockType the CMS knows but this build doesn't.
      if (process.env.NODE_ENV !== 'production') {
        const unknown = block as { blockType?: string }
        return (
          <div
            key={key}
            className="rounded border border-dashed border-(--color-border) p-3 text-sm text-(--color-muted)"
          >
            Unknown block type: {String(unknown.blockType)}
          </div>
        )
      }
      return null
  }
}

/** Iterates the ordered content array and renders each block (§6). */
export function BlockRenderer({ blocks }: { blocks?: ContentBlock[] | null }) {
  if (!blocks?.length) return null
  return (
    <div className="flex flex-col gap-6">
      {blocks.map((block, i) => renderBlock(block, block.id ?? String(i)))}
    </div>
  )
}
