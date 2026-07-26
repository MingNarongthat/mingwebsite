import type { Skill } from '@/payload-types'

const LEVELS: Record<NonNullable<Skill['proficiency']>, number> = {
  beginner: 1,
  intermediate: 2,
  advanced: 3,
  expert: 4,
}

/** A four-dot level meter — honest levels, not fake percentages (brief §5.4). */
export function ProficiencyMeter({ level }: { level?: Skill['proficiency'] }) {
  const filled = level ? LEVELS[level] : 0
  return (
    <span
      className="inline-flex gap-1"
      role="img"
      aria-label={`Proficiency: ${level ?? 'unrated'}`}
    >
      {[1, 2, 3, 4].map((n) => (
        <span
          key={n}
          className={`h-1.5 w-1.5 rounded-full ${n <= filled ? 'bg-accent' : 'bg-border'}`}
        />
      ))}
    </span>
  )
}
