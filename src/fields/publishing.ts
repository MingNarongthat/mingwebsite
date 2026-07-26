import type { Field } from 'payload'

/**
 * Sidebar publishing controls shared by Projects, Research and Posts.
 *
 * Draft-vs-published is Payload's native `_status` (enabled via
 * `versions.drafts`), surfaced as the Save Draft / Publish buttons. `archived`
 * is the separate "retired but keep it" state the frontend filters out of
 * listings; `publishedAt` is the display date.
 */
export const archivedField: Field = {
  name: 'archived',
  type: 'checkbox',
  defaultValue: false,
  admin: {
    position: 'sidebar',
    description: 'Hide from listings without deleting.',
  },
}

export const publishedAtField: Field = {
  name: 'publishedAt',
  type: 'date',
  admin: { position: 'sidebar' },
}
