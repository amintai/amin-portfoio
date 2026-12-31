# Portfolio Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the 2024 frontend-developer portfolio with a pre-rendered, content-driven site for a Principal Software Engineer.

**Architecture:** React Router framework mode builds every page to static HTML (`ssr: false` plus `prerender`). Profile, roles, lab items and external articles are typed TypeScript; case studies and notes are Markdown, read with `node:fs` in route loaders at build time. Plain CSS with tokens replaces Bootstrap.

**Tech Stack:** React 19, React Router 7.18.8, Vite 8, Vitest 5, TypeScript 6.0, `marked`, `yaml`, ESLint 10.

**Spec:** `docs/superpowers/specs/2026-12-31-portfolio-design.md`

## Global Constraints

- Package manager: whichever Task 1 confirms (`package.json` currently says `yarn@1.22.22`). Commit exactly one lockfile.
- Pin `react-router`, `@react-router/dev`, `@react-router/node` to `7.18.8`, and `typescript` to `~6.0`. TypeScript 7 is outside the supported range of both React Router 7 and typescript-eslint 8.
- Title "Principal Software Engineer"; employer "Tntra". Headline: "Build what matters. Keep complexity intentional."
- Tokens: `--bg #FBFBFD`, `--text #1B1A22`, `--muted #5C5968`, `--rule #DEDCE6`, `--accent #3F2A8C`. Source Serif 4 headings, Source Sans 3 text, self-hosted. Body 18px, reading width 68ch.
- No client names, internal URLs or infrastructure identifiers. Java/Spring Boot is always "architecture and team delivery".
- Leave out until Amin confirms: phone number, "50% deployment time", "60 to 90 page speed". Never invent trade-offs, lessons, dates or metrics; omit the section instead.
- No deploys and no pushes to `master`. Work on stacked branches `redesign/1-stabilise` to `redesign/6-validation`.

## Review Focus

1. A Markdown file with a missing or misspelled field: the build stops and names the file and field (Task 3).
2. A note still marked draft: absent from pages, sitemap and built files (Tasks 3 and 8).
3. A mistyped or deleted URL: a real 404 page with a way home, without JavaScript (Task 4).
4. An old `/project` or `/blogs` link: lands on the matching new page (Task 4).
5. Phone and keyboard visitors: all navigation reachable, nothing scrolls sideways at 360px (Tasks 4 and 10).

## File Structure

| Path | Responsibility |
|---|---|
| `src/content/{profile,experience,lab,articles,nav}.ts` | Typed facts |
| `src/content/work/*.md`, `src/content/writing/*.md` | Long-form content |
| `src/lib/content.server.ts` | Read, validate and render Markdown |
| `src/lib/meta.ts` | Page metadata and structured data |
| `src/root.tsx`, `src/routes.ts`, `react-router.config.ts` | Shell, routes, pre-render list |
| `src/components/{Header,Footer,EntryList,Prose}.tsx` | Shared UI |
| `src/routes/*.tsx` | One file per page |
| `src/styles/site.css` | Tokens and all styles |
| `public/404.html`, `vercel.json` | Hosting behaviour |

---

### Task 1: Stabilise the Vite migration

**Precondition:** the other session has finished, its `yarn install` has exited, and Amin confirms the working tree is ready. Do not edit alongside it.

**Files:** Modify `src/App.test.jsx`, `src/components/Particle.jsx`, `src/components/Resume/ResumeNew.jsx`, `.gitignore`

- [ ] **Step 1:** Create branch `redesign/1-stabilise`. Confirm the package manager with Amin if more than one lockfile exists. Add `.pnp.*`, `.yarn/`, `.react-router/` and `.playwright-mcp/` to `.gitignore`.
- [ ] **Step 2:** Replace the test with one that describes the site:

```jsx
test("shows the owner's name", () => {
  render(<App />);
  expect(screen.getAllByText(/Amin Tai/).length).toBeGreaterThan(0);
});
```

