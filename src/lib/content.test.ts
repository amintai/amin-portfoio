// @vitest-environment node
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { expect, test, vi } from "vitest";
import { roles } from "../content/experience";
import { parseEntry, publicPaths, readEntries } from "./content.server";

const folder = (files: Record<string, string>) => {
  const dir = mkdtempSync(join(tmpdir(), "content-"));
  for (const [name, text] of Object.entries(files)) writeFileSync(join(dir, name), text);
  return dir;
};

test("names the file and field when front matter is incomplete", () => {
  expect(() => parseEntry("my-note", "---\ntitle: Hi\n---\nBody")).toThrow(/my-note.*summary/);
});

test("rejects unknown fields", () => {
  expect(() => parseEntry("n", "---\ntitle: A\nsummary: B\nsumary: C\n---\n")).toThrow(/n.*sumary/);
});

test("rejects a draft flag that is not true or false", () => {
  expect(() => parseEntry("n", '---\ntitle: A\nsummary: B\ndraft: "yes"\n---\n')).toThrow(/draft/);
});

test("rejects a date that is not YYYY-MM-DD", () => {
  expect(() => parseEntry("n", "---\ntitle: A\nsummary: B\ndate: March 2026\n---\n")).toThrow(/date/);
});

test("rejects a date that does not exist", () => {
  for (const date of ["2026-13-45", "2026-02-30"]) {
    expect(() => parseEntry("n", `---\ntitle: A\nsummary: B\ndate: ${date}\n---\n`)).toThrow(/^n: .*date/);
  }
});

test("rejects a file without front matter", () => {
  expect(() => parseEntry("bare", "# Just text")).toThrow(/bare.*front matter/);
});

test("names the file when the front matter cannot be read", () => {
  expect(() => parseEntry("colon", "---\ntitle: A\nsummary: One: two\n---\n")).toThrow(/^colon: .*quotes/);
});

test("renders Markdown", () => {
  expect(parseEntry("n", "---\ntitle: A\nsummary: B\n---\n## Why").html).toMatch(/<h2.*Why/);
});

test("accepts Windows line endings", () => {
  expect(parseEntry("n", "---\r\ntitle: A\r\nsummary: B\r\n---\r\nBody").title).toBe("A");
});

test("excludes drafts and sorts newest first", () => {
  const dir = folder({
    "old.md": "---\ntitle: Old\nsummary: S\ndate: 2025-01-01\n---\n",
    "new.md": "---\ntitle: New\nsummary: S\ndate: 2026-01-01\n---\n",
    "hidden.md": "---\ntitle: Hidden\nsummary: S\ndraft: true\n---\n",
  });
  expect(readEntries("writing", dir).map((e) => e.slug)).toEqual(["new", "old"]);
});

test("shows drafts on request, but never in a production build", () => {
  const dir = folder({ "hidden.md": "---\ntitle: Hidden\nsummary: S\ndraft: true\n---\n" });
  vi.stubEnv("SHOW_DRAFTS", "1");
  expect(readEntries("writing", dir)).toHaveLength(1);
  vi.stubEnv("NODE_ENV", "production");
  expect(readEntries("writing", dir)).toEqual([]);
  vi.unstubAllEnvs();
});

test("a missing or empty folder gives no entries", () => {
  expect(readEntries("writing", folder({}))).toEqual([]);
  expect(readEntries("writing", "/does/not/exist")).toEqual([]);
});

test("the published content is valid", () => {
  const slugs = readEntries("work").map((e) => e.slug);
  expect(publicPaths()).toEqual(expect.arrayContaining(["/", ...slugs.map((s) => `/work/${s}`)]));
});

test("roles are continuous and match the resume", () => {
  expect(roles.map((r) => [r.title, r.start, r.end])).toEqual([
    ["Principal Software Engineer", "2026-10", null],
    ["Technical Lead", "2025-04", "2026-10"],
    ["Software Engineer L2", "2023-04", "2025-04"],
    ["Associate Software Engineer", "2021-08", "2023-04"],
  ]);
});

test("gives each main heading an address and lists them", () => {
  const { html, sections } = parseEntry(
    "n",
    "---\ntitle: A\nsummary: B\n---\n## Cost & `limits`\n\n### Detail\n\n## Content\n\n## Content\n"
  );
  expect(sections).toEqual([
    { id: "section-cost-limits", title: "Cost & limits" },
    { id: "section-content", title: "Content" },
    { id: "section-content-2", title: "Content" },
  ]);
  for (const { id } of sections) expect(html).toContain(`<h2 id="${id}"`);
  expect(html).toContain("<code>limits</code>");
});

test("a heading with no letters still gets an address", () => {
  expect(parseEntry("n", "---\ntitle: A\nsummary: B\n---\n## ???\n").sections).toEqual([
    { id: "section-1", title: "???" },
  ]);
});
