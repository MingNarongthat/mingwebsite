import React from 'react'

import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { sans, mono } from '@/lib/fonts'
import { SERVER_URL } from '@/lib/seo'
import '@/styles/globals.css'

export const metadata = {
  metadataBase: new URL(SERVER_URL),
  title: {
    default: 'Ming Narongthat',
    template: '%s · Ming Narongthat',
  },
  description: 'Personal portfolio, research and blog.',
}

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        {/* Apply the saved theme before first paint, so there's no flash and the
           page stays statically generated (reading the cookie server-side would
           force every route to render dynamically). No cookie = follow the OS. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var m=document.cookie.match(/(?:^|; )theme=(dark|light)/);if(m){document.documentElement.classList.add(m[1]);}}catch(e){}})();`,
          }}
        />
        {/* Without JS the scroll-reveal never fires — force its content visible. */}
        <noscript>
          <style>{`.reveal{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
      </head>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[60] focus:rounded focus:bg-accent focus:px-3 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
