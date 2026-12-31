import { articles } from "../content/articles";
import { concepts } from "../content/concepts";
import { labItems } from "../content/lab";
import { profile, SITE_URL } from "../content/profile";
import { readEntries } from "../lib/content.server";

const link = (label: string, href: string, note?: string) =>
  `- [${label}](${new URL(href, SITE_URL).href})${note ? `: ${note}` : ""}`;

/** A plain-text summary of the site for AI readers, built from the same content as the pages. */
export function loader() {
  const text = [
    `# ${profile.name}`,
    "",
    `> ${profile.summary}`,
    "",
    `${profile.title} at ${profile.employer}, based in ${profile.location}. Email: ${profile.email}`,
    "",
    "## Work",
    link("All work", "/work"),
    ...readEntries("work").map((e) => link(e.title, `/work/${e.slug}`, e.summary)),
    "",
    "## Concepts",
    link("All concepts", "/concepts", "engineering ideas with an example, a fix and what each one costs"),
    ...concepts.map((c) => link(c.name, `/concepts#${c.id}`, `${c.caption} (${c.known})`)),
    "",
    "## Writing",
    link("All writing", "/writing"),
    ...readEntries("writing").map((e) => link(e.title, `/writing/${e.slug}`, e.summary)),
    ...articles.map((a) => link(a.title, a.href, a.source)),
    "",
    "## Lab",
    link("All experiments and open source", "/lab"),
    ...labItems.map((item) => link(item.name, item.links[0].href, item.summary)),
    "",
    "## Work with me",
    link("Work with me", "/work-with-me", "what I do, what I've built and how to contact me"),
    link("About", "/about"),
    link("Resume", "/resume"),
    "",
  ].join("\n");
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
