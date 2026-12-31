---
title: Regulatory Intelligence Platform
summary: "Modernizing an existing regulatory product: framework upgrades, quality-control gates, background processing and better observability."
draft: true
cover: approval
role: Technical leadership and full-stack engineering
status: Contributed to an existing product
---

## Context

This is an existing product for working with regulatory information. Its business workflows are complex and include quality control and approvals.

The work was to modernize it and make it more reliable.

## Constraints

- **An existing system.** The applications and services were already there, so this was modernization rather than a fresh design.
- **Complex business rules.** Quality control and approvals carry real business logic.
- **Expensive synchronous operations.** Some requests did heavy work before they could respond.

## Approach

**Upgrade the foundations.** The work covered framework upgrades to the Angular applications and changes to the Node.js services behind them.

**Make quality control a gate.** Quality checks and approvals are steps that have to be passed before work moves on.

**Move slow work to the background.** Expensive synchronous operations, including email processing, moved out of the request:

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

**Make problems visible.** Background work can fail quietly, so better monitoring and observability went along with it. Deployments were automated too.

The stack is Angular, Node.js, TypeScript and MySQL on Google Cloud.

## My contribution

I worked on this as a technical lead and as an engineer: framework upgrades, workflow and quality-control changes, asynchronous processing, deployment automation, and troubleshooting. It was team work on an existing product, not something I built alone.
