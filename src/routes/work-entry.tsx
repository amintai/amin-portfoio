import { data } from "react-router";
import type { Route } from "./+types/work-entry";
import { Arrow } from "../components/Arrow";
import { Contents } from "../components/Contents";
import { EntryTitle, titleTransition } from "../components/EntryTitle";
import { PageLink } from "../components/PageLink";
import { Prose } from "../components/Prose";
import { readEntries } from "../lib/content.server";
import { pageMeta } from "../lib/meta";

export function loader({ params }: Route.LoaderArgs) {
  const entries = readEntries("work");
  const index = entries.findIndex(({ slug }) => slug === params.slug);
  if (index === -1) throw data(null, { status: 404 });
  const { slug, title } = entries[(index + 1) % entries.length];
  return { entry: entries[index], next: entries.length > 1 ? { slug, title } : null };
}

export const meta = ({ loaderData }: Route.MetaArgs) =>
  loaderData
    ? pageMeta({
        title: loaderData.entry.title,
        description: loaderData.entry.summary,
        path: `/work/${loaderData.entry.slug}`,
      })
    : [{ title: "Page not found | Amin Tai" }];

export default function WorkEntry({ loaderData: { entry, next } }: Route.ComponentProps) {
  return (
    <article>
      <div className="page-head">
        <PageLink className="back" to="/work">
          <Arrow to="left" />
          All work
        </PageLink>
        <h1 className="title" style={{ viewTransitionName: titleTransition(`/work/${entry.slug}`) }}>
          {entry.title}
        </h1>
        <p>{entry.summary}</p>
        {entry.role && <p className="meta">Role: {entry.role}</p>}
        {entry.status && <p className="meta">Status: {entry.status}</p>}
      </div>
      <div className="reading">
        {entry.sections.length > 1 && <Contents sections={entry.sections} />}
        <Prose html={entry.html} />
      </div>
      {next && (
        <nav className="next row-link" aria-labelledby="next-label">
          <p id="next-label">Next case study</p>
          <EntryTitle href={`/work/${next.slug}`}>{next.title}</EntryTitle>
          <Arrow />
        </nav>
      )}
    </article>
  );
}
