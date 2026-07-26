import type { Metadata } from 'next'
import { draftMode } from 'next/headers'
import { notFound } from 'next/navigation'

import { BlockRenderer } from '@/components/BlockRenderer'
import { MediaImage } from '@/components/blocks/MediaImage'
import { TagChips } from '@/components/Chip'
import { Container } from '@/components/Container'
import { JsonLd } from '@/components/JsonLd'
import { getResearchBySlug, publishedSlugs } from '@/lib/cms'
import { scholarlyArticleJsonLd } from '@/lib/jsonld'
import { buildMetadata } from '@/lib/seo'
import type { Media } from '@/payload-types'

export const revalidate = 60
export const dynamicParams = true

export async function generateStaticParams() {
  return (await publishedSlugs('research')).map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const item = await getResearchBySlug(slug)
  if (!item) return {}
  return buildMetadata({
    title: item.title,
    description: item.abstract ?? item.summary ?? undefined,
    path: `/research/${item.slug}`,
  })
}

export default async function ResearchDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const { isEnabled: isDraft } = await draftMode()
  const item = await getResearchBySlug(slug, isDraft)
  if (!item) notFound()

  const pdf = typeof item.paperPdf === 'object' ? (item.paperPdf as Media) : null
  const externalLinks = (item.externalLinks ?? []).filter((l) => l.label && l.url)
  const collaborators = (item.collaborators ?? []).map((c) => c.name).filter(Boolean)

  return (
    <article>
      <JsonLd data={scholarlyArticleJsonLd(item)} />
      <Container width="article" className="py-12">
        <div className="flex flex-col gap-4">
          <TagChips tags={item.researchArea} />
          <h1 className="text-4xl font-bold tracking-tight text-balance">{item.title}</h1>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
            {item.institution && <span>{item.institution}</span>}
            {collaborators.length > 0 && <span>· {collaborators.join(', ')}</span>}
          </div>
          {item.abstract && (
            <div className="rounded-lg border border-border bg-surface p-5">
              <h2 className="eyebrow mb-2">Abstract</h2>
              <p className="text-muted">{item.abstract}</p>
            </div>
          )}
          <div className="flex flex-wrap gap-4 text-sm">
            {pdf?.url && (
              <a
                href={pdf.url}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-accent hover:underline"
              >
                Read paper (PDF) ↗
              </a>
            )}
            {externalLinks.map((link) => (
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

      {item.coverImage && (
        <Container width="article" className="pb-8">
          <MediaImage
            media={item.coverImage}
            sizes="(min-width: 720px) 720px, 100vw"
            className="h-auto w-full rounded-lg"
          />
        </Container>
      )}

      <Container width="article" className="pb-16">
        <BlockRenderer blocks={item.content} />
      </Container>
    </article>
  )
}
