import type { Access, CollectionConfig, FieldAccess } from 'payload'

const isAdmin: Access = ({ req: { user } }) => user?.role === 'admin'
const isAdminField: FieldAccess = ({ req: { user } }) => user?.role === 'admin'

/** Admins manage everyone; an editor may still read and update themselves. */
const isAdminOrSelf: Access = ({ req: { user } }) => {
  if (!user) return false
  if (user.role === 'admin') return true
  return { id: { equals: user.id } }
}

export const Users: CollectionConfig = {
  slug: 'users',
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['email', 'name', 'role'],
  },
  auth: true,
  access: {
    // Payload exempts first-user creation from `create`, so /admin is still
    // usable on a fresh database.
    create: isAdmin,
    read: isAdminOrSelf,
    update: isAdminOrSelf,
    delete: isAdmin,
    admin: ({ req: { user } }) => Boolean(user),
  },
  fields: [
    {
      name: 'name',
      type: 'text',
    },
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'admin',
      options: [
        { label: 'Admin', value: 'admin' },
        { label: 'Editor', value: 'editor' },
      ],
      // Without this an editor could use their self-update right (above) to
      // promote themselves to admin.
      access: {
        create: isAdminField,
        update: isAdminField,
      },
    },
  ],
}
