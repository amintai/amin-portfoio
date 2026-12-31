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

The familiar clean portfolio, done precisely. It has no theme and no spectacle. The one thing it shows off is a system handling a stalled job. The styles live in `src/styles/site.css`.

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
- **JobFlow:** the home page diagram. It plays once, lasts five seconds, and can be replayed.
- **Contents:** the "On this page" links on case studies and notes.

## Do's and Don'ts

- Do let pages change with a view transition. The header, menu marker and titles move without fading.
- Do turn all motion off when a visitor asks for less.
- Do draw an idea simply, or show a real screenshot. Don't use generated or stock pictures.
- Don't add a second accent, gradients, glows, text above headings, or fade-ins on scroll.
