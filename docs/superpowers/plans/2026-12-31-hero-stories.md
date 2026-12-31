# Hero Stories Implementation Plan

> **For agentic workers:** use superpowers:executing-plans. Amin asked for the build directly, so this runs in one session.

**Goal:** Replace the single hero diagram with six stories that play through once and then rest.

**Architecture:** All movement is CSS keyframes over SVG, and each drawing's resting state is its finished picture. The current picker button holds a progress bar whose `animationend` event moves the run on, so one CSS clock drives everything and pausing sets `animation-play-state` once. React only holds which story is showing and whether it is playing.

**Tech Stack:** React 19, CSS, inline SVG, Vitest. No new dependency.

**Spec:** `docs/superpowers/specs/2026-12-31-hero-stories-design.md`

## Global Constraints

- One blue, with amber only for stalled or standing-out items. No gradients, glows or shadows.
- Drawings use a 400 by 348 field.
- Captions are exactly as written in the spec.
- Each story lasts 5 seconds plus a 1.6 second hold.
- No motion under `prefers-reduced-motion: reduce`. Picker and control are hidden without scripting.
- Use longhand animation properties: the CSS minifier once broke the shorthand (`tests/build.test.ts`).

## Review Focus

- Pausing, then picking another story: the new story plays rather than starting frozen.
- Picking the story already showing: it replays.
- Panel below the fold when the page opens: story 1 starts from the beginning when first seen.
- Scrolling away while paused, then back: it stays paused.
- `animationend` from a drawing: it must not advance the run.

## Task 1: Stories

**Files:** create `src/components/stories.tsx`, create `src/styles/stories.css`, delete `src/components/JobFlow.tsx`.

**Produces:** `type Story = { id: string; name: string; caption: string; description: string; link?: { to: string; label: string }; drawing: ReactNode }` and `stories: Story[]`, in the spec's order.

- [ ] Move the existing jobs drawing over unchanged, and draw the other five.
- [ ] Add their keyframes to `stories.css`.

## Task 2: Player

**Files:** create `src/components/HeroStories.tsx` and `src/components/HeroStories.test.tsx`; modify `src/routes/home.tsx`, `src/routes/home.test.tsx`, `src/root.tsx`.

**Consumes:** `stories`. **Produces:** `HeroStories()`.

- [ ] Test: advances in order, rests after story 6, and "Play all again" restarts at story 1.
- [ ] Test: picking ends the run, then "Play again" replays that story.
- [ ] Test: Pause and Resume toggle the paused state without restarting the drawing.
- [ ] Test: waits while off screen or the tab is hidden.
- [ ] Test: each Review Focus line.
- [ ] Implement, then run `yarn verify`.

## Task 3: Check and document

- [ ] Update `DESIGN.md`.
- [ ] Run `yarn build`, `yarn test:build` and `yarn test:links`.
- [ ] Look at every story mid-way and finished in a browser at 320, 768 and 1280px, with reduced motion, and without JavaScript.
