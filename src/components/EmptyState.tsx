/** Baseline empty state for a collection with no published items yet. */
export function EmptyState({ message }: { message: string }) {
  return (
    <div className="rounded-lg border border-dashed border-border bg-surface px-6 py-16 text-center text-muted">
      {message}
    </div>
  )
}
