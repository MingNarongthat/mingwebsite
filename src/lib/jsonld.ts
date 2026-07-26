import { SERVER_URL } from '@/lib/seo'
import type { Media, Post, Profile, Research } from '@/payload-types'

const abs = (path: string) => new URL(path, SERVER_URL).toString()
const mediaUrl = (m?: number | Media | null) =>
  m && typeof m === 'object' && m.url ? new URL(m.url, SERVER_URL).toString() : undefined

/** schema.org Person for the home page (§7). */
export function personJsonLd(profile: Profile) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.fullName,
    description: profile.headline ?? undefined,
    email: profile.email ?? undefined,
    image: mediaUrl(profile.avatar),
    url: SERVER_URL,
    sameAs: (profile.socialLinks ?? []).map((s) => s.url).filter(Boolean),
  }
}

/** schema.org BlogPosting for a post (§7). */
export function blogPostingJsonLd(post: Post) {
  const authorName =
    post.author && typeof post.author === 'object' ? (post.author.name ?? undefined) : undefined
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt ?? undefined,
    datePublished: post.publishedAt ?? undefined,
    dateModified: post.updatedAt,
    image: mediaUrl(post.coverImage),
    author: authorName ? { '@type': 'Person', name: authorName } : undefined,
    mainEntityOfPage: abs(`/blog/${post.slug}`),
  }
}

/** schema.org ScholarlyArticle for a research item (§7). */
export function scholarlyArticleJsonLd(item: Research) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ScholarlyArticle',
    headline: item.title,
    abstract: item.abstract ?? undefined,
    datePublished: item.publishedAt ?? undefined,
    author: (item.collaborators ?? []).map((c) => ({ '@type': 'Person', name: c.name })),
    mainEntityOfPage: abs(`/research/${item.slug}`),
  }
}
