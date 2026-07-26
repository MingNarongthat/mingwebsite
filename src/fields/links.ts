import type { Field } from 'payload'

/**
 * A reusable `{ label, url }` array — repo/demo links on Projects, external
 * links on Research, nav and CTA buttons in the globals. `name` and the labels
 * vary per use, so they're parameters rather than hard-coded.
 */
export const linksField = (
  name: string,
  overrides?: { label?: string; singular?: string },
): Field => ({
  name,
  type: 'array',
  label: overrides?.label,
  labels: overrides?.singular
    ? { singular: overrides.singular, plural: overrides.label ?? name }
    : undefined,
  fields: [
    { name: 'label', type: 'text', required: true },
    { name: 'url', type: 'text', required: true },
  ],
})
