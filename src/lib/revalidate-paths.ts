/** The public paths affected when a document in `collection` changes. */
export function pathsForDoc(collection: string, slug?: string | null): string[] {
  switch (collection) {
    case 'posts':
      return ['/', '/blog', ...(slug ? [`/blog/${slug}`] : [])]
    case 'projects':
      return ['/', '/work', ...(slug ? [`/work/${slug}`] : [])]
    case 'research':
      return ['/research', ...(slug ? [`/research/${slug}`] : [])]
    case 'publications':
    case 'certifications':
    case 'skills':
      return ['/credentials']
    case 'profile':
      return ['/']
    case 'site-settings':
      return ['/'] // header/footer are on every page, but '/' plus the layout suffices
    default:
      return []
  }
}
