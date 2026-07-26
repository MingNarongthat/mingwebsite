import React from 'react'

import { cn } from '@/lib/utils'

/** Centered max-width wrapper with the brief's 24px gutters (§3). */
export function Container({
  children,
  className,
  width = 'site',
}: {
  children: React.ReactNode
  className?: string
  width?: 'site' | 'article'
}) {
  return (
    <div
      className={cn(
        'mx-auto w-full px-6',
        width === 'article' ? 'max-w-[var(--container-article)]' : 'max-w-[var(--container-site)]',
        className,
      )}
    >
      {children}
    </div>
  )
}
