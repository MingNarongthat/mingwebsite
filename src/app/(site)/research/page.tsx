import type { Metadata } from 'next'

import { ResearchCard } from '@/components/cards/ResearchCard'
import { Container } from '@/components/Container'
import { EmptyState } from '@/components/EmptyState'
import { PageHeader } from '@/components/PageHeader'
import { Reveal } from '@/components/Reveal'
import { listResearch } from '@/lib/cms'
import { buildMetadata } from '@/lib/seo'

export const revalidate = 60

export const metadata: Metadata = buildMetadata({
  title: 'Research',
  description: 'Research projects, papers and collaborations.',
  path: '/research',
})

export default async function ResearchPage() {
  const items = await listResearch()

  return (
    <>
      <PageHeader
        eyebrow="Research"
        title="Research"
        intro="Papers, projects and academic collaborations."
      />
      <Container className="pt-12 pb-20 md:pt-16">
        {items.length === 0 ? (
          <EmptyState message="No research published yet." />
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {items.map((item, i) => (
              <Reveal key={item.id} delay={i * 70} className="h-full">
                <ResearchCard item={item} />
              </Reveal>
            ))}
          </div>
        )}
      </Container>
    </>
  )
}
