import type { QuoteBlock } from '@/payload-types'

export function QuoteRenderer({ block }: { block: QuoteBlock }) {
  return (
    <blockquote className="border-l-4 border-(--color-accent) pl-4 text-lg text-balance italic">
      <p>{block.quote}</p>
      {block.attribution && (
        <footer className="mt-2 text-sm text-(--color-muted) not-italic">
          — {block.attribution}
        </footer>
      )}
    </blockquote>
  )
}