- [ ] **Step 3:** Run `yarn test`. Enable `test.globals` in `vite.config.js` or import `test` and `expect` from `vitest`.
- [ ] **Step 4:** Fix only what stops the build. These old pages are deleted in Task 5, so if `Particle.jsx` still fails on `react-tsparticles`, make it return `null`; in `ResumeNew.jsx` correct the react-pdf CSS path or drop that import.
- [ ] **Step 5:** Run `yarn build && yarn test`. Expected: both exit 0.
- [ ] **Step 6:** Show Amin the list of files to be committed, then commit: `chore: migrate from Create React App to Vite`.

### Task 2: Type-checking and lint

**Files:** Create `tsconfig.json`, `eslint.config.js`. Modify `package.json`

**Produces:** scripts `typecheck` and `lint`; `yarn verify` runs lint, typecheck and test (not named `check`, which is a built-in Yarn 1 command).

- [ ] **Step 1:** Add dev dependencies `typescript@~6.0`, `@types/react`, `@types/react-dom`, `@types/node`, `eslint`, `typescript-eslint`, `eslint-plugin-react-hooks`.
- [ ] **Step 2:** `tsconfig.json`: `strict`, `noEmit`, `jsx: react-jsx`, `moduleResolution: bundler`, `types: ["vite/client", "node"]`, `rootDirs: [".", "./.react-router/types"]`, including `src`, `*.config.ts` and `.react-router/types`. Existing `.jsx` files are not type-checked.
- [ ] **Step 3:** ESLint flat config with the typescript-eslint and react-hooks recommended rules, ignoring `build` and `.react-router`.
- [ ] **Step 4:** Run `yarn verify`. Expected: exit 0. Commit: `chore: add type-checking and lint`.

### Task 3: Content layer

Branch `redesign/2-foundation`.

**Files:** Create the `src/content/*.ts` files, `src/lib/content.server.ts`, `src/content/work/{environmental-intelligence,regulatory-intelligence}.md`. Test `src/lib/content.test.ts`

**Produces:**

```ts
// profile.ts
export const SITE_URL = "https://amin-portfoio.vercel.app"; // the only place the domain appears
export const profile: { name: string; title: string; employer: string; location: string;
  headline: string; summary: string; email: string;
  links: { label: string; href: string }[]; resumePdf: string | null };
// experience.ts
export type Role = { title: string; start: string; end: string | null; highlights: string[] };
export const roles: Role[]; // newest first, dates as "YYYY-MM"
export const education: { school: string; degree: string; start: string; end: string; cgpa: string };
export const awards: { name: string; detail: string }[];
// lab.ts
export type LabStatus = "Active" | "Experiment" | "Proof of concept" | "Open source" | "Contribution" | "Archived";
export type LabItem = { name: string; status: LabStatus; summary: string; links: { label: string; href: string }[] };
export const labItems: LabItem[];
// articles.ts
export type Article = { title: string; href: string; source: "Medium" | "Tntra" | "LinkedIn"; date: string | null };
export const articles: Article[];
// nav.ts: each page task appends its own entry
export const nav: { label: string; to: string }[];
// content.server.ts
export type Entry = { slug: string; title: string; summary: string; date: string | null;
  status: string | null; role: string | null; draft: boolean; html: string };
export function parseEntry(slug: string, source: string): Entry;
export function readEntries(kind: "work" | "writing", dir?: string): Entry[]; // drafts removed, newest first
export function publicPaths(): string[];
```

- [ ] **Step 1:** Write the failing tests:

```ts
test("names the file and field when front matter is incomplete", () => {
  expect(() => parseEntry("my-note", "---\ntitle: Hi\n---\nBody")).toThrow(/my-note.*summary/);
});
test("rejects unknown fields", () => {
  expect(() => parseEntry("n", "---\ntitle: A\nsummary: B\nsumary: C\n---\n")).toThrow(/sumary/);
});
test("renders Markdown", () => {
  expect(parseEntry("n", "---\ntitle: A\nsummary: B\n---\n## Why").html).toMatch(/<h2.*Why/);
});
test("excludes drafts", () => { // dir is a temp folder with one draft and one published file
  expect(readEntries("writing", dir).map((e) => e.slug)).toEqual(["published"]);
});
test("a missing or empty folder gives no entries", () => {
  expect(readEntries("writing", emptyDir)).toEqual([]);
});
test("roles are continuous and match the resume", () => {
  expect(roles.map((r) => [r.title, r.start, r.end])).toEqual([
    ["Principal Software Engineer", "2026-10", null],
    ["Technical Lead", "2025-04", "2026-10"],
    ["Software Engineer L2", "2023-04", "2025-04"],
    ["Associate Software Engineer", "2021-08", "2023-04"],
  ]);
});
```

