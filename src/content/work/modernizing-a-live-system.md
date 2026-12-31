---
title: Modernizing a system already in use
summary: What I learned improving an existing workflow product in steps, and deciding what should and shouldn't move to the background.
cover: approval
role: Technical leadership and full-stack engineering
status: Contributed to an existing product
---

## The problem

This was an existing product for regulatory work, with quality checks and approvals built into its workflows. It needed modernizing, but the business depended on it and had to keep running while it changed.

Some requests also did heavy work before they could respond, so people waited for things they didn't need to wait for.

## Approach

**Upgrade in steps.** The work covered framework upgrades on the frontend and changes to the services behind it, rather than a rewrite.

**Keep quality checks as a gate.** Checks and approvals have to be passed before work moves on.

**Move slow work to the background.** Work such as sending email moved out of the request:

<figure class="flow">
<svg viewBox="0 0 400 324" role="img" aria-label="Before: a request did the work, then responded. After: a request is added to a queue and responds, while a background worker takes jobs from the queue.">
  <text class="flow-note" x="2" y="20">Before</text>
  <rect class="flow-stage" x="1" y="34" width="110" height="56" rx="10" />
  <text x="56" y="68" text-anchor="middle">Request</text>
  <path class="flow-line" d="M113 62h30m-7-6 7 6-7 6" />
  <rect class="flow-stage" x="145" y="34" width="110" height="56" rx="10" />
  <text x="200" y="68" text-anchor="middle">Work</text>
  <path class="flow-line" d="M257 62h30m-7-6 7 6-7 6" />
  <rect class="flow-stage" x="289" y="34" width="110" height="56" rx="10" />
  <text x="344" y="68" text-anchor="middle">Respond</text>
  <text class="flow-note" x="2" y="138">After</text>
  <rect class="flow-stage" x="1" y="152" width="110" height="56" rx="10" />
  <text x="56" y="186" text-anchor="middle">Request</text>
  <path class="flow-line" d="M113 180h30m-7-6 7 6-7 6" />
  <rect class="flow-stage" x="145" y="152" width="110" height="56" rx="10" />
  <text x="200" y="186" text-anchor="middle">Queue</text>
  <path class="flow-line" d="M257 180h30m-7-6 7 6-7 6" />
  <rect class="flow-stage" x="289" y="152" width="110" height="56" rx="10" />
  <text x="344" y="186" text-anchor="middle">Respond</text>
  <path class="flow-line" d="M200 210v34m-6-7 6 7 6-7" />
  <rect class="flow-stage" x="90" y="246" width="220" height="56" rx="10" />
  <text x="200" y="280" text-anchor="middle">Background worker</text>
</svg>
</figure>

**Make problems visible.** Background work can fail quietly, so better monitoring went along with it. Deployments were automated too.

## The main trade-off

Not everything belongs in the background. Email notifications could move there because nobody needs to wait for them. Validation the business depends on stayed in the main workflow, where a failure stops the process straight away.

Moving work out of the request removes waiting, but it also removes the immediate error. A notification can now fail after the user has moved on, so it needs reliable retries and someone able to see that it failed.

## What I learned

- **Modernizing doesn't have to mean rewriting.** Small steps, each based on evidence of a real problem, can improve the architecture while the business carries on.
- **Ask who is waiting, and for what.** That is a useful first test of whether something should run in the background.
- **Background work needs its own care.** Retries and monitoring are part of the job, not extras.

## My part

I worked on this as a technical lead and as an engineer: framework upgrades, workflow and quality-control changes, background processing, deployment automation and troubleshooting. It was team work on an existing product, not something I built alone.
