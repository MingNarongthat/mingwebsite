import type { Access, FieldAccess } from 'payload'

/** Collection is world-readable (Tags, Media, published reference data). */
export const anyone: Access = () => true

/** Any signed-in CMS user (admin or editor) may act. */
export const authenticated: Access = ({ req: { user } }) => Boolean(user)

/** Admins only. */
export const adminOnly: Access = ({ req: { user } }) => user?.role === 'admin'

/** Admins only, at field level. */
export const adminOnlyField: FieldAccess = ({ req: { user } }) => user?.role === 'admin'

/**
 * Public visitors see only `published` documents; signed-in users see every
 * status (draft/archived) so they can work in the admin. Used by every
 * collection that carries a `status` select.
 *
 * Drafts/versions replace this with Payload's `_status` in M3 (spec §10.3);
 * until then the plain `status` field is the single source of truth.
 */
export const authenticatedOrPublished: Access = ({ req: { user } }) => {
  if (user) return true
  return { status: { equals: 'published' } }
}
