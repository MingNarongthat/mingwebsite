import type { Block } from 'payload'

/**
 * The nine content blocks from spec §6. Each is a Payload `Block`; its React
 * renderer lives beside this file and is dispatched by <BlockRenderer />.
 *
 * `blockType` slugs here are the contract with the renderer — keep them and the
 * switch in BlockRenderer.tsx in sync.
 */

export const RichTextBlock: Block = {
  slug: 'richText',
  interfaceName: 'RichTextBlock',
  labels: { singular: 'Rich Text', plural: 'Rich Text' },
  fields: [{ name: 'content', type: 'richText', required: true }],
}

export const ImageBlock: Block = {
  slug: 'image',
  interfaceName: 'ImageBlock',
  labels: { singular: 'Image', plural: 'Images' },
  fields: [
    { name: 'image', type: 'upload', relationTo: 'media', required: true },
    { name: 'caption', type: 'text' },
    {
      name: 'size',
      type: 'select',
      defaultValue: 'full',
      options: [
        { label: 'Full width', value: 'full' },
        { label: 'Wide', value: 'wide' },
        { label: 'Inline', value: 'inline' },
      ],
    },
  ],
}

export const ImageGalleryBlock: Block = {
  slug: 'imageGallery',
  interfaceName: 'ImageGalleryBlock',
  labels: { singular: 'Image Gallery', plural: 'Image Galleries' },
  fields: [
    {
      name: 'images',
      type: 'array',
      minRows: 2,
      maxRows: 10,
      required: true,
      labels: { singular: 'Image', plural: 'Images' },
      fields: [{ name: 'image', type: 'upload', relationTo: 'media', required: true }],
    },
    {
      name: 'layout',
      type: 'select',
      defaultValue: 'grid',
      options: [
        { label: 'Grid', value: 'grid' },
        { label: 'Carousel', value: 'carousel' },
        { label: 'Masonry', value: 'masonry' },
      ],
    },
    { name: 'caption', type: 'text' },
  ],
}

export const CodeBlock: Block = {
  slug: 'code',
  interfaceName: 'CodeBlock',
  labels: { singular: 'Code', plural: 'Code Blocks' },
  fields: [
    {
      name: 'language',
      type: 'select',
      defaultValue: 'ts',
      options: [
        { label: 'TypeScript', value: 'ts' },
        { label: 'JavaScript', value: 'js' },
        { label: 'TSX', value: 'tsx' },
        { label: 'Python', value: 'python' },
        { label: 'Bash', value: 'bash' },
        { label: 'JSON', value: 'json' },
        { label: 'CSS', value: 'css' },
        { label: 'HTML', value: 'html' },
        { label: 'SQL', value: 'sql' },
        { label: 'Markdown', value: 'md' },
        { label: 'Plain text', value: 'text' },
      ],
    },
    { name: 'code', type: 'code', required: true },
    { name: 'filename', type: 'text' },
  ],
}

export const QuoteBlock: Block = {
  slug: 'quote',
  interfaceName: 'QuoteBlock',
  labels: { singular: 'Quote', plural: 'Quotes' },
  fields: [
    { name: 'quote', type: 'textarea', required: true },
    { name: 'attribution', type: 'text' },
  ],
}

export const VideoEmbedBlock: Block = {
  slug: 'videoEmbed',
  interfaceName: 'VideoEmbedBlock',
  labels: { singular: 'Video Embed', plural: 'Video Embeds' },
  fields: [
    {
      name: 'url',
      type: 'text',
      required: true,
      admin: { description: 'YouTube or Vimeo URL.' },
    },
    { name: 'caption', type: 'text' },
  ],
}

export const CalloutBlock: Block = {
  slug: 'callout',
  interfaceName: 'CalloutBlock',
  labels: { singular: 'Callout', plural: 'Callouts' },
  fields: [
    {
      name: 'variant',
      type: 'select',
      defaultValue: 'info',
      options: [
        { label: 'Info', value: 'info' },
        { label: 'Warning', value: 'warn' },
        { label: 'Tip', value: 'tip' },
      ],
    },
    { name: 'body', type: 'richText', required: true },
  ],
}

export const DividerBlock: Block = {
  slug: 'divider',
  interfaceName: 'DividerBlock',
  labels: { singular: 'Divider', plural: 'Dividers' },
  fields: [
    {
      name: 'style',
      type: 'select',
      defaultValue: 'line',
      options: [
        { label: 'Line', value: 'line' },
        { label: 'Dots', value: 'dots' },
        { label: 'Space', value: 'space' },
      ],
    },
  ],
}

/**
 * Blocks allowed inside a column. Excludes `columns` itself and galleries so a
 * layout can't nest into an unmanageable depth (Payload §6 "nestable").
 */
const columnInnerBlocks: Block[] = [
  RichTextBlock,
  ImageBlock,
  CodeBlock,
  QuoteBlock,
  CalloutBlock,
  VideoEmbedBlock,
  DividerBlock,
]

export const ColumnsBlock: Block = {
  slug: 'columns',
  interfaceName: 'ColumnsBlock',
  labels: { singular: 'Columns', plural: 'Column Layouts' },
  fields: [
    {
      name: 'columns',
      type: 'array',
      minRows: 2,
      maxRows: 3,
      required: true,
      labels: { singular: 'Column', plural: 'Columns' },
      fields: [{ name: 'content', type: 'blocks', blocks: columnInnerBlocks }],
    },
  ],
}

/** Every top-level block, in the order they appear in the admin's add menu. */
export const contentBlocks: Block[] = [
  RichTextBlock,
  ImageBlock,
  ImageGalleryBlock,
  CodeBlock,
  QuoteBlock,
  VideoEmbedBlock,
  CalloutBlock,
  DividerBlock,
  ColumnsBlock,
]
