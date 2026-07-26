import type { CollectionConfig } from 'payload'

import { authenticated, authenticatedOrPublished } from '@/access'
import { contentField } from '@/fields/content'
import { linksField } from '@/fields/links'
import { archivedField, publishedAtField } from '@/fields/publishing'
import { slugField } from '@/fields/slug'
import { revalidateAfterChange, revalidateAfterDelete } from '@/hooks/revalidate'
import { livePreviewURL } from '@/lib/livePreview'

/** Same publishing shape as Projects, plus academic fields (§5). */
export const Research: CollectionConfig = {
  slug: 'research',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'institution', '_status', 'publishedAt'],
    livePreview: { url: livePreviewURL('research') },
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
              name: 'abstract',
              type: 'textarea',
              admin: { description: 'Longer academic abstract.' },
            },
            { name: 'coverImage', type: 'upload', relationTo: 'media' },
            {
              name: 'paperPdf',
              type: 'upload',
              relationTo: 'media',
              admin: { description: 'The paper as a PDF.' },
            },
            contentField(),
          ],
        },
        {
          label: 'Details',
          fields: [
            {
              name: 'researchArea',
              type: 'relationship',
              relationTo: 'tags',
              hasMany: true,
            },
            { name: 'institution', type: 'text' },
            {
              name: 'collaborators',
              type: 'array',
              labels: { singular: 'Collaborator', plural: 'Collaborators' },
              fields: [{ name: 'name', type: 'text', required: true }],
            },
            linksField('externalLinks', { label: 'External Links', singular: 'Link' }),
          ],
        },
      ],
    },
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
