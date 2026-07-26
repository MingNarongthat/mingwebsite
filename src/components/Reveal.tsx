'use client'

import React, { useEffect, useRef, useState } from 'react'

import { cn } from '@/lib/utils'

/**
 * Fade + rise into view, once (brief §3). The `.reveal` styles live in
 * globals.css behind `prefers-reduced-motion: no-preference`, so reduced-motion
 * users skip the animation and a <noscript> rule keeps content visible with JS
 * off. `delay` staggers siblings (ms).
 */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
}) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      // No observer support — show immediately rather than hide forever.
      setVisible(true)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.1 },
    )
    observer.observe(el)
    // Safety net: reveal after a beat even if the observer never fires, so
    // content can never get stuck invisible.
    const fallback = setTimeout(() => setVisible(true), 1200)
    return () => {
      observer.disconnect()
      clearTimeout(fallback)
    }
  }, [])

  return (
    <div
      ref={ref}
      className={cn('reveal', visible && 'is-visible', className)}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  )
}
