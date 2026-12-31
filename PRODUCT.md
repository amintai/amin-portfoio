# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: CTOs and engineering leaders judging whether Amin thinks well about systems. They arrive from LinkedIn, a resume or a referral, usually with a few minutes. Secondary: recruiters, other engineers, and possible collaborators.

## Product Purpose

Amin Tai's website: the hub for his work as a Principal Software Engineer at Tntra. It succeeds when an engineering leader leaves remembering how Amin designs systems, and can say who he is within 10 to 15 seconds of arriving.

## Positioning

It shows engineering judgement at work: bounded batches, quotas, retries, stale-job recovery, and trade-offs made on purpose. Less self-promotion, more evidence of good engineering.

## Operating Context

Read on laptops during work and on phones from shared links. Content is added over time by editing typed files and Markdown.

## Capabilities and Constraints

- Static pre-rendered pages: Home, Work with two case studies, Concepts, Writing, Lab with a page on ReviewAI, About, Resume, Work with me. All routes, content and behaviour stay.
- React, React Router and Vite. No backend, CMS or heavy animation library.
- Motion is welcome when it explains something. No particles, typing effects, glow or decorative scroll animation.
- No skill bars, technology-logo walls, unverified statistics or generic coding illustrations.
- Client work stays anonymous. Never invent metrics, outcomes, trade-offs, lessons or testimonials.
- Undecided: whether the site may state "deployment time reduced by 50%" and "mobile page speed 60 to 90".

## Brand Commitments

- Name and title: Amin Tai, Principal Software Engineer.
- Line: "Build what matters. Keep complexity intentional."
- Plain words first, then the technical name in brackets if it helps. Explain an idea with something from everyday life before the software version. The resume keeps its industry terms.
- Voice: first person, concrete, curious, confident but humble, occasionally playful. A real engineer, not a marketing department.

## Evidence on Hand

- Case studies: `src/content/work/`. Roles, education and awards: `src/content/experience.ts`.
- Job details beyond the resume come from Amin's public LinkedIn profile. Titles and dates follow the resume.
- Portrait: `public/images/amin-tai.webp`, supplied by Amin.
- Independent work: `src/content/lab.ts`. Articles: `src/content/articles.ts`. Resume: `public/amin-tai-resume.pdf`.
- Absent, never to be fabricated: screenshots of client work, trade-offs and lessons for the case studies, measured outcomes.

## Product Principles

1. Show the system working instead of claiming skill.
2. Say plainly what is ongoing, experimental or a team effort.
3. Every flourish explains something or goes.
4. Adding content never needs a redesign.

## Accessibility & Inclusion

WCAG AA contrast, full keyboard use, readable without JavaScript, and reduced-motion preferences respected.
