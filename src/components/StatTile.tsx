/** A mono stat tile for the home "quick stats" row (brief §5.1). */
export function StatTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border bg-surface px-4 py-5 text-center">
      <div className="font-mono text-2xl font-semibold text-fg">{value}</div>
      <div className="mt-1 text-xs text-muted">{label}</div>
    </div>
  )
}
