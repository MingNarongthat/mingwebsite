import type { Metadata } from 'next'
import Link from 'next/link'

import { PostCard } from '@/components/cards/PostCard'
import { Container } from '@/components/Container'
import { EmptyState } from '@/components/EmptyState'
import { PageHeader } from '@/components/PageHeader'
import { Reveal } from '@/components/Reveal'
import { listPosts, listTags } from '@/lib/cms'
import { buildMetadata } from '@/lib/seo'

export const revalidate = 60

export const metadata: Metadata = buildMetadata({
  title: 'Blog',
  description: 'Writing on engineering, research and building.',
  path: '/blog',
})

// Full-text search over posts is M5; M4 ships the tag filter (server-side).
export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ tag?: string }>
}) {
  const { tag: activeTag } = await searchParams
  const tags = await listTags()
  const selected = tags.find((t) => t.slug === activeTag)
  const posts = await listPosts(selected ? { tagId: selected.id } : {})

  const [featured, ...rest] = posts

  return (
    <>
      <PageHeader
        eyebrow="Blog"
        title="Writing"
        intro="Notes on engineering, research and building."
      />

      <Container className="pt-12 pb-20 md:pt-16">
        {/* Tag filter */}
        {tags.length > 0 && (
          <nav aria-label="Filter by tag" className="mb-8 flex flex-wrap gap-2">
            <FilterChip href="/blog" active={!selected}>
              All
            </FilterChip>
            {tags.map((tag) => (
              <FilterChip
                key={tag.id}
                href={`/blog?tag=${tag.slug}`}
                active={selected?.id === tag.id}
              >
                {tag.name}
              </FilterChip>
            ))}
          </nav>
        )}

        {posts.length === 0 ? (
          <EmptyState
            message={selected ? 'No posts with this tag yet.' : 'No posts published yet.'}
          />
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
                  <Reveal key={post.id} delay={i * 70} className="h-full">
                    <PostCard post={post} />
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        )}
      </Container>
    </>
  )
}

function FilterChip({
  href,
  active,
  children,
}: {
  href: string
  active: boolean
  children: React.ReactNode
}) {
  return (
    <Link
      href={href}
      aria-current={active ? 'true' : undefined}
      className={`rounded-full border px-3 py-1 text-sm font-medium transition-colors ${
        active
          ? 'border-accent bg-accent-soft text-accent'
          : 'border-border text-muted hover:border-accent hover:text-fg'
      }`}
    >
      {children}
    </Link>
  )
}
