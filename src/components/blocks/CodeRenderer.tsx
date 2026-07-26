import { codeToHtml } from 'shiki'

import type { CodeBlock } from '@/payload-types'
import { CopyButton } from './CopyButton'

/**
 * Server-side syntax highlighting with Shiki (§6). Highlighting runs at render
 * time — no client-side highlighter ships to the browser — and the copy button
 * is the one small island of interactivity.
 */
export async function CodeRenderer({ block }: { block: CodeBlock }) {
  const lang = block.language ?? 'text'
  const html = await codeToHtml(block.code, {
    lang,
    themes: { light: 'github-light', dark: 'github-dark' },
    defaultColor: false,
  })

  return (
    <figure className="overflow-hidden rounded-lg border border-(--color-border)">
      <figcaption className="flex items-center justify-between border-b border-(--color-border) bg-(--color-bg) px-4 py-2 text-xs text-(--color-muted)">
        <span>{block.filename ?? lang}</span>
        <CopyButton text={block.code} />
      </figcaption>
      {/* Shiki emits escaped, self-contained markup; it is not user-injected HTML. */}
      <div
        className="shiki-block overflow-x-auto text-sm"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </figure>
  )
}