- [ ] **Step 2:** Run `yarn test src/lib/content.test.ts`. Expected: FAIL, module not found.
- [ ] **Step 3:** Implement `content.server.ts` with `yaml` and `marked`. Resolve folders from `process.cwd()`. `title` and `summary` are required; `date`, `status`, `role` and `draft` are optional. `publicPaths()` returns the fixed routes that exist so far plus one path per entry.
- [ ] **Step 4:** Fill the typed files from the resume and spec. `resumePdf` is `null`. Role highlights are the resume bullets without the 50% claim. Lab items and labels are the spec's table, with these links: `reviewai.pro`, `github.com/amintai/{react-copyx, micro-frontend-federation-vite, ai-research-automated-workflow, short-video-generator-ai}` and `github.com/supabase/supabase/pull/16623`. Articles, verified on 2026-12-31:

| Date | Source | Title and URL |
|---|---|---|
| 2026-04-04 | Medium | The Future of Buying Decisions: Why Reddit Knows More About Your Next Amazon Purchase Than Amazon… `https://amintai.medium.com/the-future-of-buying-decisions-why-reddit-knows-more-about-your-next-amazon-purchase-than-amazon-d2ca0cd58d4a` |
| 2026-03-19 | Medium | I Spent 5 Years Writing React. Here Are the 7 Things I Wish I Knew at Year One. `https://amintai.medium.com/i-spent-5-years-writing-react-here-are-the-7-things-i-wish-i-knew-at-year-one-bae0c3844ded` |
| 2026-03-02 | Medium | 9 Proven Ways a Fake Reviews Checker Saves Shoppers from Amazon Scams `https://amintai.medium.com/9-proven-ways-a-fake-reviews-checker-saves-shoppers-from-amazon-scams-04d33c7c55d2` |
| 2026-02-26 | Medium | I Analyzed 50 Amazon Products With AI — Here's What I Learned About Fake Reviews `https://amintai.medium.com/i-analyzed-50-amazon-products-with-ai-heres-what-i-learned-about-fake-reviews-ef1aea422898` |
| 2025-07-24 | Medium | Automating Angular App Deployment to Google App Engine — With Jira Magic & a Dash of Fun `https://amintai.medium.com/automating-angular-app-deployment-to-google-app-engine-with-jira-magic-a-dash-of-fun-9ab2be929f72` |
| 2025-01-07 | Medium | Understanding Micro-Frontend Architecture using vite-module-federation: A Beginner's Guide `https://amintai.medium.com/understanding-micro-frontend-architecture-using-vite-module-federation-a-beginners-guide-bbdf62f7569d` |
| 2023-01-23 | Tntra | Destructuring, Resting, and Spread Operators in Modern JavaScript `https://www.tntra.io/blog/destructuring-resting-and-spread-operators-in-javascript/` |
| none | LinkedIn | Call, Bind and Apply Methods in JavaScript `https://www.linkedin.com/pulse/understanding-call-bind-apply-methods-javascript-amin-tai-kyk0f/` |

- [ ] **Step 5:** Write the two case studies using only facts in the spec and resume, with the sections Context, Constraints, Approach, My contribution and Status. Leave out Trade-offs and Lessons until Amin supplies them. The environmental platform's status is "Ongoing". Neither may state an outcome.
- [ ] **Step 6:** Run `yarn verify`. Expected: PASS. Commit: `feat: add typed content layer`.

### Task 4: Pre-rendered shell

**Files:** Create `react-router.config.ts`, `src/routes.ts`, `src/root.tsx`, `src/routes/{home,not-found,sitemap}.tsx`, `src/components/{Header,Footer}.tsx`, `src/lib/meta.ts`, `src/styles/site.css`, `public/404.html`, `vercel.json`, `tests/build.test.ts`, `vitest.build.config.ts`. Modify the Vite config, `package.json`, `public/robots.txt`, `public/manifest.json`. Delete `index.html`, `src/index.jsx`

