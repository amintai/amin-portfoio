// @vitest-environment node
// Checks the built site in build/client. Run `yarn build` first, then `yarn test:build`.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "vitest";
import { profile, SITE_URL } from "../src/content/profile";
import { parseEntry, publicPaths } from "../src/lib/content.server";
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

test("addresses ending in a slash redirect to the plain address", () => {
  expect(vercel.trailingSlash).toBe(false);
});

// A PNG stores its width and height as 32-bit numbers at bytes 16 and 20.
const pngSize = (file: string) => {
  const png = readFileSync(join("build/client", file));
  return `${png.readUInt32BE(16)}x${png.readUInt32BE(20)}`;
};

test("every page links to the tab and home-screen icons", () => {
  for (const html of [...publicPaths().map(readPage), read("404.html")]) {
    expect(html).toContain('href="/favicon.svg"');
    expect(html).toContain('href="/favicon.png"');
    expect(html).toContain('href="/apple-touch-icon.png"');
  }
  expect(read("favicon.svg")).toContain("<svg");
  expect(pngSize("favicon.png")).toBe("48x48");
  expect(pngSize("apple-touch-icon.png")).toBe("180x180");
});

test("the manifest icons exist at the sizes it gives", () => {
  const { icons } = JSON.parse(read("manifest.json")) as { icons: { src: string; sizes: string }[] };
  expect(icons.map((icon) => icon.sizes)).toEqual(["192x192", "512x512"]);
  for (const icon of icons) expect(pngSize(icon.src)).toBe(icon.sizes);
});

test("drafts appear nowhere in the built site", () => {
  const files = readdirSync("build/client", { recursive: true, withFileTypes: true }).filter((f) => f.isFile());
  expect(files.length).toBeGreaterThan(10);
  const drafts = ["work", "writing"].flatMap((kind) =>
    readdirSync(join("src/content", kind)).flatMap((file) => {
      const { slug, title, draft } = parseEntry(file.slice(0, -3), readFileSync(join("src/content", kind, file), "utf8"));
      return draft ? [slug, title] : [];
    })
  );
  expect(drafts).toContain("example-note");
  for (const file of files) {
    const path = join(file.parentPath, file.name);
    const text = readFileSync(path, "latin1");
    for (const name of drafts) expect(path.includes(name) || text.includes(name), `${name} in ${path}`).toBe(false);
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
      image: new URL(profile.photo.src, SITE_URL).href,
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

test("the portrait is on the about page and in the build", () => {
  expect(readPage("/about")).toContain(`src="${profile.photo.src}"`);
  expect(readFileSync(join("build/client", profile.photo.src)).length).toBeLessThan(150_000);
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
