import type { Route } from "./+types/writing";
import { EntryList } from "../components/EntryList";
import { articles } from "../content/articles";
import { readEntries } from "../lib/content.server";
import { pageMeta } from "../lib/meta";
import { mergeWriting, writingMeta } from "../lib/writing";

const description =
  "Engineering notes and articles on frontend architecture, delivery, and building products with AI.";

export const loader = () => ({ items: mergeWriting(readEntries("writing"), articles) });

export const meta = () => pageMeta({ title: "Writing", description, path: "/writing" });

export default function Writing({ loaderData }: Route.ComponentProps) {
  return (
    <>
      <div className="page-head">
        <h1>Writing</h1>
        <p>{description}</p>
      </div>
      <EntryList
        level={2}
        items={loaderData.items.map((item) => ({
          title: item.title,
          href: item.href,
          summary: item.summary,
          cover: item.cover,
          meta: [writingMeta(item)],
        }))}
      />
    </>
  );
}
