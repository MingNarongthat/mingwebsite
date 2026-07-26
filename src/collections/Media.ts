import type { CollectionConfig } from 'payload'

import { anyone, authenticated } from '@/access'

export const Media: CollectionConfig = {
  slug: 'media',
  access: {
    read: anyone,
    create: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  upload: {
    // The three widths the frontend requests via next/image (§5, §7). Payload
    // generates each on upload; `full` is capped at 1600w so we never ship a
    // multi-megabyte original to a browser.
    imageSizes: [
      { name: 'thumbnail', width: 400, height: undefined },
      { name: 'card', width: 800, height: undefined },
      { name: 'full', width: 1600, height: undefined },
    ],
    focalPoint: true,
    // Serve the card size in the admin list so the grid stays light.
    adminThumbnail: 'thumbnail',
    mimeTypes: ['image/*', 'application/pdf'],
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
      admin: {
        description: 'Describes the image for screen readers and when it fails to load.',
      },
    },
    {
      name: 'caption',
      type: 'text',
    },
  ],
}
