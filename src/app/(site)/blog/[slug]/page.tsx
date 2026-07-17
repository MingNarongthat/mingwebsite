import { MilestonePlaceholder } from '@/components/MilestonePlaceholder'

// M4 renders this through <BlockRenderer /> (M3); params come from `Posts` (M2).
export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params

  return <MilestonePlaceholder title={`Post: ${slug}`} milestone="M4" />
}
