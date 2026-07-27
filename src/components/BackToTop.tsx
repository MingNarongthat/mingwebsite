'use client'

import { useEffect, useState } from 'react'

/** Appears after scrolling; returns to the top. Respects reduced-motion. */
export function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const toTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  }

  if (!visible) return null

  return (
    <button
      type="button"
      onClick={toTop}
      aria-label="Back to top"
      className="fixed right-6 bottom-6 z-[70] inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-fg shadow-md transition-colors hover:border-accent hover:text-accent"
    >
      ↑
    </button>
  )
}
