import type { Metadata } from 'next'

export const SERVER_URL = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'

/**
 * Shared metadata builder. M4 extends this with per-page Open Graph, Twitter
 * cards and JSON-LD sourced from the `SiteSettings` global.
 */
export function buildMetadata({
  title,
  description,
  path = '/',
}: {
  title: string
  description?: string
  path?: string
}): Metadata {
  const url = new URL(path, SERVER_URL).toString()

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: 'website' },
  }
}
