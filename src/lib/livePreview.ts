import { SERVER_URL } from '@/lib/seo'

type PreviewArgs = { data?: Record<string, unknown> }

/**
 * Builds the collection `admin.livePreview.url` function. It points the admin's
 * preview pane at the document's public route through `/preview`, which flips on
 * Next draft mode so unpublished versions render.
 *
 * The target pages are built in M4; until then the pane resolves to a 404. The
 * wiring is intentionally in place now so enabling preview is a page concern,
 * not a config change.
 */
export const livePreviewURL =
  (basePath: string) =>
  ({ data }: PreviewArgs): string => {
    const slug = typeof data?.slug === 'string' ? data.slug : ''
    const path = `/${basePath}/${slug}`
    return `${SERVER_URL}/preview?path=${encodeURIComponent(path)}`
  }
