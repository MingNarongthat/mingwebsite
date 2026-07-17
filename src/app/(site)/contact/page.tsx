import { MilestonePlaceholder } from '@/components/MilestonePlaceholder'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({ title: 'Contact', path: '/contact' })

export default function ContactPage() {
  return <MilestonePlaceholder title="Contact" milestone="M4" />
}
