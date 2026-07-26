import { revalidatePath } from 'next/cache'
import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  GlobalAfterChangeHook,
} from 'payload'

import { pathsForDoc } from '@/lib/revalidate-paths'

/**
 * On-save/on-delete ISR invalidation (§7). We call `revalidatePath` in-process
 * rather than self-POSTing the webhook — same effect, no network hop. Best
 * effort: a revalidation failure must never fail the write, so it's swallowed.
 * (The /api/revalidate route still exists for external triggers.)
 */
function safeRevalidate(paths: string[], slug: string): void {
  for (const path of paths) {
    try {
      revalidatePath(path)
    } catch {
      // Outside a request scope (e.g. the seed script), revalidatePath throws;
      // ignore — those runs don't need cache invalidation.
    }
  }
  void slug
}

export const revalidateAfterChange: CollectionAfterChangeHook = ({ doc, collection }) => {
  safeRevalidate(pathsForDoc(collection.slug, doc?.slug), doc?.slug ?? '')
  return doc
}

export const revalidateAfterDelete: CollectionAfterDeleteHook = ({ doc, collection }) => {
  safeRevalidate(pathsForDoc(collection.slug, doc?.slug), doc?.slug ?? '')
  return doc
}

export const revalidateGlobalAfterChange: GlobalAfterChangeHook = ({ doc, global }) => {
  safeRevalidate(pathsForDoc(global.slug), '')
  return doc
}
