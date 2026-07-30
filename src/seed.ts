import { getPayload } from 'payload'
import type { Payload } from 'payload'

import config from './payload.config'

/**
 * Populates a fresh database with representative content so the admin and the
 * (future) public pages have something real to render. Re-runnable: it clears
 * the collections it owns first, so `pnpm seed` always lands the same state.
 *
 * It never touches `users` (your login) or `contact-messages` (real
 * submissions). Media is intentionally not seeded — uploads need binary assets
 * that don't belong in the repo, so cover images stay empty until you add them.
 */

/** Minimal valid Lexical value for a single paragraph of text. */
const richText = (text: string) => ({
  root: {
    type: 'root',
    format: '' as const,
    indent: 0,
    version: 1,
    direction: 'ltr' as const,
    children: [
      {
        type: 'paragraph',
        format: '' as const,
        indent: 0,
        version: 1,
        direction: 'ltr' as const,
        children: [
          { type: 'text', text, format: 0, style: '', mode: 'normal', detail: 0, version: 1 },
        ],
      },
    ],
  },
})

const OWNED_COLLECTIONS = [
  'posts',
  'projects',
  'research',
  'publications',
  'certifications',
  'skills',
  'tags',
] as const

async function clear(payload: Payload) {
  for (const collection of OWNED_COLLECTIONS) {
    await payload.delete({ collection, where: { id: { exists: true } } })
  }
}

// Top-level await: `payload run` evaluates this module and then exits, so the
// work must happen inline — a fire-and-forget `seed()` would be cut off before
// it writes anything.
const payload = await getPayload({ config })
payload.logger.info('Seeding sample content…')

