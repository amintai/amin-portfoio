import type { Lesson } from "../content/lab";
import type { Link as ExternalLink } from "../content/profile";
import { Arrow } from "./Arrow";
import { Cover } from "./Cover";
import { EntryTitle } from "./EntryTitle";
import { PageLink } from "./PageLink";

export type ListItem = {
  title: string;
  summary?: string;
  href?: string;
  meta?: string[];
  links?: ExternalLink[];
  lesson?: Lesson;
  /** The name of a picture in covers.tsx. */
  cover?: string;
};

type Props = {
  items: ListItem[];
  /** Keeps headings in order on each page. */
  level: 2 | 3;
  /** Cards put the pictures first, side by side. Rows suit longer lists. */
  layout?: "rows" | "cards";
};

/** Things to read or visit. */
export function EntryList({ items, level, layout = "rows" }: Props) {
  const Heading = level === 2 ? "h2" : "h3";
  return (
    <ul className={layout === "cards" ? `cards cards-${items.length}` : "entries"}>
      {items.map(({ title, summary, href, cover, meta = [], links = [], lesson }) => (
        <li
          className={[layout === "cards" ? "card" : "row", cover && "has-cover", href && "row-link"].filter(Boolean).join(" ")}
          key={href ?? title}
        >
          {cover && (
            <div className="frame">
              <Cover name={cover} />
            </div>
          )}
          <div className="row-title">
            <Heading>
              {!href && title}
              {href?.startsWith("/") && <EntryTitle href={href}>{title}</EntryTitle>}
              {href && !href.startsWith("/") && <a href={href}>{title}</a>}
            </Heading>
            {meta.map((line) => (
              <p className="meta" key={line}>
                {line}
              </p>
            ))}
          </div>
          {(summary || links.length > 0) && (
            <div className="row-text">
              {summary && <p>{summary}</p>}
              {lesson && (
                <div className="lesson">
                  <p>
                    <strong>The problem:</strong> {lesson.problem}
                  </p>
                  <p>
                    <strong>What I did:</strong> {lesson.change}
                  </p>
                </div>
              )}
              {links.length > 0 && (
                <div className="links">
                  {links.map(({ label, href: to }) => {
                    const text = (
                      <>
                        {label}
                        <span className="visually-hidden">, {title}</span>
                      </>
                    );
                    return to.startsWith("/") ? (
                      <PageLink key={to} to={to}>
                        {text}
                      </PageLink>
                    ) : (
                      <a key={to} href={to}>
                        {text}
                      </a>
                    );
                  })}
                </div>
              )}
            </div>
          )}
          {href && <Arrow to={href.startsWith("/") ? "right" : "out"} />}
        </li>
      ))}
    </ul>
  );
}
