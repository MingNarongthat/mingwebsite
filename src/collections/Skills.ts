import type { CollectionConfig } from 'payload'

import { anyone, authenticated } from '@/access'
import { revalidateAfterChange, revalidateAfterDelete } from '@/hooks/revalidate'

export const Skills: CollectionConfig = {
  slug: 'skills',
  // Owner controls the display sequence via the `order` field.
  defaultSort: 'order',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'category', 'proficiency', 'order'],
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
    {
      type: 'row',
      fields: [
        {
          name: 'category',
          type: 'select',
          admin: { width: '50%' },
          options: [
            { label: 'Language', value: 'language' },
            { label: 'Framework', value: 'framework' },
            { label: 'Tool', value: 'tool' },
            { label: 'Soft skill', value: 'soft-skill' },
          ],
        },
        {
          name: 'proficiency',
          type: 'select',
          admin: { width: '50%' },
          options: [
            { label: 'Beginner', value: 'beginner' },
            { label: 'Intermediate', value: 'intermediate' },
            { label: 'Advanced', value: 'advanced' },
            { label: 'Expert', value: 'expert' },
          ],
        },
      ],
    },
    {
      name: 'icon',
      type: 'text',
      admin: { description: 'Icon name or emoji shown next to the skill.' },
    },
    {
      name: 'order',
      type: 'number',
      defaultValue: 0,
      admin: { description: 'Lower numbers sort first.' },
    },
  ],
}
