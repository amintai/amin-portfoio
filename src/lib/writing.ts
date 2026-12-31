import type { Article } from "../content/articles";
import type { Entry } from "./content.server";
import { formatDate } from "./dates";

export type WritingItem = {
  title: string;
  href: string;
  source: Article["source"] | "Note";
  date: string | null;
  summary?: string;
  cover?: string;
};

/** Notes on this site and articles published elsewhere, newest first; undated ones come last. */
export function mergeWriting(notes: Entry[], articles: Article[]): WritingItem[] {
  const items: WritingItem[] = [
    ...notes.map(({ slug, title, summary, date, cover }) => ({
      title,
      summary,
      date,
      cover: cover ?? undefined,
      href: `/writing/${slug}`,
      source: "Note" as const,
    })),
    ...articles,
  ];
  return items.sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
}

export const writingMeta = ({ source, date }: WritingItem) =>
  date ? `${source} · ${formatDate(date)}` : source;