**Consumes:** `profile`, `SITE_URL`, `nav`, `publicPaths()`

**Produces:**

```ts
export function pageMeta(p: { title: string; description: string; path: string; type?: "website" | "article"; jsonLd?: object }): MetaDescriptor[];
```

Titles are `"<title> | Amin Tai"`; on the home page, `"Amin Tai | Principal Software Engineer"`. Later pages export `loader`, `meta` and a default component, and add their path to `routes.ts`, `publicPaths()` and `nav`.

- [ ] **Step 1:** Write failing tests. `src/lib/meta.test.ts`: `pageMeta` returns a title, description, canonical link, `og:title`, `og:url` and `og:image`, all absolute URLs based on `SITE_URL`. `tests/build.test.ts`, reading `build/client`:

```ts
test("every public path is real HTML with its own title", () => {
  const titles = publicPaths().map((p) => titleOf(readPage(p)));
  expect(titles.every(Boolean)).toBe(true);
  expect(new Set(titles).size).toBe(titles.length);
});
test("the home page works without JavaScript", () => {
  expect(readPage("/")).toContain("Keep complexity intentional.");
});
test("404 page links home and has no scripts", () => {
  const html = read("404.html");
  expect(html).toContain('href="/"');
  expect(html).not.toContain("<script");
});
test("sitemap lists exactly the public paths", () => {
  expect(sitemapUrls()).toEqual(publicPaths().map((p) => new URL(p, SITE_URL).href));
});
test("no template leftovers", () => expect(readPage("/")).not.toMatch(/soumyajit/i));
test("old links redirect permanently", () => {
  expect(vercel.redirects).toEqual([
    { source: "/project", destination: "/work", permanent: true },
    { source: "/blogs", destination: "/writing", permanent: true },
  ]);
});
```

- [ ] **Step 2:** Install `@react-router/dev`, `@react-router/node`, `isbot`, `marked`, `yaml`, `@fontsource-variable/source-serif-4` and `@fontsource-variable/source-sans-3`. In the Vite config use `reactRouter()`, except under Vitest (`process.env.VITEST`), where `react()` stays; remove `build.outDir`.
- [ ] **Step 3:** `react-router.config.ts`: `appDirectory: "src"`, `ssr: false`, `prerender: () => publicPaths().concat("/sitemap.xml")`. Scripts: `dev` is `react-router dev`, `build` is `react-router build`, `typecheck` is `react-router typegen && tsc`, `test:build` is `vitest run --config vitest.build.config.ts`. Exclude `tests/` from the default test run.
- [ ] **Step 4:** Implement `root.tsx` with a skip link, `Header`, `<main id="content">`, `Footer`, `ScrollRestoration` and an error boundary. The header is a plain wrapping list of text links with no hamburger menu; the current page has `aria-current`. The footer has email and profile links. `not-found.tsx` handles `*`. The home route holds only the hero for now.
- [ ] **Step 5:** `vercel.json`: `framework: null`, `buildCommand: "yarn build"`, `outputDirectory: "build/client"`, plus the two redirects. `404.html` is self-contained, uses inline token colours and has `noindex`. `robots.txt` points to the sitemap. The manifest uses Amin's name and `favicon.png`.
- [ ] **Step 6:** Run `yarn verify && yarn build && yarn test:build`. Expected: PASS.
- [ ] **Step 7:** Look at `/` at 360, 768 and 1280px. Name, title, employer and headline are visible without scrolling at 360px, and `document.documentElement.scrollWidth` does not exceed the window width. Commit: `feat: pre-render the site with a new layout`.

### Task 5: Remove the old site

**Files:** Delete `src/App*`, `src/index.css`, `src/style.css`, `src/setupTests.js` if unused, the old `src/components` folders and files, `src/Assets`, `Images`. Modify `package.json`, `README.md`

