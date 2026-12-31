import { data, useLoaderData, type LoaderFunctionArgs, type MetaArgs } from "react-router";
import { Arrow } from "../components/Arrow";
import { Contents } from "../components/Contents";
import { titleTransition } from "../components/EntryTitle";
import { PageLink } from "../components/PageLink";
import { Prose } from "../components/Prose";
import { profile, SITE_URL } from "../content/profile";
import { readEntries } from "../lib/content.server";
import { formatDate } from "../lib/dates";
import { pageMeta } from "../lib/meta";

export function loader({ params }: LoaderFunctionArgs) {
  const entry = readEntries("writing").find(({ slug }) => slug === params.slug);
  if (!entry) throw data(null, { status: 404 });
  return entry;
}

export const meta = ({ loaderData: entry }: MetaArgs<typeof loader>) =>
  entry
    ? pageMeta({
        title: entry.title,
        description: entry.summary,
        path: `/writing/${entry.slug}`,
        type: "article",
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: entry.title,
          description: entry.summary,
          ...(entry.date && { datePublished: entry.date }),
          author: { "@type": "Person", name: profile.name, url: SITE_URL },
        },
      })
    : [{ title: "Page not found | Amin Tai" }];

// This route is left out while there are no notes, so it uses plain types instead of generated ones.
export default function WritingEntry() {
  const entry = useLoaderData<typeof loader>();
  return (
    <article>
      <div className="page-head">
        <PageLink className="back" to="/writing">
          <Arrow to="left" />
          All writing
        </PageLink>
        <h1 className="title" style={{ viewTransitionName: titleTransition(`/writing/${entry.slug}`) }}>
          {entry.title}
        </h1>
        <p>{entry.summary}</p>
        {entry.date && <p className="meta">{formatDate(entry.date)}</p>}
      </div>
      <div className="reading">
        {entry.sections.length > 1 && <Contents sections={entry.sections} />}
        <Prose html={entry.html} />
      </div>
    </article>
  );
}
