import type { ImageBlock } from '@/payload-types'
import { MediaImage } from './MediaImage'

// Render width per the editor's size choice; `sizes` matches so the browser
// downloads the right generated file.
const SIZE_CLASS: Record<NonNullable<ImageBlock['size']>, string> = {
  full: 'w-full',
  wide: 'mx-auto w-full max-w-4xl',
  inline: 'mx-auto w-full max-w-md',
}

const SIZES_ATTR: Record<NonNullable<ImageBlock['size']>, string> = {
  full: '100vw',
  wide: '(min-width: 56rem) 56rem, 100vw',
  inline: '(min-width: 28rem) 28rem, 100vw',
}

export function ImageRenderer({ block }: { block: ImageBlock }) {
  const size = block.size ?? 'full'
  return (
    <figure className={SIZE_CLASS[size]}>
      <MediaImage
        media={block.image}
        sizes={SIZES_ATTR[size]}
        className="h-auto w-full rounded-lg"
      />
      {block.caption && (
        <figcaption className="mt-2 text-center text-sm text-(--color-muted)">
          {block.caption}
        </figcaption>
      )}
    </figure>
  )
}
