import type { CollectionConfig } from 'payload'

import { anyone, authenticated } from '@/access'
import { revalidateAfterChange, revalidateAfterDelete } from '@/hooks/revalidate'

export const Certifications: CollectionConfig = {
  slug: 'certifications',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'issuer', 'issueDate', 'expiryDate'],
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
    { name: 'name', type: 'text', required: true },
    { name: 'issuer', type: 'text', required: true },
    {
      type: 'row',
      fields: [
        { name: 'issueDate', type: 'date', admin: { width: '50%' } },
        {
          name: 'expiryDate',
          type: 'date',
          admin: { width: '50%', description: 'Leave blank if it does not expire.' },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'credentialId', type: 'text', admin: { width: '50%' } },
        { name: 'credentialUrl', type: 'text', admin: { width: '50%' } },
      ],
    },
    { name: 'badgeImage', type: 'upload', relationTo: 'media' },
  ],
}
