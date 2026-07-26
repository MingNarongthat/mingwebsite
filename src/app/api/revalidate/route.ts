import { revalidatePath } from 'next/cache'
import { NextResponse } from 'next/server'

/**
 * On-demand ISR webhook (§7). Guarded by REVALIDATION_SECRET so only trusted
 * callers can bust the cache. Payload's afterChange hooks call it, but it can
 * also be triggered manually: POST /api/revalidate?secret=…&path=/blog/x
 */
export const dynamic = 'force-dynamic'

export async function POST(req: Request) {
  const { searchParams } = new URL(req.url)
  const secret = searchParams.get('secret')

  if (!process.env.REVALIDATION_SECRET || secret !== process.env.REVALIDATION_SECRET) {
    return NextResponse.json({ ok: false, error: 'Invalid secret' }, { status: 401 })
  }

  const paths = searchParams.getAll('path')
  if (paths.length === 0) {
    return NextResponse.json({ ok: false, error: 'No path provided' }, { status: 400 })
  }

  for (const path of paths) {
    if (path.startsWith('/')) revalidatePath(path)
  }

  return NextResponse.json({ ok: true, revalidated: paths })
}
