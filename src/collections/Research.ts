import type { CollectionConfig } from 'payload'

import { authenticated, authenticatedOrPublished } from '@/access'
import { linksField } from '@/fields/links'
import { slugField } from '@/fields/slug'

/** Same publishing shape as Projects, plus academic fields (§5). */
export const Research: CollectionConfig = {
  slug: 'research',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'institution', 'status', 'publishedAt'],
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
            // Block-based `content` (§6) arrives in M3.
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
    { name: 'publishedAt', type: 'date', admin: { position: 'sidebar' } },
  ],
}