- [ ] **Step 1:** Run `git grep -nE "Assets/|react-bootstrap|tsparticles|react-icons|typewriter|parallax|react-pdf|github-calendar"` and confirm that only files being deleted match. The 2024 resume in `src/Assets` goes too: it is outdated and shows a phone number.
- [ ] **Step 2:** Delete the files, and remove those packages and `bootstrap` from `package.json`.
- [ ] **Step 3:** Write a README covering setup, commands and how to add a role, lab item, note and case study. The original template's author stays credited in the README and git history.
- [ ] **Step 4:** Run `yarn verify && yarn build && yarn test:build`. Expected: PASS. Commit: `chore: remove the previous site`.

### Task 6: Work

Branch `redesign/3-home-work`.

**Files:** Create `src/routes/{work,work-entry}.tsx`, `src/components/{EntryList,Prose}.tsx`, `src/content/shorter-work.ts`. Test `src/routes/work.test.tsx`

**Produces:** `EntryList({ items }: { items: { title: string; summary: string; href: string; meta?: string }[] })`, `Prose({ html }: { html: string })`, `shorterWork: { title: string; summary: string; role: string; status: string }[]`

- [ ] **Step 1:** Failing tests with `createRoutesStub`: `/work` links to both case studies and shows a role and status for all six entries; `/work/environmental-intelligence` has one `h1`, shows "Ongoing", and has no "Trade-offs" heading while that content is missing.
- [ ] **Step 2:** Implement both. An unknown slug throws a 404 response. Shorter entries: video platform, business estimation platform, manufacturing ERP, pharmaceutical e-commerce, using the resume's wording without the page-speed numbers.
- [ ] **Step 3:** Run `yarn verify && yarn build && yarn test:build`. Expected: PASS. Commit: `feat: add work and case studies`.

### Task 7: Home

**Files:** Modify `src/routes/home.tsx`. Test `src/routes/home.test.tsx`

- [ ] **Step 1:** Failing test: headings appear in the order Selected work, What I focus on, Recent writing, From the lab, Journey, Contact; at most 2 case studies, 3 articles and 3 lab items are shown; the email link is `mailto:amintai157@gmail.com`.
- [ ] **Step 2:** Implement. Focus areas are three short paragraphs, not a tag list: architecture and system design; reliable cloud and async systems; AI-assisted engineering. Lab picks: ReviewAI, React CopyX, micro-frontend federation. "See all" links appear only for pages that exist.
- [ ] **Step 3:** Run `yarn verify && yarn build && yarn test:build`. Expected: PASS. Commit: `feat: complete the home page`.

### Task 8: Writing and Lab

Branch `redesign/4-writing-lab`.

**Files:** Create `src/routes/{writing,writing-entry,lab}.tsx`, `src/content/writing/example-note.md` (`draft: true`). Tests `src/routes/{writing,lab}.test.tsx`; extend `tests/build.test.ts`

- [ ] **Step 1:** Failing tests: `/writing` merges notes and articles newest first, with undated ones last and each source labelled; `/lab` shows all six items with their status; the Supabase item says "navbar". Build test: the text `example-note` appears in no file under `build/client`.
- [ ] **Step 2:** Implement. With no published notes, `/writing` shows only external articles and no empty section. Notes get `Article` structured data.
- [ ] **Step 3:** Run `yarn verify && yarn build && yarn test:build`. Expected: PASS. Commit: `feat: add writing and lab`.

### Task 9: About and Resume

Branch `redesign/5-about-resume`.

**Files:** Create `src/routes/{about,resume}.tsx`. Test `src/routes/about-resume.test.tsx`

- [ ] **Step 1:** Failing tests: `/about` lists the four roles with formatted dates ("Oct 2026 – Present"), education with "9.3/10", and the awards; `/resume` with `resumePdf: null` offers an email request and no PDF link; with a path set, it links to that file.
- [ ] **Step 2:** Implement. The About story follows features, then systems, then team decisions, in first person and about 250 words, using only the brief and resume.
- [ ] **Step 3:** When Amin approves a public PDF, save it as `public/amin-tai-resume.pdf` and set `resumePdf`. Until then leave it `null`.
- [ ] **Step 4:** Run `yarn verify && yarn build && yarn test:build`. Expected: PASS. Commit: `feat: add about and resume`.

