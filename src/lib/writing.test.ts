import { expect, test } from "vitest";
import type { Entry } from "./content.server";
import { mergeWriting } from "./writing";

const note = (slug: string, date: string | null): Entry => ({
  slug, date, title: slug, summary: "S", status: null, role: null, cover: null, draft: false, html: "", sections: [],
});

test("merges notes and articles newest first, with undated ones last", () => {
  const items = mergeWriting(
    [note("middle", "2026-02-01")],
    [
      { title: "undated", href: "https://a.test/", source: "LinkedIn", cover: "land", date: null },
      { title: "oldest", href: "https://b.test/", source: "Tntra", cover: "land", date: "2023-01-01" },
      { title: "newest", href: "https://c.test/", source: "Medium", cover: "land", date: "2026-03-01" },
    ]
  );
  expect(items.map((i) => i.title)).toEqual(["newest", "middle", "oldest", "undated"]);
  expect(items.map((i) => i.source)).toEqual(["Medium", "Note", "Tntra", "LinkedIn"]);
  expect(items[1].href).toBe("/writing/middle");
});
