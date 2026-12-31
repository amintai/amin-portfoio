import { data, Link } from "react-router";
import type { Route } from "./+types/work-entry";
import { Prose } from "../components/Prose";
import { readEntries } from "../lib/content.server";
import { pageMeta } from "../lib/meta";

export function loader({ params }: Route.LoaderArgs) {
  const entry = readEntries("work").find(({ slug }) => slug === params.slug);
  if (!entry) throw data(null, { status: 404 });
  return entry;
}

export const meta = ({ loaderData: entry }: Route.MetaArgs) =>
  entry
    ? pageMeta({ title: entry.title, description: entry.summary, path: `/work/${entry.slug}` })
    : [{ title: "Page not found | Amin Tai" }];

export default function WorkEntry({ loaderData: entry }: Route.ComponentProps) {
  return (
    <article>
      <div className="page-head">
        <h1>{entry.title}</h1>
        <p>{entry.summary}</p>
        {entry.role && <p className="meta">Role: {entry.role}</p>}
        {entry.status && <p className="meta">Status: {entry.status}</p>}
      </div>
      <Prose html={entry.html} />
      <p className="section">
        <Link to="/work">All work</Link>
      </p>
    </article>
  );
}
