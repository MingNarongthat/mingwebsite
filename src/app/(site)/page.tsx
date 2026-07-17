import { headers as getHeaders } from 'next/headers.js'
import Link from 'next/link'
import React from 'react'

import { getCMS } from '@/lib/cms'

/**
 * M1 placeholder. The real landing page is M4 and reads every value from the
 * `Profile` global — nothing here should survive that milestone.
 */
export default async function HomePage() {
  const headers = await getHeaders()
  const payload = await getCMS()
  const { user } = await payload.auth({ headers })

  return (
    <div className="mx-auto flex min-h-dvh max-w-2xl flex-col justify-center gap-6 px-6 py-16">
      <p className="text-sm font-medium tracking-widest text-(--color-muted) uppercase">
        Milestone 1 — scaffold
      </p>
      <h1 className="text-4xl font-semibold text-balance">Ming Narongthat</h1>
      <p className="text-(--color-muted)">
        Next.js and Payload are wired to Postgres.{' '}
        {user ? `Signed in as ${user.email}.` : 'No user is signed in.'}
      </p>
      <div className="flex gap-3">
        <Link
          href="/admin"
          className="rounded-md bg-(--color-accent) px-4 py-2 text-sm font-medium text-white"
        >
          Admin panel
        </Link>
        <Link
          href="/api/health"
          className="rounded-md border border-(--color-border) px-4 py-2 text-sm font-medium"
        >
          Healthcheck
        </Link>
      </div>
    </div>
  )
}
