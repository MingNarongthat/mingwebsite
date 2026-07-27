import type { ImageGalleryBlock, Media } from '@/payload-types'
import { Gallery, type GalleryImage } from './Gallery'

/**
 * Server entry for the gallery block: resolves the uploaded media to plain,
 * serializable image data and hands it to the client <Gallery> (which owns the
 * responsive layout and the lightbox). Unpopulated relations are skipped.
 */
export function ImageGalleryRenderer({ block }: { block: ImageGalleryBlock }) {
  const images: GalleryImage[] = (block.images ?? [])
    .map((item) => item.image)
    .filter((m): m is Media => typeof m === 'object' && m !== null && Boolean(m.url))
    .map((m) => ({ url: m.url as string, alt: m.alt, width: m.width, height: m.height }))

  if (images.length === 0) return null

  return <Gallery images={images} layout={block.layout ?? 'grid'} caption={block.caption} />
}
