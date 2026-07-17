import { getPayload } from 'payload'
import config from '@/payload.config'

// Never cached: a cached 200 would report health long after the DB went away.
export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const payload = await getPayload({ config: await config })
    // Cheapest round-trip that proves the pool can actually reach Postgres.
    await payload.count({ collection: 'users' })

    return Response.json({ status: 'ok', db: 'up' })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'unknown error'
    // Logged rather than returned: the message can carry connection details.
    console.error('[health] database check failed:', message)

    return Response.json({ status: 'error', db: 'down' }, { status: 503 })
  }
}
