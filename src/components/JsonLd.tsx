/**
 * Emits a JSON-LD <script>. The payload is our own serialized object, not user
 * HTML, so the standard structured-data injection pattern is safe here.
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  )
}
