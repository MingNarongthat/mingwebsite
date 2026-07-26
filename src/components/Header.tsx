import { HeaderShell } from '@/components/HeaderShell'
import { getProfile, getSiteSettings } from '@/lib/cms'

/** Fetches nav (SiteSettings) + wordmark (Profile), renders the client shell. */
export async function Header() {
  const [settings, profile] = await Promise.all([getSiteSettings(), getProfile()])
  const links = (settings.navLinks ?? [])
    .filter((l): l is { label: string; url: string; id?: string | null } =>
      Boolean(l.label && l.url),
    )
    .map((l) => ({ label: l.label, url: l.url }))

  return <HeaderShell name={profile.fullName ?? 'Home'} links={links} />
}
