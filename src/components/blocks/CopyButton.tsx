'use client'

import { useState } from 'react'

/** Copies the given text to the clipboard, with a brief "Copied" confirmation. */
export function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      // Clipboard can be blocked (insecure context, denied permission); the
      // code is still selectable, so failing silently is acceptable.
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="rounded-md border border-(--color-border) px-2 py-1 text-xs font-medium text-(--color-muted) hover:text-(--color-fg)"
      aria-label={copied ? 'Copied' : 'Copy code'}
    >
      {copied ? 'Copied' : 'Copy'}
    </button>
  )
}
