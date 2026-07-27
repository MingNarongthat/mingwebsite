import { Button } from '@/components/Button'
import { Container } from '@/components/Container'

/** 404 for the (site) segment (§10.5 empty/error states). */
export default function NotFound() {
  return (
    <Container className="flex min-h-[50vh] flex-col items-center justify-center gap-4 py-20 text-center">
      <p className="eyebrow">404</p>
      <h1 className="text-4xl font-bold tracking-tight">Page not found</h1>
      <p className="max-w-prose text-muted">
        The page you&rsquo;re looking for doesn&rsquo;t exist or has moved.
      </p>
      <Button href="/">Back home</Button>
    </Container>
  )
}
