'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

import { Container } from '@/components/Container'
import { MobileNav } from '@/components/MobileNav'
import { ThemeToggle } from '@/components/ThemeToggle'

type NavLink = { label: string; url: string }

/**
 * Client shell for the header: transparent at the top of the page, gaining a
 * blurred background + border once scrolled (brief §4). Nav links animate an
 * underline and mark the active section.
 */
export function HeaderShell({ name, links }: { name: string; links: NavLink[] }) {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const isActive = (url: string) => (url === '/' ? pathname === '/' : pathname.startsWith(url))

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,border-color,box-shadow] duration-200 ${
        scrolled
          ? 'border-b border-border bg-bg/80 shadow-sm backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <Container className="flex h-16 items-center justify-between">
        <Link
          href="/"
          className="font-mono text-sm font-semibold tracking-tight text-fg transition-opacity hover:opacity-70"
        >
          {name}
        </Link>

        <div className="flex items-center gap-1">
          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {links.map((link) => {
              const active = isActive(link.url)
              return (
                <Link
                  key={link.url}
                  href={link.url}
                  aria-current={active ? 'page' : undefined}
                  className={`link-underline rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                    active ? 'text-fg' : 'text-muted hover:text-fg'
                  }`}
                >
                  {link.label}
                </Link>
              )
            })}
          </nav>

          <ThemeToggle />
          <MobileNav links={links} />
        </div>
      </Container>
    </header>
  )
}