### Task 10: Validation

Branch `redesign/6-validation`.

**Files:** Create `public/og.png` (1200×630), `scripts/check-links.mjs`, `src/a11y.test.tsx`. Modify `src/lib/meta.ts`, `src/routes/home.tsx`

- [ ] **Step 1:** Create the sharing image from the site's own type and tokens, with name, title and headline.
- [ ] **Step 2:** Add `Person` structured data to the home page: name, job title, employer, and profile links as `sameAs`. Test that it parses as JSON and matches `profile`.
- [ ] **Step 3:** Add `axe-core` as a dev dependency and test each page component for zero violations. jsdom cannot judge colour contrast, so check that in the browser.
- [ ] **Step 4:** `check-links.mjs` reads every `href` in `build/client`, checks internal ones on disk and external ones over HTTP: 8 at a time, 10-second timeout. LinkedIn, X and Medium often block scripts, so 403, 429 and 999 are reported for manual checking, not failed.
- [ ] **Step 5:** Serve `build/client` and check every page at 360, 768 and 1280px: no console errors, no sideways scrolling, visible focus while tabbing through, readable with JavaScript off.
- [ ] **Step 6:** Run Lighthouse on `/` and one case study. Target 95 or higher in each category; report the real scores either way.
- [ ] **Step 7:** Search the built files for the phone number, "50%", client names and "soumyajit". Expected: none, unless Amin has approved the item.
- [ ] **Step 8:** Commit: `feat: finish metadata and validation`. Give Amin the results and the remaining open items, and ask before any push or deploy.

---

## Search visibility (added after Tasks 1–10 were merged)

**Spec:** `docs/superpowers/specs/2026-12-31-search-visibility-design.md`. Read it with the main spec.

**Constraints:** Branch `redesign/8-search` from the current `master`. Hiring wording is "open to ...", never "looking for a job". No invented skills or availability. No `FAQPage` data. The Global Constraints above still apply, except their branch names.

**Review Focus**

1. Kinds of work or remote preference still unconfirmed: the question is absent, with no empty heading or list (Task 11).
2. A visitor on a 360px phone: the seventh header link wraps without sideways scrolling (Task 11).
3. A draft note: absent from `llms.txt` (Task 12, covered by the existing drafts test).
4. A later `robots.txt` edit that blocks a crawler: the build test fails (Task 12).
5. An AI reader opening one page only: each answer makes sense on its own (Task 11).

### Task 11: Work with me

**Files:** Create `src/content/answers.ts`, `src/routes/work-with-me.tsx`, `src/routes/work-with-me.test.tsx`. Modify `src/content/{profile,nav}.ts`, `src/routes.ts`, `src/routes/home.tsx`, `src/routes/home.test.tsx`, `publicPaths()` in `src/lib/content.server.ts`, `tests/build.test.ts`, `PRODUCT.md` (page list)

**Consumes:** `profile`, `skills` (`content/experience.ts`, `{ area, items }[]`), `labItems`, `shorterWork`, `pageMeta`

**Produces:**

```ts
// profile.ts, two new fields
workTypes: string[];            // [] until Amin confirms
workPreference: string | null;  // a sentence on remote, hybrid or relocation; null until confirmed
// answers.ts
export function answers(p: typeof profile): { question: string; answer: string }[];
```

- [ ] **Step 1:** Write the failing tests:

```tsx
test("leaves out questions with no confirmed answer", () => {
  const q = answers({ ...profile, workTypes: [], workPreference: null }).map((a) => a.question);
  expect(q).not.toContain("What kind of work are you open to?");
  expect(q).toContain("Where are you based?");
});
test("answers confirmed questions", () => {
  const all = answers({ ...profile, workTypes: ["consulting"], workPreference: "Open to remote work." });
  const q = all.map((a) => a.question);
  expect(q).toContain("What kind of work are you open to?");
  expect(q).toContain("Where are you based, and do you work remotely?");
});
// render /work-with-me with createRoutesStub
test("shows title, location, skills, email and profile links", ...);      // every value from `profile` and `skills`
test("shows each answer as an h2 followed by visible text", ...);         // one per answers(profile) item
test("never says looking for a job", () => expect(document.body.textContent).not.toMatch(/looking for a job/i));
// home.test.tsx
test("the contact section links to /work-with-me", ...);
```

