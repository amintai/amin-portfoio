# amintai portfolio

Amin Tai's website: work, writing, experiments and background. It is a set of static HTML pages, built with React Router and Vite from typed content files and Markdown.

## Run it

Needs Node 22.12 or newer and Yarn 1.

```sh
yarn install
yarn dev          # http://localhost:3000
yarn verify       # lint, types and tests
yarn build        # writes the site to build/client
yarn test:build   # checks the built site
yarn test:links   # checks every link in the built site
yarn preview      # serves the built site
```

## Change the content

| To change | Edit |
|---|---|
| Name, title, links, site address | `src/content/profile.ts` |
| Roles, education, awards | `src/content/experience.ts` |
| Lab projects | `src/content/lab.ts` |
| Articles published elsewhere | `src/content/articles.ts` |
| Shorter work entries | `src/content/shorter-work.ts` |
| Case studies | a Markdown file in `src/content/work/` |
| Notes | a Markdown file in `src/content/writing/` |

Changing a role title or date also means updating the test in `src/lib/content.test.ts`, which guards them against accidental edits.

If the site address changes, update `public/robots.txt` too. The build test fails if they differ.

A Markdown file starts with its details. The file name becomes the address, so `my-note.md` is served at `/writing/my-note`.

```md
---
title: What I learned moving work to a queue
summary: "One sentence for lists and link previews. Use quotes if it contains a colon: like this."
date: 2027-01-15
draft: true
---

Text in Markdown.
```

`title` and `summary` are required. `date`, `status`, `role`, `cover` and `draft` are optional. Drafts are left out of the site entirely; delete the `draft` line to publish. To read them locally, run `SHOW_DRAFTS=1 yarn dev`. A missing or misspelled field stops the build and names the file.

`cover` names a picture. Drawings and screenshots are listed in `src/components/covers.tsx`, and screenshots go in `public/images` at 1080 by 720 pixels. Articles and lab items need one too. A name that does not exist stops the build.

The look is described in `DESIGN.md`.

## Credits

The first version of this site was based on [Soumyajit Behera's portfolio template](https://github.com/soumyajit4419/Portfolio).
