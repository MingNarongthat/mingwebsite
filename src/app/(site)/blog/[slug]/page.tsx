import type { Metadata } from 'next'
import { draftMode } from 'next/headers'
import { notFound } from 'next/navigation'

import { BackToTop } from '@/components/BackToTop'
import { BlockRenderer } from '@/components/BlockRenderer'
import { MediaImage } from '@/components/blocks/MediaImage'
import { TagChips } from '@/components/Chip'
import { Container } from '@/components/Container'
import { JsonLd } from '@/components/JsonLd'
import { ReadingProgress } from '@/components/ReadingProgress'
import { getPostBySlug, publishedSlugs } from '@/lib/cms'
import { formatDate } from '@/lib/format'
import { blogPostingJsonLd } from '@/lib/jsonld'
import { buildMetadata } from '@/lib/seo'

export const revalidate = 60
export const dynamicParams = true

export async function generateStaticParams() {
  return (await publishedSlugs('posts')).map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) return {}
  return buildMetadata({
    title: post.seo?.metaTitle ?? post.title,
    description: post.seo?.metaDescription ?? post.excerpt ?? undefined,
    path: `/blog/${post.slug}`,
  })
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const { isEnabled: isDraft } = await draftMode()
  const post = await getPostBySlug(slug, isDraft)
  if (!post) notFound()

  const authorName = post.author && typeof post.author === 'object' ? post.author.name : undefined

  return (
    <article>
      <ReadingProgress />
      <BackToTop />
      <JsonLd data={blogPostingJsonLd(post)} />
      <Container width="article" className="py-12">
        <header className="flex flex-col gap-4">
          <TagChips tags={post.tags} />
          <h1 className="text-4xl font-bold tracking-tight text-balance md:text-5xl">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
            {authorName && <span>{authorName}</span>}
            {post.publishedAt && (
              <time dateTime={post.publishedAt}>· {formatDate(post.publishedAt)}</time>
            )}
            {post.readingTime ? <span>· {post.readingTime} min read</span> : null}
          </div>
        </header>
      </Container>

      {post.coverImage && (
        <Container width="article" className="pb-8">
          <MediaImage
            media={post.coverImage}
            sizes="(min-width: 720px) 720px, 100vw"
            priority
            className="h-auto w-full rounded-lg"
          />
        </Container>
      )}

      <Container width="article" className="pb-16">
        <BlockRenderer blocks={post.content} />
      </Container>
    </article>
  )
}
