import { MilestonePlaceholder } from '@/components/MilestonePlaceholder'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({ title: 'Blog', path: '/blog' })

export default function BlogPage() {
  return <MilestonePlaceholder title="Blog" milestone="M4" />
}
