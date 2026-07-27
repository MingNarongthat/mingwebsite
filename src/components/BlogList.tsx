'use client'

import { useMemo, useState } from 'react'

import { PostCard } from '@/components/cards/PostCard'
import { EmptyState } from '@/components/EmptyState'
import { Reveal } from '@/components/Reveal'
import type { Post } from '@/payload-types'

/**
 * Client-side search over title/excerpt (§7). Runs on top of the server's tag
 * filter — the parent passes posts already narrowed by tag. With no query the
 * first post is featured full-width; while searching, results are a plain grid.
 */
export function BlogList({ posts }: { posts: Post[] }) {
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return posts
    return posts.filter((p) =>
      [p.title, p.excerpt].filter(Boolean).join(' ').toLowerCase().includes(q),
    )
  }, [posts, query])

  const searching = query.trim().length > 0
  const [featured, ...rest] = filtered

  return (
    <div className="flex flex-col gap-8">
      <div className="relative max-w-md">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search posts…"
          aria-label="Search posts by title or excerpt"
          className="w-full rounded-md border border-border bg-bg px-3 py-2 pl-9 text-sm text-fg focus-visible:border-accent"
        />
        <svg
          className="pointer-events-none absolute top-2.5 left-2.5 text-muted"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m21 21-4.3-4.3" />
        </svg>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          message={searching ? `No posts match “${query}”.` : 'No posts published yet.'}
        />
      ) : searching ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post, i) => (
            <Reveal key={post.id} delay={i * 60} className="h-full">
              <PostCard post={post} />
            </Reveal>
          ))}
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          {featured && (
            <Reveal>
              <PostCard post={featured} featured />
            </Reveal>
          )}
          {rest.length > 0 && (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {rest.map((post, i) => (
                <Reveal key={post.id} delay={i * 60} className="h-full">
                  <PostCard post={post} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
