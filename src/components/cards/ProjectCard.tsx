import Link from 'next/link'

import { MediaImage } from '@/components/blocks/MediaImage'
import { CoverFallback } from '@/components/CoverFallback'
import { TagChips } from '@/components/Chip'
import type { Project } from '@/payload-types'

export function ProjectCard({ project }: { project: Project }) {
  const hasCover = typeof project.coverImage === 'object' && project.coverImage
  return (
    <Link
      href={`/work/${project.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-surface transition-all duration-200 ease-[cubic-bezier(0.2,0.8,0.2,1)] hover:-translate-y-1 hover:border-accent hover:shadow-lg"
    >
      <div className="aspect-video overflow-hidden bg-surface-2">
        {hasCover ? (
          <MediaImage
            media={project.coverImage}
            sizes="(min-width: 1024px) 33vw, 100vw"
            className="h-full w-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-[1.04]"
          />
        ) : (
          <CoverFallback
            label={project.title}
            className="h-full w-full transition-transform duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-[1.04]"
          />
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="text-lg font-semibold text-fg transition-colors group-hover:text-accent">
          {project.title}
        </h3>
        {project.summary && <p className="line-clamp-2 text-sm text-muted">{project.summary}</p>}
        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
          <TagChips tags={project.techStack} />
          <span className="translate-x-[-4px] text-sm font-medium text-accent opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100">
            View →
          </span>
        </div>
      </div>
    </Link>
  )
}
