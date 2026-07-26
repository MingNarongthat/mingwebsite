import type { Metadata } from 'next'

export const SERVER_URL = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'

/**
 * Shared metadata builder: canonical URL, Open Graph and Twitter cards for every
 * page (§7). Pass `image` (absolute or root-relative) for a custom OG image.
 */
export function buildMetadata({
  title,
  description,
  path = '/',
  image,
  type = 'website',
}: {
  title: string
  description?: string
  path?: string
  image?: string
  type?: 'website' | 'article'
}): Metadata {
  const url = new URL(path, SERVER_URL).toString()
  const images = image ? [new URL(image, SERVER_URL).toString()] : undefined

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type, images },
    twitter: {
      card: images ? 'summary_large_image' : 'summary',
      title,
      description,
      images,
    },
  }
}
