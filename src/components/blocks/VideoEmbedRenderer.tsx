import type { VideoEmbedBlock } from '@/payload-types'

/**
 * Converts a YouTube/Vimeo watch URL into a privacy-friendly embed URL
 * (youtube-nocookie, no Vimeo tracking). Returns null for anything we don't
 * recognise, so the renderer can degrade to a plain link.
 */
function toEmbedUrl(raw: string): string | null {
  let url: URL
  try {
    url = new URL(raw)
  } catch {
    return null
  }
  const host = url.hostname.replace(/^www\./, '')

  if (host === 'youtube.com' || host === 'm.youtube.com') {
    const id = url.searchParams.get('v')
    return id ? `https://www.youtube-nocookie.com/embed/${id}` : null
  }
  if (host === 'youtu.be') {
    const id = url.pathname.slice(1)
    return id ? `https://www.youtube-nocookie.com/embed/${id}` : null
  }
  if (host === 'vimeo.com') {
    const id = url.pathname.split('/').filter(Boolean)[0]
    return id ? `https://player.vimeo.com/video/${id}?dnt=1` : null
  }
  return null
}

export function VideoEmbedRenderer({ block }: { block: VideoEmbedBlock }) {
  const embed = toEmbedUrl(block.url)

  if (!embed) {
    return (
      <a href={block.url} className="text-(--color-accent) underline" rel="noreferrer">
        {block.caption ?? block.url}
      </a>
    )
  }

  return (
    <figure>
      <div className="relative aspect-video overflow-hidden rounded-lg">
        <iframe
          src={embed}
          title={block.caption ?? 'Embedded video'}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          loading="lazy"
          className="absolute inset-0 h-full w-full border-0"
        />
      </div>
      {block.caption && (
        <figcaption className="mt-2 text-center text-sm text-(--color-muted)">
          {block.caption}
        </figcaption>
      )}
    </figure>
  )
}
