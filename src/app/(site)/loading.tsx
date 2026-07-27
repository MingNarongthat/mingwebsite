import { Container } from '@/components/Container'
import { CardGridSkeleton, Skeleton } from '@/components/Skeleton'

/** Shown while a (site) route's data loads (§10.5 loading states). */
export default function Loading() {
  return (
    <>
      <div className="border-b border-border">
        <Container className="py-12 md:py-16">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="mt-4 h-10 w-64" />
          <Skeleton className="mt-4 h-5 w-96 max-w-full" />
        </Container>
      </div>
      <Container className="pt-12 pb-20 md:pt-16">
        <CardGridSkeleton />
      </Container>
    </>
  )
}
