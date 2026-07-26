import { Container } from '@/components/Container'
import { getProfile, getSiteSettings } from '@/lib/cms'

/** Site footer: bio line, social links, colophon (brief §4). */
export async function Footer() {
  const [settings, profile] = await Promise.all([getSiteSettings(), getProfile()])
  const socials = (settings.socialLinks ?? profile.socialLinks ?? []).filter(
    (s): s is { platform: string; url: string; id?: string | null } => Boolean(s.platform && s.url),
  )
  const year = new Date().getUTCFullYear()

  return (
    <footer className="mt-24 border-t border-border">
      <Container className="flex flex-col gap-6 py-10">
        {settings.footerText && (
          <p className="max-w-prose text-sm text-muted">{settings.footerText}</p>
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

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
          <span>
            © {year} {profile.fullName ?? ''}
          </span>
          <span>Built with Next.js + Payload</span>
        </div>
      </Container>
    </footer>
  )
}
