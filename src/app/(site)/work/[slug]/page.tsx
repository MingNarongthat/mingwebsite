import { MilestonePlaceholder } from '@/components/MilestonePlaceholder'

// M4 adds generateStaticParams + generateMetadata once `Projects` exists (M2).
export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params

  return <MilestonePlaceholder title={`Project: ${slug}`} milestone="M4" />
}
