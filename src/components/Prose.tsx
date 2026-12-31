/** Renders HTML built from this repository's own Markdown. Never pass it text from visitors. */
export function Prose({ html }: { html: string }) {
  return <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />;
}
