import type { CollectionConfig } from 'payload'

import { adminOnly, anyone, authenticated } from '@/access'

/**
 * Submissions from the public contact form. Anyone may create (the form posts
 * here); only signed-in users may read them, and only admins delete. The M4
 * route handler adds the real guards — honeypot, Zod validation, rate-limiting
 * (§7, §8) — before it writes; the open `create` here is what lets that route
 * store a message. `createdAt` comes from Payload's built-in timestamps.
 */
export const ContactMessages: CollectionConfig = {
  slug: 'contact-messages',
  admin: {
    useAsTitle: 'subject',
    defaultColumns: ['subject', 'name', 'email', 'read', 'createdAt'],
    group: 'System',
  },
  access: {
    create: anyone,
    read: authenticated,
    update: authenticated,
    delete: adminOnly,
  },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'name', type: 'text', required: true, admin: { width: '50%' } },
        { name: 'email', type: 'email', required: true, admin: { width: '50%' } },
      ],
    },
    { name: 'subject', type: 'text' },
    { name: 'message', type: 'textarea', required: true },
    {
      name: 'read',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar', description: 'Mark once you have handled it.' },
    },
  ],
}
