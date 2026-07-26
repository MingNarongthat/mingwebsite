import { RichText } from '@payloadcms/richtext-lexical/react'

import type { CalloutBlock } from '@/payload-types'

const VARIANT: Record<NonNullable<CalloutBlock['variant']>, { box: string; label: string }> = {
  info: { box: 'border-sky-500/40 bg-sky-500/10', label: 'Note' },
  warn: { box: 'border-amber-500/40 bg-amber-500/10', label: 'Warning' },
  tip: { box: 'border-emerald-500/40 bg-emerald-500/10', label: 'Tip' },
}

export function CalloutRenderer({ block }: { block: CalloutBlock }) {
  const variant = VARIANT[block.variant ?? 'info']
  return (
    <aside className={`prose rounded-lg border px-4 py-3 ${variant.box}`}>
      <p className="mt-0 mb-1 text-sm font-semibold tracking-wide uppercase">{variant.label}</p>
      <RichText data={block.body} />
    </aside>
  )
}
