import type { Metadata } from 'next'

import { Container } from '@/components/Container'
import { EmptyState } from '@/components/EmptyState'
import { PageHeader } from '@/components/PageHeader'
import { Reveal } from '@/components/Reveal'
import { getSiteSettings } from '@/lib/cms'
import { buildMetadata } from '@/lib/seo'

export const revalidate = 300

export const metadata: Metadata = buildMetadata({
  title: 'Events',
  description: 'Upcoming talks, events and availability.',
  path: '/events',
})

/** Only embed Google Calendar — never render an arbitrary iframe src. */
function safeEmbedUrl(url?: string | null): string | null {
  if (!url) return null
  try {
    const u = new URL(url)
    return u.hostname === 'calendar.google.com' && u.pathname.startsWith('/calendar/embed')
      ? u.toString()
      : null
  } catch {
    return null
  }
}

export default async function EventsPage() {
  const settings = await getSiteSettings()
  const embedUrl = safeEmbedUrl(settings.eventsEmbedUrl)

  return (
    <>
      <PageHeader
        eyebrow="Events"
        title="Events"
        intro="Talks, events and where to find me next."
      />

      <Container className="pt-12 pb-20 md:pt-16">
        {embedUrl ? (
          <Reveal className="overflow-hidden rounded-lg border border-border bg-surface shadow-sm">
            <iframe
              src={embedUrl}
              title="Calendar of upcoming events"
              // Tall enough for a full 6-row month grid (600px clipped it).
              className="h-[760px] w-full border-0 sm:h-[860px] lg:h-[940px]"
              loading="lazy"
            />
          </Reveal>
        ) : (
          <EmptyState message="No calendar connected yet. Add a Google Calendar embed URL in Site Settings → Events." />
        )}
      </Container>
    </>
  )
}
