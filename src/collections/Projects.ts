import type { CollectionConfig } from 'payload'

import { authenticated, authenticatedOrPublished } from '@/access'
import { linksField } from '@/fields/links'
import { slugField } from '@/fields/slug'

export const Projects: CollectionConfig = {
  slug: 'projects',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'status', 'featured', 'publishedAt'],
  },
  access: {
    read: authenticatedOrPublished,
    create: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    slugField('title'),
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [
            { name: 'summary', type: 'textarea' },
            {
              name: 'coverImage',
              type: 'upload',
              relationTo: 'media',
            },
            // The block-based `content` field (§6) is added in M3, when the
            // block configs and <BlockRenderer /> exist. Until then a project's
            // body is just its summary.
          ],
        },
        {
          label: 'Details',
          fields: [
            {
              name: 'techStack',
              type: 'relationship',
              relationTo: 'tags',
              hasMany: true,
              admin: { description: 'Tags reused across Work, Research and Blog.' },
            },
            {
              type: 'row',
              fields: [
                { name: 'role', type: 'text', admin: { width: '50%' } },
                { name: 'timeframe', type: 'text', admin: { width: '50%' } },
              ],
            },
            linksField('links', { label: 'Links', singular: 'Link' }),
          ],
        },
      ],
    },
    // Sidebar publishing controls.
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar' },
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'draft',
      options: [
        { label: 'Draft', value: 'draft' },
        { label: 'Published', value: 'published' },
        { label: 'Archived', value: 'archived' },
      ],
      admin: { position: 'sidebar' },
    },
    {
      name: 'publishedAt',
      type: 'date',
      admin: { position: 'sidebar' },
    },
  ],
}
