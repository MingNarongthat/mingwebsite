/** A mono stat tile for the home "quick stats" row (brief §5.1). */
export function StatTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="group relative overflow-hidden rounded-lg border border-border bg-surface px-4 py-6 text-center transition-colors hover:border-accent">
      <div
        className="cover-placeholder pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-40"
        aria-hidden="true"
      />
      <div className="relative font-mono text-3xl font-bold text-gradient">{value}</div>
      <div className="relative mt-1 text-xs tracking-wide text-muted uppercase">{label}</div>
    </div>
  )
}
