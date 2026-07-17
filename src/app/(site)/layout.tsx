import React from 'react'
import '@/styles/globals.css'

export const metadata = {
  title: 'Ming Narongthat',
  description: 'Personal portfolio, research and blog.',
}

export default async function SiteLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html lang="en">
      <body className="min-h-dvh antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-(--color-accent) focus:px-3 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <main id="main">{children}</main>
      </body>
    </html>
  )
}
