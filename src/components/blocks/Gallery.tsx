'use client'

import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'

import { toImageSrc } from '@/lib/image'

export type GalleryImage = {
  url: string
  alt: string
  width?: number | null
  height?: number | null
}

/**
 * Responsive gallery (grid / carousel / masonry) with a click-to-open lightbox
 * (brief §5.5, §8): keyboard arrows + Escape, a focus trap, an image counter and
 * the alt text as a caption. Backdrop click closes.
 */
export function Gallery({
  images,
  layout = 'grid',
  caption,
}: {
  images: GalleryImage[]
  layout?: 'grid' | 'carousel' | 'masonry'
  caption?: string | null
}) {
  const [open, setOpen] = useState<number | null>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const lastFocused = useRef<HTMLElement | null>(null)

  const close = useCallback(() => setOpen(null), [])
  const show = (i: number) => {
    lastFocused.current = document.activeElement as HTMLElement
    setOpen(i)
  }

  const go = useCallback(
    (delta: number) =>
      setOpen((cur) => (cur === null ? cur : (cur + delta + images.length) % images.length)),
    [images.length],
  )

  useEffect(() => {
    if (open === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      else if (e.key === 'ArrowRight') go(1)
      else if (e.key === 'ArrowLeft') go(-1)
      else if (e.key === 'Tab') {
        // Simple focus trap: keep focus inside the dialog.
        const focusable = dialogRef.current?.querySelectorAll<HTMLElement>('button')
        if (!focusable || focusable.length === 0) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    dialogRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      lastFocused.current?.focus()
    }
  }, [open, close, go])

  const containerClass =
    layout === 'carousel'
      ? 'flex snap-x snap-mandatory gap-4 overflow-x-auto'
      : layout === 'masonry'
        ? 'columns-2 gap-4 md:columns-3 [&>*]:mb-4'
        : 'grid grid-cols-2 gap-4 md:grid-cols-3'

  const itemClass = layout === 'carousel' ? 'w-72 shrink-0 snap-start' : ''

  return (
    <figure>
      <ul className={containerClass}>
        {images.map((img, i) => (
          <li key={img.url} className={itemClass}>
            <button
              type="button"
              onClick={() => show(i)}
              className="group block w-full overflow-hidden rounded-lg focus-visible:ring-2 focus-visible:ring-accent"
              aria-label={`Open image ${i + 1} of ${images.length}${img.alt ? `: ${img.alt}` : ''}`}
            >
              <Image
                src={toImageSrc(img.url)}
                alt={img.alt}
                width={img.width ?? 800}
                height={img.height ?? 600}
                sizes="(min-width: 768px) 33vw, 50vw"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
              />
            </button>
          </li>
        ))}
      </ul>
      {caption && (
        <figcaption className="mt-2 text-center text-sm text-(--color-muted)">{caption}</figcaption>
      )}

      {open !== null && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={`Image ${open + 1} of ${images.length}`}
          tabIndex={-1}
          onClick={(e) => {
            if (e.target === e.currentTarget) close()
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
        >
          <div className="flex w-full items-center justify-between text-sm text-white/80">
            <span aria-live="polite">
              {open + 1} / {images.length}
            </span>
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="rounded-md px-3 py-2 text-2xl leading-none hover:bg-white/10"
            >
              ✕
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center">
            <Image
              src={toImageSrc(images[open].url)}
              alt={images[open].alt}
              width={images[open].width ?? 1600}
              height={images[open].height ?? 1200}
              sizes="100vw"
              className="max-h-[80vh] w-auto object-contain"
            />
          </div>

          {images.length > 1 && (
            <div className="flex w-full items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous image"
                className="rounded-full bg-white/10 px-4 py-2 text-white hover:bg-white/20"
              >
                ←
              </button>
              {images[open].alt && (
                <p className="max-w-lg truncate text-center text-sm text-white/80">
                  {images[open].alt}
                </p>
              )}
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next image"
                className="rounded-full bg-white/10 px-4 py-2 text-white hover:bg-white/20"
              >
                →
              </button>
            </div>
          )}
        </div>
      )}
    </figure>
  )
}
