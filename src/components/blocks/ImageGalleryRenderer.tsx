import type { ImageGalleryBlock } from '@/payload-types'
import { MediaImage } from './MediaImage'

/**
 * Grid and masonry are pure CSS; carousel is a horizontal scroll-snap strip.
 * The click-to-open lightbox is M5 polish (spec §10.5) — this renders the
 * accessible, no-JS baseline it will enhance.
 */
export function ImageGalleryRenderer({ block }: { block: ImageGalleryBlock }) {
  const layout = block.layout ?? 'grid'
  const images = block.images ?? []

  const containerClass =
    layout === 'carousel'
      ? 'flex snap-x snap-mandatory gap-4 overflow-x-auto'
      : layout === 'masonry'
        ? 'columns-2 gap-4 md:columns-3 [&>*]:mb-4'
        : 'grid grid-cols-2 gap-4 md:grid-cols-3'

  const itemClass = layout === 'carousel' ? 'w-72 shrink-0 snap-start' : ''

  return (
    <figure>
      <ul className={containerClass}>
        {images.map((item) => (
          <li key={item.id} className={itemClass}>
            <MediaImage
              media={item.image}
              sizes="(min-width: 768px) 33vw, 50vw"
              className="h-auto w-full rounded-lg"
            />
          </li>
        ))}
      </ul>
      {block.caption && (
        <figcaption className="mt-2 text-center text-sm text-(--color-muted)">
          {block.caption}
        </figcaption>
      )}
    </figure>
  )
}
