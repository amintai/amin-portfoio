# Concepts page: design

Approved by Amin on 2026-12-31.

## Why

Engineering leaders should see quickly which ideas Amin works with, and be able to read more about any of them. The hero has room for a few. The page has room for all of them.

## What

- `/concepts` explains 16 ideas on one page, in four groups. Each has a drawing that plays once when it is reached and can be replayed, an example situation, what goes wrong, what fixes it and what it costs.
- Each says how Amin knows it: used at work, built on his own, proof of concept, or know the pattern. An idea he hasn't confirmed using is always "know the pattern".
- The hero plays the five strongest and links each to its explanation: a stalled job, code over AI, reply now, upgrade in steps, one app.
- The scores used to choose the five stay off the site.

## Approaches

- **One page with a link to each idea (chosen):** easy to browse and compare. It is long, so an index sits at the top.
- **A page per idea:** better for search, but 16 thin pages and more clicks.
- **A single player with a list:** compact, but hides the explanations and can't be skimmed.

## How

- Text lives in `src/content/concepts.ts`, drawings in `src/components/drawings.tsx`, movement in `src/styles/stories.css`.
- Drawings follow the hero rules: 400 by 348, at rest on their ending, CSS only, still when motion is reduced.
- No new dependencies. A case-study link shows only when that case study is published.
