import type { CollectionConfig } from 'payload'

import { anyone, authenticated } from '@/access'
import { revalidateAfterChange, revalidateAfterDelete } from '@/hooks/revalidate'

export const Publications: CollectionConfig = {
  slug: 'publications',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'venue', 'year', 'type', 'featured'],
  },
  access: {
    read: anyone,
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
    {
      name: 'authors',
      type: 'array',
      labels: { singular: 'Author', plural: 'Authors' },
      fields: [{ name: 'name', type: 'text', required: true }],
    },
    {
      type: 'row',
      fields: [
        { name: 'venue', type: 'text', admin: { width: '60%' } },
        {
          name: 'year',
          type: 'number',
          admin: { width: '20%' },
        },
        {
          name: 'type',
          type: 'select',
          admin: { width: '20%' },
          options: [
            { label: 'Journal', value: 'journal' },
            { label: 'Conference', value: 'conference' },
            { label: 'Preprint', value: 'preprint' },
          ],
        },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'doi', type: 'text', admin: { width: '50%' } },
        { name: 'url', type: 'text', admin: { width: '50%' } },
      ],
    },
    { name: 'pdf', type: 'upload', relationTo: 'media' },
    {
      name: 'citationText',
      type: 'textarea',
      admin: { description: 'Preformatted citation for copy/paste.' },
    },
    { name: 'abstract', type: 'textarea' },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar' },
    },
  ],
}
