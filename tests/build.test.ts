// @vitest-environment node
// Checks the built site in build/client. Run `yarn build` first, then `yarn test:build`.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "vitest";
import { profile, SITE_URL } from "../src/content/profile";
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
    expect.arrayContaining(["/", "/work", "/writing", "/lab", "/about", "/resume", "/work-with-me"])
  );
});

test.each(["/", "/about"])("%s describes Amin as structured data", (path) => {
  const json = /<script type="application\/ld\+json">(.*?)<\/script>/s.exec(readPage(path))?.[1];
  expect(JSON.parse(json ?? "{}")).toMatchObject({
    "@type": "ProfilePage",
    url: new URL(path, SITE_URL).href,
    mainEntity: {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: profile.name,
      jobTitle: profile.title,
      worksFor: { "@type": "Organization", name: profile.employer },
      address: { "@type": "PostalAddress", addressLocality: "Vadodara", addressRegion: "Gujarat", addressCountry: "IN" },
      knowsAbout: expect.arrayContaining(["System design", "React", "Node.js"]),
      sameAs: profile.links.map(({ href }) => href),
    },
  });
});

// Directive names are case-insensitive, and crawlers accept leading spaces.
const blocks = (robots: string) => /^[ \t]*disallow[ \t]*:[ \t]*[^\s#]/im.test(robots);

test.each(["Disallow: /", "disallow: /", "  Disallow : /private"])("the crawler check catches %j", (rule) => {
  expect(blocks(`User-agent: *\n${rule}\n`)).toBe(true);
});

test("robots.txt blocks no crawler", () => {
  expect(blocks("User-agent: *\nDisallow:\n# Disallow: /\n")).toBe(false);
  expect(blocks(read("robots.txt"))).toBe(false);
});

test("llms.txt states the facts and links only real pages", () => {
  const text = read("llms.txt");
  for (const fact of [profile.name, profile.title, profile.employer, profile.location, profile.email]) {
    expect(text).toContain(fact);
  }
  const paths = [...text.matchAll(/\]\((https?:[^)]+)\)/g)]
    .map((match) => new URL(match[1]))
    .filter((url) => url.origin === SITE_URL)
    .map((url) => url.pathname);
  expect(paths).toContain("/work-with-me");
  expect(publicPaths()).toEqual(expect.arrayContaining(paths));
});

test("the sharing image is a 1200 by 630 PNG", () => {
  const png = readFileSync("build/client/og.png");
  expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 630]);
});

// The CSS minifier once turned the shared animation settings into "animation: none".
test("the jobs in the home page drawing still move after the CSS is minified", () => {
  const css = readdirSync("build/client/assets")
    .filter((file) => file.endsWith(".css"))
    .map((file) => read(join("assets", file)))
    .join("");
  expect(css).toMatch(/\.job\{[^}]*animation-duration:4\.6s/);
  expect(css).not.toMatch(/\.job\{[^}]*animation:none/);
});
