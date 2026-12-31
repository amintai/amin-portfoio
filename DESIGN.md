---
name: Amin Tai portfolio
description: Clean, familiar and precise. One blue, one typeface, and motion that explains something.
colors:
  bg: "#ffffff"
  tint: "#f3f6fb"
  text: "#14171f"
  muted: "#555c6b"
  rule: "#dfe4ed"
  accent: "#2754dc"
  accent-deep: "#1c3fae"
  stalled: "#b45309"
typography:
  display:
    fontFamily: "Figtree Variable, system-ui, sans-serif"
    fontSize: "clamp(2.35rem, 1.5rem + 3.8vw, 4rem)"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  heading:
    fontFamily: "Figtree Variable, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 1.3rem + 0.9vw, 2rem)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Figtree Variable, system-ui, sans-serif"
    fontSize: "1rem"
    lineHeight: 1.6
rounded:
  button: "8px"
  picture: "12px"
  panel: "16px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.bg}"
    rounded: "{rounded.button}"
    padding: "0.7rem 1.3rem"
  button-primary-hover:
    backgroundColor: "{colors.accent-deep}"
---

## Overview

The familiar clean portfolio, done precisely. It has no theme and no spectacle. The one thing it shows off is how systems behave, in short animated drawings. The styles live in `src/styles/site.css`, with the stories in `src/styles/stories.css`.

## Colors

White carries the page. The pale tint marks panels, pictures and one full-width band. Blue means a link, the current place, or something in motion. Amber appears only inside drawings, for a job that stalled or an item that stands out.

## Typography

Figtree throughout, with size and weight doing the work. Monospace is for code only. Text lines stay under 66 characters.

## Layout

Up to 72rem wide. Sections sit 7rem apart on desktop and 5.5rem on phones. Longer lists are ruled rows; the home page uses cards for case studies and recent writing. The header stays in view, and on phones the name scrolls away while all six links stay.

## Shapes

Buttons 8px, pictures 12px, panels 16px. No shadows.

## Components

- **EntryList:** `rows` or `cards`. When an item has a link, the whole row opens it.
- **Cover:** a real screenshot from `public/images`, or a drawing from `src/components/covers.tsx`. Drawings use a 300 by 200 field and the `c-` classes.
- **HeroStories:** the home page panel. The five strongest concepts play through once, about 33 seconds in all, then rest. Visitors can pause, pick one or replay. Each drawing uses a 400 by 348 field and rests at its ending, so it makes sense with motion off.
- **Concepts:** `/concepts` explains 16 ideas from `src/content/concepts.ts`, with drawings from `src/components/drawings.tsx`. Each drawing plays once when reached. Each idea says how Amin knows it, and stays "Know the pattern" until he confirms using it.
- **ConceptRow:** "Ideas I work with" on the home page. All 16 concepts in a row that scrolls sideways with the browser's own scrolling. A drawing plays while its card is pointed at or focused. The five from the hero come last.
- **Steps:** a drawing paired with the text about it, written in Markdown as a `.steps` block. The drawing stays in view on wider screens and lights the part being read. Used in the geospatial case study.
- **Dilemmas:** "What would you do?" on the home page. Real situations from `src/content/dilemmas.ts`. Picking an answer shows Amin's choice and its cost. Without JavaScript the answers are already shown.
- **Journey:** "Me in 30 seconds" on the home page. One step per role, and each drawing covers more of the system than the last. It doesn't move.
- **Disagreement:** on the ReviewAI page. Visitors pick what Reddit and YouTube say, and the bar shows the confidence scores ReviewAI could give. The numbers come from its code.
- **Contents:** the "On this page" links on case studies and notes.

## Do's and Don'ts

- Do let pages change with a view transition. The header, menu marker and titles move without fading.
- Do turn all motion off when a visitor asks for less.
- Do draw an idea simply, or show a real screenshot. Don't use generated or stock pictures.
- Don't add a second accent, gradients, glows, text above headings, or fade-ins on scroll.
