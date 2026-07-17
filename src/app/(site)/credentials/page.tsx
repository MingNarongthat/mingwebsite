import { MilestonePlaceholder } from '@/components/MilestonePlaceholder'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({ title: 'Credentials', path: '/credentials' })

export default function CredentialsPage() {
  return <MilestonePlaceholder title="Credentials" milestone="M4" />
}
