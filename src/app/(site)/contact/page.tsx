import type { Metadata } from 'next'

import { ContactForm } from '@/components/ContactForm'
import { Container } from '@/components/Container'
import { SectionEyebrow } from '@/components/SectionEyebrow'
import { getProfile } from '@/lib/cms'
import { buildMetadata } from '@/lib/seo'

export const revalidate = 60

export const metadata: Metadata = buildMetadata({
  title: 'Contact',
  description: 'Get in touch about work, research or collaboration.',
  path: '/contact',
})

export default async function ContactPage() {
  const profile = await getProfile()
  const socials = (profile.socialLinks ?? []).filter((s) => s.platform && s.url)

  return (
    <Container className="grid gap-12 py-16 md:grid-cols-2">
      <div className="flex flex-col gap-4">
        <SectionEyebrow>Contact</SectionEyebrow>
        <h1 className="text-4xl font-bold tracking-tight text-balance">Get in touch</h1>
        <p className="text-lg text-muted">
          Have a project, a research idea, or just want to say hello? Send a note and I&rsquo;ll
          reply.
        </p>
        {profile.email && (
          <p className="text-sm">
            <span className="text-muted">Email: </span>
            <a href={`mailto:${profile.email}`} className="font-medium text-accent hover:underline">
              {profile.email}
            </a>
          </p>
        )}
        {socials.length > 0 && (
          <ul className="flex flex-wrap gap-4">
            {socials.map((social) => (
              <li key={social.url}>
                <a
                  href={social.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-sm font-medium text-muted hover:text-fg"
                >
                  {social.platform}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div>
        <ContactForm />
      </div>
    </Container>
  )
}
