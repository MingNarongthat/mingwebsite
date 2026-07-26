import type { Metadata } from 'next'

import { MediaImage } from '@/components/blocks/MediaImage'
import { CopyButton } from '@/components/blocks/CopyButton'
import { Container } from '@/components/Container'
import { PageHeader } from '@/components/PageHeader'
import { ProficiencyMeter } from '@/components/ProficiencyMeter'
import { Reveal } from '@/components/Reveal'
import { listCertifications, listPublications, listSkills } from '@/lib/cms'
import { formatDate, formatYear } from '@/lib/format'
import { buildMetadata } from '@/lib/seo'
import type { Media, Skill } from '@/payload-types'

export const revalidate = 60

export const metadata: Metadata = buildMetadata({
  title: 'Credentials',
  description: 'Skills, certifications and publications.',
  path: '/credentials',
})

const CATEGORY_LABELS: Record<string, string> = {
  language: 'Languages',
  framework: 'Frameworks',
  tool: 'Tools',
  'soft-skill': 'Soft skills',
}

export default async function CredentialsPage() {
  const [skills, certifications, publications] = await Promise.all([
    listSkills(),
    listCertifications(),
    listPublications(),
  ])

  // Group skills by category, preserving the CMS `order` sort within each group.
  const byCategory = new Map<string, Skill[]>()
  for (const skill of skills) {
    const key = skill.category ?? 'other'
    byCategory.set(key, [...(byCategory.get(key) ?? []), skill])
  }

  return (
    <>
      <PageHeader
        eyebrow="Credentials"
        title="Credentials"
        intro="Skills, certifications and published work."
      />

      <Container className="flex flex-col gap-16 pt-12 pb-20 md:pt-16">
        {/* Skills */}
        {skills.length > 0 && (
          <Reveal>
            <section id="skills" aria-labelledby="skills-heading" className="scroll-mt-20">
              <h2 id="skills-heading" className="mb-6 text-2xl font-semibold">
                Skills
              </h2>
              <div className="grid gap-8 md:grid-cols-2">
                {[...byCategory.entries()].map(([category, items]) => (
                  <div key={category}>
                    <h3 className="eyebrow mb-3">{CATEGORY_LABELS[category] ?? category}</h3>
                    <ul className="flex flex-col gap-2">
                      {items.map((skill) => (
                        <li
                          key={skill.id}
                          className="flex items-center justify-between rounded-md border border-border bg-surface px-3 py-2"
                        >
                          <span className="flex items-center gap-2 text-sm text-fg">
                            {skill.icon && <span aria-hidden="true">{skill.icon}</span>}
                            {skill.name}
                          </span>
                          <ProficiencyMeter level={skill.proficiency} />
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>
        )}

        {/* Certifications */}
        {certifications.length > 0 && (
          <Reveal>
            <section id="certifications" aria-labelledby="certs-heading" className="scroll-mt-20">
              <h2 id="certs-heading" className="mb-6 text-2xl font-semibold">
                Certifications
              </h2>
              <div className="grid gap-4 md:grid-cols-2">
                {certifications.map((cert) => {
                  const badge =
                    typeof cert.badgeImage === 'object' ? (cert.badgeImage as Media) : null
                  return (
                    <div
                      key={cert.id}
                      className="flex items-start gap-4 rounded-lg border border-border bg-surface p-4"
                    >
                      {badge && (
                        <div className="w-14 shrink-0">
                          <MediaImage
                            media={badge}
                            sizes="56px"
                            className="h-14 w-14 object-contain"
                          />
                        </div>
                      )}
                      <div className="flex flex-col gap-1">
                        <h3 className="font-semibold text-fg">{cert.name}</h3>
                        <p className="text-sm text-muted">{cert.issuer}</p>
                        {cert.issueDate && (
                          <p className="text-xs text-muted">Issued {formatDate(cert.issueDate)}</p>
                        )}
                        {cert.credentialUrl && (
                          <a
                            href={cert.credentialUrl}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="text-sm font-medium text-accent hover:underline"
                          >
                            Verify ↗
                          </a>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </section>
          </Reveal>
        )}

        {/* Publications */}
        {publications.length > 0 && (
          <Reveal>
            <section id="publications" aria-labelledby="pubs-heading" className="scroll-mt-20">
              <h2 id="pubs-heading" className="mb-6 text-2xl font-semibold">
                Publications
              </h2>
              <ul className="flex flex-col gap-4">
                {publications.map((pub) => {
                  const pdf = typeof pub.pdf === 'object' ? (pub.pdf as Media) : null
                  const authors = (pub.authors ?? []).map((a) => a.name).filter(Boolean)
                  return (
                    <li key={pub.id} className="rounded-lg border border-border bg-surface p-5">
                      <div className="flex flex-col gap-1">
                        <h3 className="font-semibold text-fg">{pub.title}</h3>
                        {authors.length > 0 && (
                          <p className="text-sm text-muted">{authors.join(', ')}</p>
                        )}
                        <p className="text-sm text-muted">
                          {[pub.venue, formatYear(pub.year), pub.type].filter(Boolean).join(' · ')}
                        </p>
                      </div>
                      <div className="mt-3 flex flex-wrap items-center gap-4 text-sm">
                        {pub.doi && (
                          <a
                            href={`https://doi.org/${pub.doi}`}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="font-medium text-accent hover:underline"
                          >
                            DOI ↗
                          </a>
                        )}
                        {pub.url && (
                          <a
                            href={pub.url}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="font-medium text-accent hover:underline"
                          >
                            Link ↗
                          </a>
                        )}
                        {pdf?.url && (
                          <a
                            href={pdf.url}
                            target="_blank"
                            rel="noreferrer"
                            className="font-medium text-accent hover:underline"
                          >
                            PDF ↗
                          </a>
                        )}
                        {pub.citationText && <CopyButton text={pub.citationText} />}
                      </div>
                    </li>
                  )
                })}
              </ul>
            </section>
          </Reveal>
        )}
      </Container>
    </>
  )
}
