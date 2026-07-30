import Image from 'next/image'

import { toImageSrc } from '@/lib/image'
import type { Media } from '@/payload-types'

/**
 * Renders a Payload upload through next/image with the generated sizes (§7).
 * Accepts the possibly-unpopulated relation value; if it's just an ID (depth
 * too shallow) or has no URL yet, it renders nothing rather than crashing.
 */
export function MediaImage({
  media,
  sizes = '100vw',
  className,
  priority,
}: {
  media: number | Media | null | undefined
  sizes?: string
  className?: string
  priority?: boolean
}) {
  if (!media || typeof media === 'number' || !media.url) return null

  // Fall back to the full-size render dimensions; intrinsic values keep CLS at 0.
  const width = media.width ?? 1600
  const height = media.height ?? 900

  return (
    <Image
      src={toImageSrc(media.url)}
      alt={media.alt}
      width={width}
      height={height}
      sizes={sizes}
      className={className}
      priority={priority}
    />
  )
}
