import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'

import { BlockRenderer } from '@/components/BlockRenderer'
import { QuoteRenderer } from '@/components/blocks/QuoteRenderer'
import { DividerRenderer } from '@/components/blocks/DividerRenderer'

// These renderers are synchronous server components, so they mount directly in
// jsdom. The async ones (code/rich text) are exercised by the build, not here.

describe('QuoteRenderer', () => {
  it('renders the quote and its attribution', () => {
    render(
      <QuoteRenderer
        block={{ blockType: 'quote', quote: 'Stay curious.', attribution: 'Someone' }}
      />,
    )
    expect(screen.getByText('Stay curious.')).toBeDefined()
    expect(screen.getByText(/Someone/)).toBeDefined()
  })
})

describe('DividerRenderer', () => {
  it('renders an <hr> for the line style', () => {
    const { container } = render(
      <DividerRenderer block={{ blockType: 'divider', style: 'line' }} />,
    )
    expect(container.querySelector('hr')).not.toBeNull()
  })

  it('renders spacer (no <hr>) for the space style', () => {
    const { container } = render(
      <DividerRenderer block={{ blockType: 'divider', style: 'space' }} />,
    )
    expect(container.querySelector('hr')).toBeNull()
  })
})

describe('BlockRenderer', () => {
  it('renders an ordered mix of known blocks', () => {
    render(
      <BlockRenderer
        blocks={[
          { blockType: 'quote', quote: 'First.', id: 'a' },
          { blockType: 'divider', style: 'dots', id: 'b' },
        ]}
      />,
    )
    expect(screen.getByText('First.')).toBeDefined()
  })

  it('falls back visibly for an unknown block type instead of crashing', () => {
    render(
      <BlockRenderer
        // @ts-expect-error — deliberately an unregistered block type
        blocks={[{ blockType: 'mystery', id: 'x' }]}
      />,
    )
    expect(screen.getByText(/Unknown block type: mystery/)).toBeDefined()
  })

  it('renders nothing for an empty body', () => {
    const { container } = render(<BlockRenderer blocks={[]} />)
    expect(container.textContent).toBe('')
  })
})
