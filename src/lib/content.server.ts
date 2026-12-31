import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { Marked } from "marked";
import { parse } from "yaml";

export type EntrySection = { id: string; title: string };

export type Entry = {
  slug: string;
  title: string;
  summary: string;
  date: string | null;
  status: string | null;
  role: string | null;
  /** The name of a picture in components/covers.tsx. */
  cover: string | null;
  draft: boolean;
  html: string;
  /** The main headings, for the "On this page" links. */
  sections: EntrySection[];
};

const required = ["title", "summary"];
const optionalText = ["date", "status", "role", "cover"];

/** Checks the calendar too: JavaScript would quietly turn 2026-02-30 into 2 March. */
function isRealDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

/** Renders Markdown and gives every main heading an id that can be linked to. */
function renderBody(source: string) {
  const sections: EntrySection[] = [];
  const markdown = new Marked({
    renderer: {
      heading({ tokens, depth }) {
        const inner = this.parser.parseInline(tokens);
        if (depth !== 2) return `<h${depth}>${inner}</h${depth}>\n`;
        const title = this.parser.parseInline(tokens, this.parser.textRenderer);
        const words = title.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "");
        const base = `section-${words || sections.length + 1}`;
        let id = base;
        for (let n = 2; sections.some((section) => section.id === id); n++) id = `${base}-${n}`;
        sections.push({ id, title });
        return `<h2 id="${id}">${inner}</h2>\n`;
      },
    },
  });
  return { html: markdown.parse(source, { async: false }), sections };
}

/** Turns one Markdown file into an entry. Throws an error naming the file and field when it is invalid. */
export function parseEntry(slug: string, source: string): Entry {
  const match = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)([\s\S]*)$/.exec(source);
  if (!match) throw new Error(`${slug}: missing front matter between --- lines`);

  let fields: Record<string, unknown>;
  try {
    fields = parse(match[1]) ?? {};
  } catch (cause) {
    throw new Error(`${slug}: front matter can't be read. Put quotes around text that contains a colon.`, { cause });
  }
  for (const [name, value] of Object.entries(fields)) {
    if (name === "draft") {
      if (typeof value !== "boolean") throw new Error(`${slug}: "draft" must be true or false`);
    } else if (![...required, ...optionalText].includes(name)) {
      throw new Error(`${slug}: unknown field "${name}"`);
    } else if (typeof value !== "string" || !value.trim()) {
      throw new Error(`${slug}: "${name}" must be text`);
    }
  }
  for (const name of required) {
    if (!(name in fields)) throw new Error(`${slug}: missing required field "${name}"`);
  }

  const text = (name: string) => (fields[name] as string | undefined) ?? null;
  const date = text("date");
  if (date && !isRealDate(date)) {
    throw new Error(`${slug}: "date" must be a real date written like 2026-12-31`);
  }

  return {
    slug,
    title: fields.title as string,
    summary: fields.summary as string,
    date,
    status: text("status"),
    role: text("role"),
    cover: text("cover"),
    draft: fields.draft === true,
    ...renderBody(match[2]),
  };
}

/** `SHOW_DRAFTS=1 yarn dev` shows drafts for review. A production build never does. */
const showDrafts = () => process.env.SHOW_DRAFTS === "1" && process.env.NODE_ENV !== "production";

/** Published entries only, newest first; undated entries come last. */
export function readEntries(
  kind: "work" | "writing",
  dir = join(process.cwd(), "src/content", kind)
): Entry[] {
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => parseEntry(file.slice(0, -3), readFileSync(join(dir, file), "utf8")))
    .filter((entry) => !entry.draft || showDrafts())
    .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? "") || a.slug.localeCompare(b.slug));
}

/** Every page that is built and listed in the sitemap. */
export function publicPaths(): string[] {
  return [
    "/",
    "/work",
    ...readEntries("work").map(({ slug }) => `/work/${slug}`),
    "/writing",
    ...readEntries("writing").map(({ slug }) => `/writing/${slug}`),
    "/concepts",
    "/lab",
    "/lab/reviewai",
    "/about",
    "/resume",
    "/work-with-me",
  ];
}
