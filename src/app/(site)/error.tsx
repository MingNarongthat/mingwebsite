'use client'

import { useEffect } from 'react'

import { Button } from '@/components/Button'
import { Container } from '@/components/Container'

/** Route error boundary for the (site) segment (§10.5 error states). */
export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <Container className="flex min-h-[50vh] flex-col items-center justify-center gap-4 py-20 text-center">
      <p className="eyebrow">Something went wrong</p>
      <h1 className="text-3xl font-semibold">This page hit an error.</h1>
      <p className="max-w-prose text-muted">
        It&rsquo;s not you — try again, and if it keeps happening the issue is on our side.
      </p>
      <div className="flex gap-3">
        <Button onClick={reset}>Try again</Button>
        <Button href="/" variant="secondary">
          Go home
        </Button>
      </div>
    </Container>
  )
}
