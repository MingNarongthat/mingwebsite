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

/** Depth 2 populates uploads (media) and one level of relations (tags/author). */
const DEPTH = 2

/** Only live, non-archived docs — the default public view of a draft-enabled collection. */
const publishedAndListable: Where = {
  and: [{ _status: { equals: 'published' } }, { archived: { not_equals: true } }],
}

// — Globals —

export async function getSiteSettings(): Promise<SiteSetting> {
  const payload = await getCMS()
  return payload.findGlobal({ slug: 'site-settings', depth: DEPTH })
}

export async function getProfile(draft = false): Promise<Profile> {
  const payload = await getCMS()
  return payload.findGlobal({ slug: 'profile', depth: DEPTH, draft })
}

// — Projects (Work) —

export async function listProjects(
  opts: { featured?: boolean; limit?: number } = {},
): Promise<Project[]> {
  const payload = await getCMS()
  const where: Where = opts.featured
    ? { and: [...(publishedAndListable.and as Where[]), { featured: { equals: true } }] }
    : publishedAndListable
  const { docs } = await payload.find({
    collection: 'projects',
    where,
    sort: '-publishedAt',
    depth: DEPTH,
    limit: opts.limit ?? 100,
  })
  return docs
}

export async function getProjectBySlug(slug: string, draft = false): Promise<Project | null> {
  return getBySlug('projects', slug, draft) as Promise<Project | null>
}

// — Research —

export async function listResearch(opts: { limit?: number } = {}): Promise<Research[]> {
  const payload = await getCMS()
  const { docs } = await payload.find({
    collection: 'research',
    where: publishedAndListable,
    sort: '-publishedAt',
    depth: DEPTH,
    limit: opts.limit ?? 100,
  })
  return docs
}

export async function getResearchBySlug(slug: string, draft = false): Promise<Research | null> {
  return getBySlug('research', slug, draft) as Promise<Research | null>
}

// — Posts (Blog) —

export async function listPosts(opts: { limit?: number; tagId?: number } = {}): Promise<Post[]> {
  const payload = await getCMS()
  const where: Where = opts.tagId
    ? { and: [...(publishedAndListable.and as Where[]), { tags: { in: [opts.tagId] } }] }
    : publishedAndListable
  const { docs } = await payload.find({
    collection: 'posts',
    where,
    sort: '-publishedAt',
    depth: DEPTH,
    limit: opts.limit ?? 100,
  })
  return docs
}

export async function getPostBySlug(slug: string, draft = false): Promise<Post | null> {
  return getBySlug('posts', slug, draft) as Promise<Post | null>
}

// — Credentials —

export async function listPublications(): Promise<Publication[]> {
  const payload = await getCMS()
  const { docs } = await payload.find({
    collection: 'publications',
    sort: '-year',
    depth: DEPTH,
    limit: 200,
  })
  return docs
}

export async function listCertifications(): Promise<Certification[]> {
  const payload = await getCMS()
  const { docs } = await payload.find({
    collection: 'certifications',
    sort: '-issueDate',
    depth: DEPTH,
    limit: 200,
  })
  return docs
}

export async function listSkills(): Promise<Skill[]> {
  const payload = await getCMS()
  const { docs } = await payload.find({ collection: 'skills', sort: 'order', limit: 200 })
  return docs
}

export async function listTags(): Promise<Tag[]> {
  const payload = await getCMS()
  const { docs } = await payload.find({ collection: 'tags', sort: 'name', limit: 200 })
  return docs
}

// — Static params helper —

/** Published slugs for `generateStaticParams`; ignores draft/archived. */
export async function publishedSlugs(
  collection: 'projects' | 'research' | 'posts',
): Promise<string[]> {
  const payload = await getCMS()
  const { docs } = await payload.find({
    collection,
    where: publishedAndListable,
    depth: 0,
    limit: 1000,
    pagination: false,
  })
  return docs.map((d) => d.slug).filter((s): s is string => typeof s === 'string')
}

/**
 * Fetch one document by slug. In draft mode (live preview) it returns the latest
 * draft; otherwise only a published, non-archived doc.
 */
async function getBySlug(
  collection: 'projects' | 'research' | 'posts',
  slug: string,
  draft: boolean,
) {
  const payload = await getCMS()
  const where: Where = draft
    ? { slug: { equals: slug } }
    : { and: [{ slug: { equals: slug } }, { _status: { equals: 'published' } }] }
  const { docs } = await payload.find({
    collection,
    where,
    draft,
    depth: DEPTH,
    limit: 1,
  })
  return docs[0] ?? null
}
