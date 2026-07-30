import type { MetadataRoute } from 'next'

import { publishedSlugs } from '@/lib/cms'
import { SERVER_URL } from '@/lib/seo'

// Lives at src/app/ (not inside the (site) route group): Next does not resolve
// metadata file conventions inside a route group — same reason robots.ts moved.
export const revalidate = 60

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const abs = (path: string) => new URL(path, SERVER_URL).toString()

  const staticRoutes = [
    '',
    '/work',
    '/research',
    '/credentials',
    '/blog',
    '/events',
    '/contact',
  ].map((path) => ({ url: abs(path || '/'), changeFrequency: 'weekly' as const, priority: 0.7 }))

  const [projects, research, posts] = await Promise.all([
    publishedSlugs('projects'),
    publishedSlugs('research'),
    publishedSlugs('posts'),
  ])

  const dynamicRoutes = [
    ...projects.map((slug) => abs(`/work/${slug}`)),
    ...research.map((slug) => abs(`/research/${slug}`)),
    ...posts.map((slug) => abs(`/blog/${slug}`)),
  ].map((url) => ({ url, changeFrequency: 'monthly' as const, priority: 0.6 }))

  return [...staticRoutes, ...dynamicRoutes]
}
