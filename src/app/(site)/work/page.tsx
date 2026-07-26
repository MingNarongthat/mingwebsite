import type { Metadata } from 'next'

import { ProjectCard } from '@/components/cards/ProjectCard'
import { Container } from '@/components/Container'
import { EmptyState } from '@/components/EmptyState'
import { PageHeader } from '@/components/PageHeader'
import { Reveal } from '@/components/Reveal'
import { listProjects } from '@/lib/cms'
import { buildMetadata } from '@/lib/seo'

export const revalidate = 60

export const metadata: Metadata = buildMetadata({
  title: 'Work',
  description: 'Selected projects and engineering work.',
  path: '/work',
})

export default async function WorkPage() {
  const projects = await listProjects()

  return (
    <>
      <PageHeader eyebrow="Work" title="Projects" intro="Selected engineering and product work." />
      <Container className="pt-12 pb-20 md:pt-16">
        {projects.length === 0 ? (
          <EmptyState message="No projects published yet." />
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, i) => (
              <Reveal key={project.id} delay={i * 70} className="h-full">
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        )}
      </Container>
    </>
  )
}
