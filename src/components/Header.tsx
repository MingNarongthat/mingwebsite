import Link from 'next/link'

import { Container } from '@/components/Container'
import { MobileNav } from '@/components/MobileNav'
import { getProfile, getSiteSettings } from '@/lib/cms'

type NavLink = { label: string; url: string }

/** Sticky site header. Nav comes from SiteSettings, the wordmark from Profile. */
export async function Header() {
  const [settings, profile] = await Promise.all([getSiteSettings(), getProfile()])
  const links: NavLink[] = (settings.navLinks ?? [])
    .filter((l): l is { label: string; url: string; id?: string | null } =>
      Boolean(l.label && l.url),
    )
    .map((l) => ({ label: l.label, url: l.url }))

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg/80 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" className="font-mono text-sm font-semibold tracking-tight text-fg">
          {profile.fullName ?? 'Home'}
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <Link
              key={link.url}
              href={link.url}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted hover:bg-surface hover:text-fg"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <MobileNav links={links} />
      </Container>
    </header>
  )
}
