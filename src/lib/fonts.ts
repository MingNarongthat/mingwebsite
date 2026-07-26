import { Inter, JetBrains_Mono } from 'next/font/google'

/**
 * The design brief's type pairing: Inter for UI/body, JetBrains Mono for code,
 * labels and stats. next/font self-hosts both at build time (no runtime request
 * to Google) and exposes them as CSS variables the Tailwind theme reads.
 */
export const sans = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

export const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})
