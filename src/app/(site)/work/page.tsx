import { MilestonePlaceholder } from '@/components/MilestonePlaceholder'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({ title: 'Work', path: '/work' })

export default function WorkPage() {
  return <MilestonePlaceholder title="Work" milestone="M4" />
}
