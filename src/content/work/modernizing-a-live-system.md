---
title: Modernizing a system already in use
summary: How I helped improve a product people relied on, one step at a time, and how we decided what users should and shouldn't wait for.
cover: approval
role: Technical leadership and full-stack engineering
status: Contributed to an existing product
---

## The problem

This was an existing product for regulatory work, where quality checks and approvals are part of every process. It needed modernizing, but the business depended on it. It had to keep running while we changed it.

Some pages were also slow for a simple reason. They finished every task before replying, so people waited for things they didn't need to wait for.

## Approach

**Upgrade in steps.** We upgraded the frontend frameworks and changed the services behind them bit by bit. We didn't start again from zero.

**Keep the quality checks.** Work can't move forward until its checks and approvals are passed.

**Move slow work to the background.** Sending an email, for example, no longer holds up the reply:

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

**Make problems easy to see.** Work in the background can fail without anyone noticing, so we improved the monitoring at the same time. We also automated deployments.

## The main trade-off

Not everything belongs in the background. Nobody needs to wait for an email, so that could move. The checks the business depends on stayed where they were, so a failed check still stops the process straight away.

There is a downside. When work happens later, its errors happen later too. An email can fail after the person has left the page. So the system has to try again, and someone has to be able to see that it failed.

## What I learned

- **Modernizing doesn't have to mean rewriting.** Small steps can improve a system while the business carries on, as long as each one fixes a real problem.
- **Ask who is waiting, and for what.** It's a good first test of whether something can happen in the background.
- **Background work needs its own care.** Trying again and keeping watch are part of the job, not extras.

## My part

I worked on this as a technical lead and as an engineer. I helped with framework upgrades, changes to workflows and quality checks, background work, automated deployments and fixing problems. It was team work on an existing product, not something I built alone.
