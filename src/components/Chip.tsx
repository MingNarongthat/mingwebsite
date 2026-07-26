import type { Tag } from '@/payload-types'

/** A tag/tech chip. Uses the tag's own color when set, else the accent tint. */
export function Chip({ label, color }: { label: string; color?: string | null }) {
  return (
    <span
      className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium"
      style={
        color
          ? { borderColor: color, color }
          : { borderColor: 'var(--color-border)', color: 'var(--color-muted)' }
      }
    >
      {label}
    </span>
  )
}

/** Renders a relationship field that may be an array of ids or populated Tags. */
export function TagChips({ tags }: { tags?: (number | Tag)[] | null }) {
  const populated = (tags ?? []).filter((t): t is Tag => typeof t === 'object')
  if (!populated.length) return null
  return (
    <div className="flex flex-wrap gap-2">
      {populated.map((tag) => (
        <Chip key={tag.id} label={tag.name} color={tag.color} />
      ))}
    </div>
  )
}
