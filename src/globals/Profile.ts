import type { GlobalConfig } from 'payload'

import { anyone, authenticated } from '@/access'
import { linksField } from '@/fields/links'
import { revalidateGlobalAfterChange } from '@/hooks/revalidate'

/** The Home/landing data source (§5). The M4 landing page reads only this. */
export const Profile: GlobalConfig = {
  slug: 'profile',
  access: {
    read: anyone,
    update: authenticated,
  },
  hooks: {
    afterChange: [revalidateGlobalAfterChange],
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Identity',
          fields: [
            { name: 'fullName', type: 'text', required: true },
            { name: 'headline', type: 'text' },
            {
              name: 'availability',
              type: 'text',
              admin: {
                description:
                  'Optional status pill on the home hero, e.g. "Open to research collaborations".',
              },
            },
            { name: 'bio', type: 'richText' },
            {
              type: 'row',
              fields: [
                { name: 'location', type: 'text', admin: { width: '50%' } },
                { name: 'email', type: 'email', admin: { width: '50%' } },
              ],
            },
            { name: 'avatar', type: 'upload', relationTo: 'media' },
            {
              name: 'resumeFile',
              type: 'upload',
              relationTo: 'media',
              admin: { description: 'Downloadable CV (PDF).' },
            },
          ],
        },
        {
          label: 'Links & CTAs',
          fields: [
            {
              name: 'socialLinks',
              type: 'array',
              labels: { singular: 'Social Link', plural: 'Social Links' },
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'platform', type: 'text', required: true, admin: { width: '40%' } },
                    { name: 'url', type: 'text', required: true, admin: { width: '60%' } },
                  ],
                },
              ],
            },
            linksField('ctaButtons', { label: 'CTA Buttons', singular: 'CTA Button' }),
          ],
        },
        {
          label: 'Highlights',
          fields: [
            {
              name: 'featuredProjects',
              type: 'relationship',
              relationTo: 'projects',
              hasMany: true,
              admin: { description: 'Projects to spotlight on the home page.' },
            },
            {
              name: 'highlightStats',
              type: 'array',
              labels: { singular: 'Stat', plural: 'Stats' },
              admin: { description: 'e.g. "10+ years", "50 projects".' },
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'label', type: 'text', required: true, admin: { width: '60%' } },
                    { name: 'value', type: 'text', required: true, admin: { width: '40%' } },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
