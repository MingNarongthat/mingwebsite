/** First letters of up to two words — a lightweight monogram. */
function initials(text: string): string {
  return text
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('')
}

/**
 * A designed stand-in for a missing cover image: an accent gradient wash with a
 * faint monogram, so cards and the hero look intentional before any uploads.
 */
export function CoverFallback({ label, className }: { label: string; className?: string }) {
  return (
    <div
      className={`cover-placeholder relative flex items-center justify-center overflow-hidden ${className ?? ''}`}
      aria-hidden="true"
    >
      <span className="font-mono text-5xl font-bold text-fg/15 select-none">{initials(label)}</span>
    </div>
  )
}
