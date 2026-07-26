import type { GlobalConfig } from 'payload'

import { anyone, authenticated } from '@/access'
import { linksField } from '@/fields/links'
import { revalidateGlobalAfterChange } from '@/hooks/revalidate'

/** Site-wide chrome and SEO defaults (§5). */
export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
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
          label: 'Navigation',
          fields: [
            linksField('navLinks', { label: 'Nav Links', singular: 'Nav Link' }),
            { name: 'footerText', type: 'textarea' },
          ],
        },
        {
          label: 'Social',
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
          ],
        },
        {
          label: 'SEO & Theme',
          fields: [
            {
              name: 'seoDefaults',
              type: 'group',
              fields: [
                { name: 'metaTitle', type: 'text' },
                { name: 'metaDescription', type: 'textarea' },
                { name: 'ogImage', type: 'upload', relationTo: 'media' },
              ],
            },
            {
              name: 'defaultTheme',
              type: 'select',
              defaultValue: 'system',
              options: [
                { label: 'System', value: 'system' },
                { label: 'Light', value: 'light' },
                { label: 'Dark', value: 'dark' },
              ],
              admin: { description: 'Initial theme before the visitor toggles (§7).' },
            },
          ],
        },
      ],
    },
  ],
}