{
  await clear(payload)

  // The post author is whichever CMS user exists; skip authoring if none yet.
  const { docs: users } = await payload.find({ collection: 'users', limit: 1 })
  const authorId = users[0]?.id

  // — Tags (shared taxonomy) —
  const tagNames = ['TypeScript', 'Next.js', 'Machine Learning', 'Design', 'Research']
  const tags: Record<string, number> = {}
  for (const name of tagNames) {
    const doc = await payload.create({ collection: 'tags', data: { name } })
    // Postgres IDs are integers; the union in the generated types is DB-agnostic.
    tags[name] = doc.id as number
  }

  // — Skills —
  const skills = [
    { name: 'TypeScript', category: 'language', proficiency: 'expert', order: 1 },
    { name: 'Python', category: 'language', proficiency: 'advanced', order: 2 },
    { name: 'Next.js', category: 'framework', proficiency: 'expert', order: 3 },
    { name: 'PyTorch', category: 'framework', proficiency: 'advanced', order: 4 },
    { name: 'Docker', category: 'tool', proficiency: 'advanced', order: 5 },
    { name: 'Communication', category: 'soft-skill', proficiency: 'expert', order: 6 },
  ] as const
  for (const data of skills) {
    await payload.create({ collection: 'skills', data })
  }

  // — Projects —
  const project = await payload.create({
    collection: 'projects',
    data: {
      title: 'Personal Website + CMS',
      summary: 'A self-hosted portfolio and blog built on Next.js and Payload.',
      techStack: [tags['TypeScript'], tags['Next.js']],
      role: 'Solo developer',
      timeframe: '2026',
      links: [{ label: 'Repository', url: 'https://github.com/example/personal-site' }],
      featured: true,
      _status: 'published',
      publishedAt: '2026-07-01T00:00:00.000Z',
    },
  })
  await payload.create({
    collection: 'projects',
    data: {
      title: 'Realtime Analytics Dashboard',
      summary: 'A streaming metrics dashboard with sub-second updates.',
      techStack: [tags['TypeScript']],
      role: 'Lead engineer',
      timeframe: '2025',
      featured: false,
      _status: 'published',
      publishedAt: '2025-11-01T00:00:00.000Z',
    },
  })

  // — Research —
  await payload.create({
    collection: 'research',
    data: {
      title: 'Efficient Attention for Long Documents',
      summary: 'A sparse-attention scheme that scales to book-length inputs.',
      abstract: 'We introduce a sparse attention mechanism that reduces memory use…',
      researchArea: [tags['Machine Learning'], tags['Research']],
      institution: 'Example University',
      collaborators: [{ name: 'A. Researcher' }, { name: 'B. Scholar' }],
      _status: 'published',
      publishedAt: '2025-06-01T00:00:00.000Z',
    },
  })

  // — Publications —
  await payload.create({
    collection: 'publications',
    data: {
      title: 'Efficient Attention for Long Documents',
      authors: [{ name: 'Ming Narongthat' }, { name: 'A. Researcher' }],
      venue: 'NeurIPS',
      year: 2025,
      type: 'conference',
      doi: '10.0000/example.2025',
      citationText:
        'Narongthat, M. et al. (2025). Efficient Attention for Long Documents. NeurIPS.',
      abstract: 'We introduce a sparse attention mechanism…',
      featured: true,
    },
  })

  // — Certifications —
  await payload.create({
    collection: 'certifications',
    data: {
      name: 'AWS Certified Solutions Architect',
      issuer: 'Amazon Web Services',
      issueDate: '2024-03-01T00:00:00.000Z',
      expiryDate: '2027-03-01T00:00:00.000Z',
      credentialId: 'ABC-123',
      credentialUrl: 'https://example.com/verify/ABC-123',
    },
  })

  // — Posts —
  // The flagship post carries a multi-section block body (§11): text, a code
  // sample, a quote and a divider. Cover/inline images are added by hand in the
  // admin since seeding uploads needs binary assets.
  await payload.create({
    collection: 'posts',
    data: {
      title: 'Building a CMS-Driven Portfolio',
      excerpt: 'Why I moved every piece of content behind a self-hosted CMS.',
      tags: [tags['Next.js'], tags['Design']],
      ...(authorId ? { author: authorId } : {}),
      content: [
        {
          blockType: 'richText',
          content: richText(
            'I wanted every word on this site to be editable without a deploy. A block-based editor makes that possible while keeping the layout consistent.',
          ),
        },
        {
          blockType: 'code',
          language: 'ts',
          filename: 'blocks.ts',
          code: "export const blocks = ['richText', 'image', 'code', 'quote'] as const",
        },
        {
          blockType: 'quote',
          quote: 'Content is a product, not an afterthought.',
          attribution: 'Every CMS ever',
        },
        { blockType: 'divider', style: 'line' },
        {
          blockType: 'richText',
          content: richText(
            'The next posts will mix several images per section — the whole reason for the block model.',
          ),
        },
      ],
      _status: 'published',
      publishedAt: '2026-07-10T00:00:00.000Z',
    },
  })
  await payload.create({
    collection: 'posts',
    data: {
      title: 'Notes on Sparse Attention (Draft)',
      excerpt: 'Working notes that will become a longer write-up.',
      tags: [tags['Machine Learning']],
      ...(authorId ? { author: authorId } : {}),
      _status: 'draft',
    },
  })

  // — Globals —
  await payload.updateGlobal({
    slug: 'profile',
    data: {
      fullName: 'Ming Narongthat',
      headline: 'Engineer · Researcher · Writer',
      availability: 'Open to research collaborations',
      bio: richText(
        'I build software and study machine learning. This site is my portfolio and blog.',
      ),
      location: 'Bangkok, Thailand',
      email: 'narongthat.thanya@gmail.com',
      socialLinks: [
        { platform: 'GitHub', url: 'https://github.com/example' },
        { platform: 'LinkedIn', url: 'https://linkedin.com/in/example' },
      ],
      ctaButtons: [
        { label: 'View my work', url: '/work' },
        { label: 'Read the blog', url: '/blog' },
      ],
      featuredProjects: [project.id],
      highlightStats: [
        { label: 'Years experience', value: '8+' },
        { label: 'Publications', value: '5' },
      ],
    },
  })

  await payload.updateGlobal({
    slug: 'site-settings',
    data: {
      navLinks: [
        { label: 'Work', url: '/work' },
        { label: 'Research', url: '/research' },
        { label: 'Credentials', url: '/credentials' },
        { label: 'Blog', url: '/blog' },
        { label: 'Events', url: '/events' },
        { label: 'Contact', url: '/contact' },
      ],
      footerText: '© Ming Narongthat. Built with Next.js and Payload.',
      socialLinks: [{ platform: 'GitHub', url: 'https://github.com/example' }],
      defaultTheme: 'system',
    },
  })

  payload.logger.info('Seed complete.')
}

process.exit(0)
