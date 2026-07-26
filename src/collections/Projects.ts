import type { CollectionConfig } from 'payload'

import { authenticated, authenticatedOrPublished } from '@/access'
import { contentField } from '@/fields/content'
import { linksField } from '@/fields/links'
import { archivedField, publishedAtField } from '@/fields/publishing'
import { slugField } from '@/fields/slug'
import { revalidateAfterChange, revalidateAfterDelete } from '@/hooks/revalidate'
import { livePreviewURL } from '@/lib/livePreview'

export const Projects: CollectionConfig = {
  slug: 'projects',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', '_status', 'featured', 'publishedAt'],
    livePreview: { url: livePreviewURL('work') },
  },
  versions: {
    drafts: { autosave: { interval: 375 } },
    maxPerDoc: 20,
  },
  access: {
    read: authenticatedOrPublished,
    create: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  hooks: {
    afterChange: [revalidateAfterChange],
    afterDelete: [revalidateAfterDelete],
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
            contentField(),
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
    archivedField,
    publishedAtField,
  ],
}
