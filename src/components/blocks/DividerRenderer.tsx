import type { DividerBlock } from '@/payload-types'

export function DividerRenderer({ block }: { block: DividerBlock }) {
  const style = block.style ?? 'line'

  if (style === 'space') return <div className="h-12" aria-hidden="true" />

  if (style === 'dots') {
    return (
      <div className="flex justify-center gap-2 py-6" aria-hidden="true">
        <span className="h-1.5 w-1.5 rounded-full bg-(--color-muted)" />
        <span className="h-1.5 w-1.5 rounded-full bg-(--color-muted)" />
        <span className="h-1.5 w-1.5 rounded-full bg-(--color-muted)" />
      </div>
    )
  }

  return <hr className="my-6 border-(--color-border)" />
}
