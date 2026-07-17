import { MilestonePlaceholder } from '@/components/MilestonePlaceholder'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({ title: 'Research', path: '/research' })

export default function ResearchPage() {
  return <MilestonePlaceholder title="Research" milestone="M4" />
}
