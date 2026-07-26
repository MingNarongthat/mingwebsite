import { draftMode } from 'next/headers'
import { redirect } from 'next/navigation'

import { getCMS } from '@/lib/cms'

/**
 * Enables Next draft mode so pages render unpublished versions in the admin's
 * live-preview pane (§7). Guarded by the Payload session — only a signed-in CMS
 * user can turn draft mode on, so drafts never leak to the public.
 */
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const path = searchParams.get('path') || '/'

  const payload = await getCMS()
  const { user } = await payload.auth({ headers: req.headers })
  if (!user) {
    return new Response('Unauthorized', { status: 401 })
  }

  // Only allow internal, root-relative paths — never an open redirect.
  const safePath = path.startsWith('/') && !path.startsWith('//') ? path : '/'

  const dm = await draftMode()
  dm.enable()
  redirect(safePath)
}
