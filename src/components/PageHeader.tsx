import { Container } from '@/components/Container'
import { Reveal } from '@/components/Reveal'
import { SectionEyebrow } from '@/components/SectionEyebrow'

/** The consistent page pattern: eyebrow → H1 → short intro (brief §4). */
export function PageHeader({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string
  title: string
  intro?: string
}) {
  return (
    <div className="relative overflow-hidden border-b border-border">
      <div
        className="dot-grid pointer-events-none absolute inset-0 opacity-70"
        aria-hidden="true"
      />
      <Container className="relative py-12 md:py-16">
        <Reveal className="flex flex-col">
          <SectionEyebrow>{eyebrow}</SectionEyebrow>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-balance md:text-5xl">
            {title}
          </h1>
          {intro && <p className="mt-4 max-w-2xl text-lg text-muted">{intro}</p>}
        </Reveal>
      </Container>
    </div>
  )
}
