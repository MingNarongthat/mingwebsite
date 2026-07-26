/** "Jul 10, 2026" — stable, locale-independent enough for a byline. */
export function formatDate(value?: string | null): string {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date)
}

/** Year only, for publications and citations. */
export function formatYear(value?: string | number | null): string {
  if (value == null) return ''
  if (typeof value === 'number') return String(value)
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? '' : String(date.getUTCFullYear())
}
