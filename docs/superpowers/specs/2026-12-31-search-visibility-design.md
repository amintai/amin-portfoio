# Search visibility (SEO, AEO, GEO): design

Status: approved by Amin on 2026-12-31.
Adds to `2026-12-31-portfolio-design.md`. This repository is public.

## Intent

Help recruiters, agencies and companies find Amin, confirm who he is and contact him about work. Search engines and AI assistants should be able to read the site and describe him correctly.

**Goals**
- A search for Amin's name with "software engineer" or "Tntra" leads to the site.
- An AI assistant that reads the site can state his title, employer, location, skills and how to contact him.
- A visitor considering him for work finds those facts on one page.

**Non-goals:** ranking for generic hiring searches, regular content writing, paid ads, analytics.

**Failure would be:** invented skills or availability, keyword stuffing, or wording that pushes engineering evidence below self-promotion.

## Approaches

1. **Foundation:** crawlable pages, metadata, structured data, sitemap, search registration. Mostly helps people who already know the name.
2. **Foundation and hiring signals (chosen by Amin):** adds a page for people considering him for work, direct answers, crawler rules and profile links.
3. **Plus regular articles:** best reach to strangers, slow and needs ongoing writing. Can be added later without rework.

## Design

### Foundation

Already built by the redesign: pre-rendered HTML, per-page title, description, canonical URL and sharing image, sitemap, robots, `Person` and `Article` data, Lighthouse check. Additions:

- Home and About use `ProfilePage` data wrapping one `Person`, with `jobTitle`, `worksFor`, `address` (Vadodara, India), `knowsAbout` and `sameAs`, all read from `src/content/profile.ts`.
- Register the domain in Google Search Console and Bing Webmaster Tools and submit the sitemap. Amin does this from his accounts, after the first deploy.

### Hiring signals

- **New page `/work-with-me`**, linked from the header and the home contact section. Title, location, skills in plain words, kinds of work, email, profiles.
- **Direct answers** on that page, each a question heading followed by a self-contained answer: What do you do? What have you built? Which technologies do you use? Where are you based, and do you work remotely? What kind of work are you open to? How do I contact you?
- Answers are ordinary visible text. No `FAQPage` data: Google shows that result for very few kinds of site.
- A question with no confirmed answer is left off.
- Neutral wording ("open to ..."), never "looking for a job".

### AI readers

- `robots.txt` allows all crawlers, and the build test fails if a rule blocks one.
- `llms.txt` is generated at build from the content files. It is cheap, but its effect is unproven.

### Profiles

Once the domain is live, Amin adds the site link to LinkedIn, GitHub, X and Medium, using `docs/brand/profile-copy.md`.

## Constraints

- All facts come from content files, the resume or Amin's confirmation.
- The visual system and reader priority of the main spec stand: engineering leaders first.

## Where it fits in the plan

Tasks 11 and 12, added after the redesign was merged.

## Needed from Amin

1. Kinds of work to name: full-time roles, contract, consulting, freelance.
2. Remote, hybrid or relocation preference.
3. The main domain. Needed before the first deploy.

## Left to the builder

Exact wording within the voice rules, the `llms.txt` layout and the data helper's shape.
