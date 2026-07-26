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
 * Public visitors see only published documents; signed-in users see drafts too
 * so they can work in the admin. Used by every collection with drafts/versions
 * enabled, where `_status` is Payload's native draft/published flag (§10.3).
 * `archived` is a separate concern the frontend filters out of listings, not an
 * access matter — an archived page is still reachable by its URL.
 */
export const authenticatedOrPublished: Access = ({ req: { user } }) => {
  if (user) return true
  return { _status: { equals: 'published' } }
}
