import { Container } from '@/components/Container'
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
    <Container className="py-12 md:py-16">
      <SectionEyebrow>{eyebrow}</SectionEyebrow>
      <h1 className="mt-3 text-4xl font-bold tracking-tight text-balance">{title}</h1>
      {intro && <p className="mt-4 max-w-2xl text-lg text-muted">{intro}</p>}
    </Container>
  )
}
