import Link from 'next/link'

import { TagChips } from '@/components/Chip'
import type { Media, Research } from '@/payload-types'

export function ResearchCard({ item }: { item: Research }) {
  const pdf = typeof item.paperPdf === 'object' ? (item.paperPdf as Media) : null
  return (
    <article className="flex h-full flex-col gap-3 rounded-lg border border-border bg-surface p-5 transition-all duration-200 ease-[cubic-bezier(0.2,0.8,0.2,1)] hover:-translate-y-1 hover:border-accent hover:shadow-lg">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-lg font-semibold text-fg">
          <Link href={`/research/${item.slug}`} className="hover:text-accent">
            {item.title}
          </Link>
        </h3>
        {item.institution && <span className="text-sm text-muted">{item.institution}</span>}
      </div>
      {item.abstract && <p className="line-clamp-3 text-sm text-muted">{item.abstract}</p>}
      <TagChips tags={item.researchArea} />
      {pdf?.url && (
        <a
          href={pdf.url}
          className="text-sm font-medium text-accent hover:underline"
          target="_blank"
          rel="noreferrer"
        >
          Read paper (PDF) →
        </a>
      )}
    </article>
  )
}
