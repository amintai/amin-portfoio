import { Link } from "react-router";
import type { Link as ExternalLink } from "../content/profile";

export type ListItem = {
  title: string;
  summary?: string;
  href?: string;
  meta?: string[];
  links?: ExternalLink[];
};

/** A ruled list of things to read or visit. `level` keeps headings in order on each page. */
export function EntryList({ items, level }: { items: ListItem[]; level: 2 | 3 }) {
  const Heading = level === 2 ? "h2" : "h3";
  return (
    <ul className="entries">
      {items.map(({ title, summary, href, meta = [], links = [] }) => (
        <li key={href ?? title}>
          <Heading>{href ? <TitleLink href={href}>{title}</TitleLink> : title}</Heading>
          {meta.map((line) => (
            <p className="meta" key={line}>
              {line}
            </p>
          ))}
          {summary && <p>{summary}</p>}
          {links.length > 0 && (
            <div className="links">
              {links.map((link) => (
                <a key={link.href} href={link.href}>
                  {link.label}
                  <span className="visually-hidden">, {title}</span>
                </a>
              ))}
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}

function TitleLink({ href, children }: { href: string; children: string }) {
  return href.startsWith("/") ? <Link to={href}>{children}</Link> : <a href={href}>{children}</a>;
}
