import Link from 'next/link'
import React from 'react'

import { cn } from '@/lib/utils'

type Variant = 'primary' | 'secondary' | 'ghost'

const base =
  'inline-flex items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-medium min-h-[44px] transition-all duration-200 ease-[cubic-bezier(0.2,0.8,0.2,1)] active:translate-y-px'

const variants: Record<Variant, string> = {
  primary:
    'bg-gradient-to-br from-accent to-accent-hover text-white shadow-sm hover:shadow-md hover:-translate-y-0.5 hover:brightness-110',
  secondary: 'border border-border bg-surface text-fg hover:bg-surface-2 hover:border-accent',
  ghost: 'text-fg hover:bg-surface',
}

/**
 * One button that renders as a link when `href` is set and a `<button>`
 * otherwise. Internal hrefs use next/link; external ones (http…) a plain anchor.
 * 44px min height meets the touch-target guideline (brief §7).
 */
export function Button({
  variant = 'primary',
  href,
  className,
  children,
  ...props
}: {
  variant?: Variant
  href?: string
  className?: string
  children: React.ReactNode
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const cls = cn(base, variants[variant], className)

  if (href) {
    const external = /^https?:\/\//.test(href)
    if (external) {
      return (
        <a href={href} className={cls} target="_blank" rel="noreferrer noopener">
          {children}
        </a>
      )
    }
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    )
  }

  return (
    <button className={cls} {...props}>
      {children}
    </button>
  )
}
