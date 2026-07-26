import type { Metadata } from 'next'
import { draftMode } from 'next/headers'
import { notFound } from 'next/navigation'

import { BlockRenderer } from '@/components/BlockRenderer'
import { MediaImage } from '@/components/blocks/MediaImage'
import { TagChips } from '@/components/Chip'
import { Container } from '@/components/Container'
import { getProjectBySlug, publishedSlugs } from '@/lib/cms'
import { buildMetadata } from '@/lib/seo'

export const revalidate = 60
export const dynamicParams = true

export async function generateStaticParams() {
  return (await publishedSlugs('projects')).map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const project = await getProjectBySlug(slug)
  if (!project) return {}
  return buildMetadata({
    title: project.title,
    description: project.summary ?? undefined,
    path: `/work/${project.slug}`,
  })
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const { isEnabled: isDraft } = await draftMode()
  const project = await getProjectBySlug(slug, isDraft)
  if (!project) notFound()

  const links = (project.links ?? []).filter((l) => l.label && l.url)

  return (
    <article>
      <Container width="article" className="py-12">
        <div className="flex flex-col gap-4">
          <TagChips tags={project.techStack} />
          <h1 className="text-4xl font-bold tracking-tight text-balance">{project.title}</h1>
          {project.summary && <p className="text-lg text-muted">{project.summary}</p>}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted">
            {project.role && <span>{project.role}</span>}
            {project.timeframe && <span>· {project.timeframe}</span>}
            {links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noreferrer noopener"
                className="font-medium text-accent hover:underline"
              >
                {link.label} ↗
              </a>
            ))}
          </div>
        </div>
      </Container>

      {project.coverImage && (
        <Container width="article" className="pb-8">
          <MediaImage
            media={project.coverImage}
            sizes="(min-width: 720px) 720px, 100vw"
            priority
            className="h-auto w-full rounded-lg"
          />
        </Container>
      )}

      <Container width="article" className="pb-16">
        <BlockRenderer blocks={project.content} />
      </Container>
    </article>
  )
}
