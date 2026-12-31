// @vitest-environment node
// Checks the built site in build/client. Run `yarn build` first, then `yarn test:build`.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "vitest";
import { SITE_URL } from "../src/content/profile";
import { publicPaths } from "../src/lib/content.server";
import vercel from "../vercel.json";

const read = (file: string) => readFileSync(join("build/client", file), "utf8");
const readPage = (path: string) => read(join(path, "index.html"));
const titleOf = (html: string) => /<title>([^<]+)<\/title>/.exec(html)?.[1];

test("every public path is real HTML with its own title", () => {
  const titles = publicPaths().map((path) => titleOf(readPage(path)));
  expect(titles.every(Boolean)).toBe(true);
  expect(new Set(titles).size).toBe(titles.length);
});

test("the home page works without JavaScript", () => {
  expect(readPage("/")).toContain("Keep complexity intentional.");
});

test("the 404 page links home and has no scripts", () => {
  const html = read("404.html");
  expect(html).toContain('href="/"');
  expect(html).not.toContain("<script");
});

test("the sitemap lists exactly the public paths", () => {
  const urls = [...read("sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  expect(urls).toEqual(publicPaths().map((path) => new URL(path, SITE_URL).href));
});

test("robots.txt points at the sitemap", () => {
  expect(read("robots.txt")).toContain(`${SITE_URL}/sitemap.xml`);
});

test("nothing from the original template is left in the page", () => {
  expect(readPage("/")).not.toMatch(/soumyajit/i);
});

test("old links redirect permanently", () => {
  expect(vercel.redirects).toEqual([
    { source: "/project", destination: "/work", permanent: true },
    { source: "/blogs", destination: "/writing", permanent: true },
  ]);
});

test("drafts appear nowhere in the built site", () => {
  const files = readdirSync("build/client", { recursive: true, withFileTypes: true }).filter((f) => f.isFile());
  expect(files.length).toBeGreaterThan(10);
  for (const file of files) {
    const path = join(file.parentPath, file.name);
    expect(path).not.toContain("example-note");
    expect(readFileSync(path, "latin1").includes("Example note"), path).toBe(false);
  }
});

test("the main pages are all built", () => {
  expect(publicPaths()).toEqual(
    expect.arrayContaining(["/", "/work", "/writing", "/lab", "/about", "/resume"])
  );
});
