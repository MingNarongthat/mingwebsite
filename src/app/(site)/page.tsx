import { RichText } from '@payloadcms/richtext-lexical/react'
import Link from 'next/link'

import { MediaImage } from '@/components/blocks/MediaImage'
import { Button } from '@/components/Button'
import { PostCard } from '@/components/cards/PostCard'
import { ProjectCard } from '@/components/cards/ProjectCard'
import { Container } from '@/components/Container'
import { CoverFallback } from '@/components/CoverFallback'
import { JsonLd } from '@/components/JsonLd'
import { Reveal } from '@/components/Reveal'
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
      <section className="relative overflow-hidden border-b border-border">
        <div className="hero-mesh pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="dot-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <Container className="relative grid gap-10 py-20 md:grid-cols-[1.4fr_1fr] md:items-center md:py-28">
          <div className="flex flex-col gap-6">
            {profile.availability && (
              <Reveal>
                <span className="badge-pill">
                  <span className="badge-dot" aria-hidden="true" />
                  {profile.availability}
                </span>
              </Reveal>
            )}
            {profile.headline && (
              <Reveal delay={60}>
                <SectionEyebrow>{profile.headline}</SectionEyebrow>
              </Reveal>
            )}
            <Reveal delay={120}>
              <h1 className="text-gradient text-[clamp(3.5rem,9vw,6rem)] leading-[1.05] pb-[0.08em] font-extrabold tracking-tight text-balance">
                {profile.fullName}
              </h1>
            </Reveal>
            {profile.bio && (
              <Reveal delay={180}>
                <div className="prose text-lg text-muted">
                  <RichText data={profile.bio} />
                </div>
              </Reveal>
            )}
            {ctas.length > 0 && (
              <Reveal delay={240}>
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
              </Reveal>
            )}
          </div>

          <Reveal delay={200} className="mx-auto w-full max-w-xs">
            <div className="relative">
              <div
                className="absolute -inset-4 rounded-full bg-gradient-to-tr from-accent/50 via-accent/15 to-transparent blur-3xl"
                aria-hidden="true"
              />
              {profile.avatar ? (
                <div className="relative rounded-full bg-gradient-to-br from-accent to-accent-soft p-1.5 shadow-lg">
                  <MediaImage
                    media={profile.avatar}
                    sizes="320px"
                    priority
                    className="aspect-square w-full rounded-full object-cover"
                  />
                </div>
              ) : (
                // No avatar uploaded yet: a decorative gradient orb with a
                // monogram keeps the hero balanced instead of leaving a gap.
                <div className="relative aspect-square w-full rounded-full bg-gradient-to-br from-accent to-accent-soft p-1.5 shadow-lg">
                  <CoverFallback
                    label={profile.fullName ?? ''}
                    className="h-full w-full rounded-full"
                  />
                </div>
              )}
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Quick stats */}
      {stats.length > 0 && (
        <section className="border-b border-border">
          <Container className="py-10">
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {stats.map((stat, i) => (
                <Reveal key={stat.id ?? i} delay={i * 70}>
                  <StatTile label={stat.label} value={stat.value} />
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Featured projects */}
      {featured.length > 0 && (
        <section>
          <Container className="py-16 md:py-20">
            <Reveal className="mb-8 flex items-end justify-between gap-4">
              <div className="flex flex-col gap-2">
                <SectionEyebrow>Selected work</SectionEyebrow>
                <h2 className="text-3xl font-semibold">Featured projects</h2>
              </div>
              <Link href="/work" className="link-underline text-sm font-medium text-accent">
                All work →
              </Link>
            </Reveal>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {featured.map((project, i) => (
                <Reveal key={project.id} delay={i * 80}>
                  <ProjectCard project={project} />
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Selected writing */}
      {posts.length > 0 && (
        <section className="border-t border-border">
          <Container className="py-16 md:py-20">
            <Reveal className="mb-8 flex items-end justify-between gap-4">
              <div className="flex flex-col gap-2">
                <SectionEyebrow>From the blog</SectionEyebrow>
                <h2 className="text-3xl font-semibold">Selected writing</h2>
              </div>
              <Link href="/blog" className="link-underline text-sm font-medium text-accent">
                All posts →
              </Link>
            </Reveal>
            <div className="grid gap-6 md:grid-cols-3">
              {posts.map((post, i) => (
                <Reveal key={post.id} delay={i * 80}>
                  <PostCard post={post} />
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* CTA band */}
      <section className="relative overflow-hidden border-t border-border bg-surface">
        <div
          className="hero-mesh pointer-events-none absolute inset-0 opacity-60"
          aria-hidden="true"
        />
        <Container className="relative flex flex-col items-center gap-4 py-20 text-center">
          <Reveal className="flex flex-col items-center gap-4">
            <h2 className="text-3xl font-semibold text-balance md:text-4xl">
              Let&rsquo;s build something.
            </h2>
            <p className="max-w-prose text-muted">
              Open to research collaborations and interesting engineering problems.
            </p>
            <Button href="/contact">Get in touch</Button>
          </Reveal>
        </Container>
      </section>
    </>
  )
}
