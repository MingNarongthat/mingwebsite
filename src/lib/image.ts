/**
 * Normalizes a Payload media URL for use with next/image.
 *
 * Payload returns absolute URLs (e.g. `http://localhost:3000/api/media/file/x`)
 * because the config sets a `serverURL`. next/image rejects absolute URLs whose
 * host isn't whitelisted. Since all media is served from our own origin, we
 * strip the origin to a relative path — which matches the `localPatterns` rule
 * in next.config and works on any domain without per-host configuration.
 */
export function toImageSrc(url: string): string {
  try {
    const u = new URL(url)
    return u.pathname + u.search
  } catch {
    // Already a relative path.
    return url
  }
}
