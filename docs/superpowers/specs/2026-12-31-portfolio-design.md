# Portfolio website: design

Status: approved by Amin on 2026-12-31, including pre-rendering. Open items at the end still need answers.
This repository is public, so this document contains no client names or confidential detail.

## Intent

Turn the 2024 frontend-developer portfolio into the hub for Amin's work as a Principal Software Engineer. Guiding principle: less self-promotion, more evidence of good engineering.

**Readers:** recruiters (background in seconds), engineering leaders (evidence of judgement), engineers (something worth learning), collaborators (what Amin likes to build).

**Goals**
- Identity is clear within 10-15 seconds of landing.
- Each case study teaches another engineer something.
- Adding a note, project or role means editing content, not components.

**Non-goals:** CMS, backend, database, comments, analytics, dark theme in the first release, changes to social profiles (handled separately; the site stays consistent with the updated LinkedIn and resume).

**Failure would be:** invented metrics or lessons, exposed client detail, planned work described as delivered, or something that reads like a template.

## Approaches

1. **Pre-rendered React Router (proposed).** React Router framework mode with `ssr: false` and `prerender`. Every page is static HTML with its own metadata. Keeps React, Vite and React Router. Costs a routing restructure and the `@react-router/dev` package, whose 7.18.8 release accepts Vite 8.
2. **Client-only app.** Least change, but link previews that do not run JavaScript see one title and description for the whole site.

A different framework is ruled out by the brief.

## Identity

| Item | Decision |
|---|---|
| Name and title | Amin Tai, Principal Software Engineer at Tntra |
| Line | Build what matters. Keep complexity intentional. |
| Sentence | I build software, design systems, and help teams make better engineering decisions. |
| Themes | Architecture and system design; reliable cloud and async systems; AI-assisted engineering |
| Voice | First person, concrete, short sentences, no superlatives or emoji strings |

### Visual system

- **Colour:** near-white background, near-black text, one deep indigo accent. The updated resume already uses indigo, and it is a calmer relative of the current site's purple.
- **Tokens:** `--bg #FBFBFD`, `--text #1B1A22`, `--muted #5C5968`, `--rule #DEDCE6`, `--accent #3F2A8C`.
- **Type:** Source Serif 4 for headings, Source Sans 3 for text, self-hosted. Body text 18px, reading width about 68 characters.
- **Layout:** left-aligned, separated by rules and whitespace rather than cards.
- **Motion:** link and focus states only.
- **Sharing image:** uses the same background, type, accent and line as the site.

## Pages

| Route | Content | Accepted when |
|---|---|---|
| `/` | Intro, 2 selected case studies, focus areas, recent writing, 3 lab items, short journey, contact | Title, employer and line are visible without scrolling on a phone |
| `/work` | Two case studies, then shorter entries | Each entry states Amin's role and current status |
| `/work/:slug` | Context, constraints, approach, decisions, trade-offs, contribution, status, lessons | No section contains unconfirmed content |
| `/writing` | Local notes and external articles, labelled by source | Drafts are absent from the production build |
| `/writing/:slug` | Markdown note | Has its own title, description and Article data |
| `/lab` | Products, experiments, open source | Every item has a status label |
| `/about` | Story, career, education, awards, philosophy | Dates match the resume |
| `/resume` | Short summary and PDF link | Works without JavaScript or an embedded viewer |

`/project` redirects permanently to `/work`, and `/blogs` to `/writing`. Unknown URLs show a real 404 page instead of redirecting home.

Hidden rather than published: any section with missing facts.

### Work entries

- **Environmental Intelligence Platform** (case study, ongoing). Queue-driven assessment workloads with quota controls, bounded batches, retries and stale-job recovery.
- **Regulatory Intelligence Platform** (case study). Framework upgrades, asynchronous email processing, quality-control gating, deployment automation, observability.
- **Shorter entries:** video platform, business estimation platform, manufacturing ERP, pharmaceutical e-commerce.

Java and Spring Boot are always described as architecture and team delivery, as on the resume.

### Lab entries

| Item | Label | Note |
|---|---|---|
| ReviewAI | Active | Link to the product only |
| React CopyX | Open source | On npm |
| Supabase PR #16623 | Contribution | Fixed the active link colour in the website navbar (Aug 2023); say exactly that |
| Micro-frontend federation | Proof of concept | Links to the companion article |
| AI research automation | Experiment | Scheduled feed collection, Gemini report, PDF, chat delivery |
| AI video generation | Experiment | Solo project |

The four older demo projects leave the site; the chat app's repository and demo are both gone.

## Content model

TypeScript is added for content and new components.

- `src/content/profile.ts`: name, title, line, links. The only place these appear.
- `src/content/experience.ts`: role, start, end, highlights.
- `src/content/lab.ts`: name, status, summary, links.
- `src/content/articles.ts`: external articles with title, URL, date, source.
- `src/content/work/*.md` and `src/content/writing/*.md`: front matter with title, summary, date, status, draft.

The build fails on missing required front matter.

## Phases

1. **Stabilise:** finish the Vite migration; build, tests, lint and type-check pass.
2. **Foundation:** pre-rendering, content files, tokens, layout, navigation, redirects.
3. **Home and Work.**
4. **Writing and Lab.**
5. **About and Resume.**
6. **Validation:** metadata, sharing image, structured data, sitemap, robots, accessibility, links, performance.

Each phase is a separate branch. No deploys and no pushes to `master` without approval.

## Acceptance

- Build, tests, lint and type-check pass; no console errors.
- Every route returns its own HTML title, description, canonical URL and sharing image.
- Keyboard navigation works, contrast meets WCAG AA, and layouts hold at 360, 768 and 1280px.
- Internal and external links resolve.
- Title, dates and links match the resume on every page.

## Open items for Amin

1. Whether the PDF should show a phone number publicly.
2. Main domain, needed for canonical URLs.
3. Whether "deployment time reduced by 50%" and "mobile page speed 60 to 90" may appear on the site.
4. One trade-off and one lesson for each case study, and Tntra's agreement to the anonymised versions.
5. A photo for the About page, if wanted.
