import { getPayload } from 'payload'
import type { Payload } from 'payload'

import config from '@/payload.config'

/**
 * Every read of CMS content goes through this module — pages must not import
 * `getPayload` directly. Keeping Payload behind one seam is what makes the
 * "swap the CMS backend" note in the spec (§2) achievable later.
 *
 * Query functions arrive in M2, once the collections exist.
 */
export const getCMS = async (): Promise<Payload> => getPayload({ config: await config })
