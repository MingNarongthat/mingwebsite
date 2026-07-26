import Link from 'next/link'

import { MediaImage } from '@/components/blocks/MediaImage'
import { CoverFallback } from '@/components/CoverFallback'
import { TagChips } from '@/components/Chip'
import { formatDate } from '@/lib/format'
import type { Post } from '@/payload-types'

export function PostCard({ post, featured = false }: { post: Post; featured?: boolean }) {
  const hasCover = typeof post.coverImage === 'object' && post.coverImage
  return (
    <Link
      href={`/blog/${post.slug}`}
      className={`group flex h-full overflow-hidden rounded-lg border border-border bg-surface transition-all duration-200 ease-[cubic-bezier(0.2,0.8,0.2,1)] hover:-translate-y-1 hover:border-accent hover:shadow-lg ${
        featured ? 'flex-col md:flex-row' : 'flex-col'
      }`}
    >
      <div
        className={`overflow-hidden bg-surface-2 ${featured ? 'md:w-1/2' : 'aspect-video'} ${!hasCover && featured ? 'min-h-52' : ''}`}
      >
        {hasCover ? (
          <MediaImage
            media={post.coverImage}
            sizes={featured ? '(min-width: 768px) 50vw, 100vw' : '(min-width: 1024px) 33vw, 100vw'}
            className="h-full w-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-[1.04]"
          />
        ) : (
          <CoverFallback
            label={post.title}
            className="h-full min-h-40 w-full transition-transform duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-[1.04]"
          />
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <TagChips tags={post.tags} />
        <h3
          className={`font-semibold text-fg transition-colors group-hover:text-accent ${featured ? 'text-2xl' : 'text-lg'}`}
        >
          {post.title}
        </h3>
        {post.excerpt && <p className="line-clamp-3 text-sm text-muted">{post.excerpt}</p>}
        <div className="mt-auto flex items-center gap-3 pt-2 text-xs text-muted">
          {post.publishedAt && (
            <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
          )}
          {post.readingTime ? <span>· {post.readingTime} min read</span> : null}
        </div>
      </div>
    </Link>
  )
}
