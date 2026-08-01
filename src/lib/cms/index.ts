import { getPayload } from 'payload'
import type { Payload, Where } from 'payload'

import config from '@/payload.config'
import type {
  Certification,
  Post,
  Profile,
  Project,
  Publication,
  Research,
  SiteSetting,
  Skill,
  Tag,
} from '@/payload-types'

/**
 * Every read of CMS content goes through this module — pages must not import
 * `getPayload` directly. Keeping Payload behind one seam is what makes the
 * "swap the CMS backend" note in the spec (§2) achievable later.
 */
export const getCMS = async (): Promise<Payload> => getPayload({ config: await config })

/**
 * Runs a CMS query, returning `fallback` if it throws. This is what lets
 * `next build` succeed with no database reachable (e.g. inside `docker build`,
 * where Postgres isn't up): pages render as empty shells at build and ISR fills
 * them in at runtime once the DB is available. It also degrades gracefully
 * rather than crashing a page if the DB blips at runtime.
 */
async function safe<T>(label: string, fn: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await fn()
  } catch (err) {
    const message = err instanceof Error ? err.message : 'unknown error'
    console.warn(`[cms] ${label} unavailable — using fallback (${message})`)
    return fallback
  }
}

/** Depth 2 populates uploads (media) and one level of relations (tags/author). */
const DEPTH = 2

/** Only live, non-archived docs — the default public view of a draft-enabled collection. */
const publishedAndListable: Where = {
  and: [{ _status: { equals: 'published' } }, { archived: { not_equals: true } }],
}

// Empty-global fallback for build time; real fields load at runtime via ISR.
const emptyGlobal = <T>() => ({}) as unknown as T

// — Globals —

export async function getSiteSettings(): Promise<SiteSetting> {
  return safe(
    'getSiteSettings',
    async () => (await getCMS()).findGlobal({ slug: 'site-settings', depth: DEPTH }),
    emptyGlobal<SiteSetting>(),
  )
}

export async function getProfile(draft = false): Promise<Profile> {
  return safe(
    'getProfile',
    async () => (await getCMS()).findGlobal({ slug: 'profile', depth: DEPTH, draft }),
    emptyGlobal<Profile>(),
  )
}

// — Projects (Work) —

export async function listProjects(
  opts: { featured?: boolean; limit?: number } = {},
): Promise<Project[]> {
  return safe(
    'listProjects',
    async () => {
      const where: Where = opts.featured
        ? { and: [...(publishedAndListable.and as Where[]), { featured: { equals: true } }] }
        : publishedAndListable
      const { docs } = await (
        await getCMS()
      ).find({
        collection: 'projects',
        where,
        sort: '-publishedAt',
        depth: DEPTH,
        limit: opts.limit ?? 100,
      })
      return docs
    },
    [],
  )
}

export async function getProjectBySlug(slug: string, draft = false): Promise<Project | null> {
  return getBySlug('projects', slug, draft) as Promise<Project | null>
}

// — Research —

export async function listResearch(opts: { limit?: number } = {}): Promise<Research[]> {
  return safe(
    'listResearch',
    async () => {
      const { docs } = await (
        await getCMS()
      ).find({
        collection: 'research',
        where: publishedAndListable,
        sort: '-publishedAt',
        depth: DEPTH,
        limit: opts.limit ?? 100,
      })
      return docs
    },
    [],
  )
}

export async function getResearchBySlug(slug: string, draft = false): Promise<Research | null> {
  return getBySlug('research', slug, draft) as Promise<Research | null>
}

// — Posts (Blog) —

export async function listPosts(opts: { limit?: number; tagId?: number } = {}): Promise<Post[]> {
  return safe(
    'listPosts',
    async () => {
      const where: Where = opts.tagId
        ? { and: [...(publishedAndListable.and as Where[]), { tags: { in: [opts.tagId] } }] }
        : publishedAndListable
      const { docs } = await (
        await getCMS()
      ).find({
        collection: 'posts',
        where,
        sort: '-publishedAt',
        depth: DEPTH,
        limit: opts.limit ?? 100,
      })
      return docs
    },
    [],
  )
}

export async function getPostBySlug(slug: string, draft = false): Promise<Post | null> {
  return getBySlug('posts', slug, draft) as Promise<Post | null>
}

// — Credentials —

export async function listPublications(): Promise<Publication[]> {
  return safe(
    'listPublications',
    async () => {
      const { docs } = await (
        await getCMS()
      ).find({ collection: 'publications', sort: '-year', depth: DEPTH, limit: 200 })
      return docs
    },
    [],
  )
}

export async function listCertifications(): Promise<Certification[]> {
  return safe(
    'listCertifications',
    async () => {
      const { docs } = await (
        await getCMS()
      ).find({ collection: 'certifications', sort: '-issueDate', depth: DEPTH, limit: 200 })
      return docs
    },
    [],
  )
}

export async function listSkills(): Promise<Skill[]> {
  return safe(
    'listSkills',
    async () => {
      const { docs } = await (
        await getCMS()
      ).find({ collection: 'skills', sort: 'order', limit: 200 })
      return docs
    },
    [],
  )
}

export async function listTags(): Promise<Tag[]> {
  return safe(
    'listTags',
    async () => {
      const { docs } = await (await getCMS()).find({ collection: 'tags', sort: 'name', limit: 200 })
      return docs
    },
    [],
  )
}

// — Static params helper —

/** Published slugs for `generateStaticParams`; ignores draft/archived. */
export async function publishedSlugs(
  collection: 'projects' | 'research' | 'posts',
): Promise<string[]> {
  return safe(
    `publishedSlugs:${collection}`,
    async () => {
      const { docs } = await (
        await getCMS()
      ).find({
        collection,
        where: publishedAndListable,
        depth: 0,
        limit: 1000,
        pagination: false,
      })
      return docs.map((d) => d.slug).filter((s): s is string => typeof s === 'string')
    },
    [],
  )
}

/**
 * Fetch one document by slug. In draft mode (live preview) it returns the latest
 * draft; otherwise only a published, non-archived doc. Returns null if the DB is
 * unreachable (build time) or the doc doesn't exist.
 */
async function getBySlug(
  collection: 'projects' | 'research' | 'posts',
  slug: string,
  draft: boolean,
) {
  return safe(
    `getBySlug:${collection}`,
    async () => {
      const where: Where = draft
        ? { slug: { equals: slug } }
        : { and: [{ slug: { equals: slug } }, { _status: { equals: 'published' } }] }
      const { docs } = await (
        await getCMS()
      ).find({ collection, where, draft, depth: DEPTH, limit: 1 })
      return docs[0] ?? null
    },
    null,
  )
}
