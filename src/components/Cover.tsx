import { drawings, screenshots } from "./covers";

/** The picture for a piece of work or writing. Drawings are decoration, since the title is always beside them. */
export function Cover({ name }: { name: string }) {
  if (Object.hasOwn(screenshots, name)) {
    const { src, alt } = screenshots[name];
    return <img className="cover" src={src} alt={alt} width="1080" height="720" loading="lazy" decoding="async" />;
  }
  if (!Object.hasOwn(drawings, name)) throw new Error(`There is no cover called "${name}"`);
  return (
    <svg className="cover" viewBox="0 0 300 200" aria-hidden="true">
      {drawings[name]}
    </svg>
  );
}
