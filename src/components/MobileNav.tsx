'use client'

import Link from 'next/link'
import { useState } from 'react'

type NavLink = { label: string; url: string }

/** Hamburger that opens a full-screen nav sheet on small screens (brief §4). */
export function MobileNav({ links }: { links: NavLink[] }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex h-11 w-11 items-center justify-center rounded-md text-fg hover:bg-surface"
      >
        <span aria-hidden="true" className="text-xl">
          {open ? '✕' : '☰'}
        </span>
      </button>

      {open && (
        <div
          id="mobile-nav"
          className="fixed inset-0 top-16 z-40 bg-bg px-6 py-8"
          onClick={() => setOpen(false)}
        >
          <nav aria-label="Mobile" className="flex flex-col gap-2">
            {links.map((link) => (
              <Link
                key={link.url}
                href={link.url}
                className="rounded-md px-3 py-3 text-lg font-medium text-fg hover:bg-surface"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </div>
  )
}
