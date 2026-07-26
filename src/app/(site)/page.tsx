import { RichText } from '@payloadcms/richtext-lexical/react'
import Link from 'next/link'

import { MediaImage } from '@/components/blocks/MediaImage'
import { Button } from '@/components/Button'
import { ProjectCard } from '@/components/cards/ProjectCard'
import { PostCard } from '@/components/cards/PostCard'
import { Container } from '@/components/Container'
import { JsonLd } from '@/components/JsonLd'
import { SectionEyebrow } from '@/components/SectionEyebrow'
import { StatTile } from '@/components/StatTile'
import { getProfile, listPosts, listProjects } from '@/lib/cms'
import { personJsonLd } from '@/lib/jsonld'
import type { Project } from '@/payload-types'

export const revalidate = 60

export default async function HomePage() {
  const profile = await getProfile()

  // Prefer the curated relation; fall back to any `featured` projects.
  const curated = (profile.featuredProjects ?? []).filter(
    (p): p is Project => typeof p === 'object',
  )
  const featured = curated.length ? curated : await listProjects({ featured: true, limit: 3 })
  const posts = await listPosts({ limit: 3 })

  const ctas = (profile.ctaButtons ?? []).filter((c) => c.label && c.url)
  const stats = (profile.highlightStats ?? []).filter((s) => s.label && s.value)

  return (
    <>
      <JsonLd data={personJsonLd(profile)} />

      {/* Hero */}
      <section className="border-b border-border">
        <Container className="grid gap-10 py-16 md:grid-cols-[1.4fr_1fr] md:items-center md:py-24">
          <div className="flex flex-col gap-6">
            {profile.headline && <SectionEyebrow>{profile.headline}</SectionEyebrow>}
            <h1 className="text-5xl font-bold tracking-tight text-balance md:text-6xl">
              {profile.fullName}
            </h1>
            {profile.bio && (
              <div className="prose text-lg">
                <RichText data={profile.bio} />
              </div>
            )}
            {ctas.length > 0 && (
              <div className="flex flex-wrap gap-3">
                {ctas.map((cta, i) => (
                  <Button
                    key={cta.id ?? i}
                    href={cta.url}
                    variant={i === 0 ? 'primary' : 'secondary'}
                  >
                    {cta.label}
                  </Button>
                ))}
              </div>
            )}
          </div>

          {profile.avatar && (
            <div className="mx-auto w-full max-w-xs">
              <div className="rounded-full bg-gradient-to-br from-accent to-accent-soft p-1.5">
                <MediaImage
                  media={profile.avatar}
                  sizes="320px"
                  priority
                  className="aspect-square w-full rounded-full object-cover"
                />
              </div>
            </div>
          )}
        </Container>
      </section>

      {/* Quick stats */}
      {stats.length > 0 && (
        <section className="border-b border-border">
          <Container className="py-10">
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {stats.map((stat, i) => (
                <StatTile key={stat.id ?? i} label={stat.label} value={stat.value} />
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Featured projects */}
      {featured.length > 0 && (
        <section>
          <Container className="py-16">
            <div className="mb-8 flex items-end justify-between gap-4">
              <div className="flex flex-col gap-2">
                <SectionEyebrow>Selected work</SectionEyebrow>
                <h2 className="text-3xl font-semibold">Featured projects</h2>
              </div>
              <Link href="/work" className="text-sm font-medium text-accent hover:underline">
                All work →
              </Link>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {featured.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Selected writing */}
      {posts.length > 0 && (
        <section className="border-t border-border">
          <Container className="py-16">
            <div className="mb-8 flex items-end justify-between gap-4">
              <div className="flex flex-col gap-2">
                <SectionEyebrow>From the blog</SectionEyebrow>
                <h2 className="text-3xl font-semibold">Selected writing</h2>
              </div>
              <Link href="/blog" className="text-sm font-medium text-accent hover:underline">
                All posts →
              </Link>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* CTA band */}
      <section className="border-t border-border bg-surface">
        <Container className="flex flex-col items-center gap-4 py-16 text-center">
          <h2 className="text-3xl font-semibold">Let&rsquo;s build something.</h2>
          <p className="max-w-prose text-muted">
            Open to research collaborations and interesting engineering problems.
          </p>
          <Button href="/contact">Get in touch</Button>
        </Container>
      </section>
    </>
  )
}
