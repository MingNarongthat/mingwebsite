import type { MetadataRoute } from 'next'
import { SERVER_URL } from '@/lib/seo'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // §8: the admin panel and API must stay out of the index.
      disallow: ['/admin', '/api'],
    },
    sitemap: new URL('/sitemap.xml', SERVER_URL).toString(),
  }
}
