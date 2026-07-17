import { MilestonePlaceholder } from '@/components/MilestonePlaceholder'

// M4 adds generateStaticParams + generateMetadata once `Research` exists (M2).
export default async function ResearchDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params

  return <MilestonePlaceholder title={`Research: ${slug}`} milestone="M4" />
}