- [ ] **Step 2:** Run `yarn test src/routes/work-with-me.test.tsx`. Expected: FAIL, module not found.
- [ ] **Step 3:** Implement. Title "Work with me". The questions, in order: "What do you do?", "What have you built?", "Which technologies do you use?", "Where are you based, and do you work remotely?" ("Where are you based?" while `workPreference` is `null`), "What kind of work are you open to?" (omitted while `workTypes` is empty), "How do I contact you?". Each answer reads on its own, is in first person and is built from content values; the first names Amin and the title. Follow the page-head and prose markup of `routes/about.tsx`. Add the nav entry after "Resume", the path to `publicPaths()`, the path to the "main pages are all built" test, and the link in the home Contact section.
- [ ] **Step 4:** Run `yarn verify && yarn build && yarn test:build && yarn test:links`. Expected: PASS.
- [ ] **Step 5:** Run `yarn preview` and check `/work-with-me` and the header at 360, 768 and 1280px.
- [ ] **Step 6:** Show Amin the page text, then commit: `feat: add work-with-me page`.

### Task 12: Structured data, AI readers and registration

**Files:** Create `src/routes/llms.ts`. Modify `src/lib/{meta.ts,meta.test.ts}`, `src/routes/{home,about}.tsx`, `src/routes.ts`, `react-router.config.ts`, `tests/build.test.ts`

**Consumes:** `profile`, `skills`, `publicPaths()`, `/work-with-me` (Task 11)

**Produces:** `profilePageJsonLd(path: string): Record<string, unknown>` in `meta.ts`, passed to `pageMeta` as `jsonLd`

- [ ] **Step 1:** In `tests/build.test.ts`, replace "the home page describes Amin as structured data" and add the rest:

```ts
test.each(["/", "/about"])("%s describes Amin as structured data", (path) => {
  const json = /<script type="application\/ld\+json">(.*?)<\/script>/s.exec(readPage(path))?.[1];
  expect(JSON.parse(json ?? "{}")).toMatchObject({
    "@type": "ProfilePage",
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
test("robots.txt blocks no crawler", () => {
  expect(read("robots.txt")).not.toMatch(/^Disallow:[ \t]*\S/m);
});
test("llms.txt states the facts and links only real pages", () => {
  const text = read("llms.txt");
  for (const fact of [profile.name, profile.title, profile.employer, profile.location, profile.email]) {
    expect(text).toContain(fact);
  }
  const paths = [...text.matchAll(/\]\((https?:[^)]+)\)/g)]
    .map((m) => new URL(m[1]))
    .filter((url) => url.origin === SITE_URL)
    .map((url) => url.pathname);
  expect(paths).toContain("/work-with-me");
  expect(publicPaths()).toEqual(expect.arrayContaining(paths));
});
```

- [ ] **Step 2:** Run `yarn build && yarn test:build`. Expected: FAIL on structured data and `llms.txt`.
- [ ] **Step 3:** Implement. `knowsAbout` is `skills.flatMap(({ items }) => items.split(/, |\. /))`. `llms.txt` is a resource route like `sitemap.ts`, added to the pre-render list and left out of `publicPaths()`: `# <name>`, the summary, title, employer, location and email, then "Work", "Writing", "Lab" and "Work with me" link lists with absolute URLs, all from content. Update `meta.test.ts` for the new function.
- [ ] **Step 4:** Run `yarn verify && yarn build && yarn test:build`. Expected: PASS. Commit: `feat: describe the site to search engines and AI readers`.
- [ ] **Step 5:** Give Amin this list to do once the site is live on its final domain: verify it in Google Search Console and Bing Webmaster Tools and submit `/sitemap.xml`; add the site link to LinkedIn, GitHub, X and Medium from `docs/brand/profile-copy.md`. If the domain is not `SITE_URL`, change `SITE_URL` and `public/robots.txt` first.
