import Link from 'next/link'

import { MediaImage } from '@/components/blocks/MediaImage'
import { TagChips } from '@/components/Chip'
import { formatDate } from '@/lib/format'
import type { Post } from '@/payload-types'

export function PostCard({ post, featured = false }: { post: Post; featured?: boolean }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className={`group flex overflow-hidden rounded-lg border border-border bg-surface transition-colors hover:border-accent ${
        featured ? 'flex-col md:flex-row' : 'flex-col'
      }`}
    >
      {post.coverImage && (
        <div className={`overflow-hidden bg-surface-2 ${featured ? 'md:w-1/2' : 'aspect-video'}`}>
          <MediaImage
            media={post.coverImage}
            sizes={featured ? '(min-width: 768px) 50vw, 100vw' : '(min-width: 1024px) 33vw, 100vw'}
            className="h-full w-full object-cover"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col gap-3 p-5">
        <TagChips tags={post.tags} />
        <h3 className={`font-semibold text-fg ${featured ? 'text-2xl' : 'text-lg'}`}>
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
