// schema.org structured data as a plain script tag (the approach in Next's JSON-LD guide).
// "<" is escaped so no value can close the tag early.
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
