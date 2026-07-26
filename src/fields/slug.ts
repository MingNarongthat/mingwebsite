import type { Field } from 'payload'

/** Lowercase, hyphenated, ASCII-only — safe in a URL path segment. */
export const slugify = (input: string): string =>
  input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

/**
 * A unique `slug` field that auto-fills from another field (default `title`)
 * when left blank, but stays editable so the owner can override the URL.
 * The value is always normalized through {@link slugify}, whether typed or
 * derived, so a hand-entered slug can't smuggle in spaces or capitals.
 */
export const slugField = (source = 'title'): Field => ({
  name: 'slug',
  type: 'text',
  unique: true,
  index: true,
  admin: {
    position: 'sidebar',
    description: 'URL path. Auto-generated from the title; edit to override.',
  },
  hooks: {
    beforeValidate: [
      ({ value, data }) => {
        if (typeof value === 'string' && value.length > 0) return slugify(value)
        const from = data?.[source]
        return typeof from === 'string' ? slugify(from) : value
      },
    ],
  },
})
