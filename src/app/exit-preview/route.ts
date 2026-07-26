import { draftMode } from 'next/headers'
import { redirect } from 'next/navigation'

/** Turns draft mode back off and returns to the given (or home) path. */
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const path = searchParams.get('path') || '/'
  const safePath = path.startsWith('/') && !path.startsWith('//') ? path : '/'

  const dm = await draftMode()
  dm.disable()
  redirect(safePath)
}
