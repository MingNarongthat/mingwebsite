import type { Field } from 'payload'

import { contentBlocks } from '@/blocks/config'

/**
 * The ordered, reorderable block list that forms a post/project/research body
 * (§6). Shared so all three collections expose the exact same editor.
 */
export const contentField = (): Field => ({
  name: 'content',
  type: 'blocks',
  blocks: contentBlocks,
  admin: {
    description: 'Compose the body from reorderable blocks — text, images, code, and more.',
  },
})
