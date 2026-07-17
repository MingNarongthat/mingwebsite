import React from 'react'

/**
 * Marks a route that exists structurally (§3) but is not built yet. Every use
 * of this component is removed in M4, when these pages start reading real
 * content from the CMS.
 */
export function MilestonePlaceholder({
  title,
  milestone,
  children,
}: {
  title: string
  milestone: string
  children?: React.ReactNode
}) {
  return (
    <div className="mx-auto max-w-2xl px-6 py-16">
      <p className="text-sm font-medium tracking-widest text-(--color-muted) uppercase">
        {milestone}
      </p>
      <h1 className="mt-2 text-3xl font-semibold">{title}</h1>
      <p className="mt-4 text-(--color-muted)">
        This route is scaffolded. Its content is CMS-driven and arrives in {milestone}.
      </p>
      {children}
    </div>
  )
}
