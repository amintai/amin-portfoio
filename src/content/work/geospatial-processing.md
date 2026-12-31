---
title: Processing geospatial data within limits
summary: What I learned designing background processing for a new product, where adding more infrastructure was not the first answer.
cover: land
role: Architecture and technical direction
status: Ongoing
---

## The problem

A new product needed to turn geospatial data into environmental assessments. That processing takes too long to finish inside a web request, and there are limits on how much can run at once.

It was also an early product, so the infrastructure had to suit what it was then, not what it might become.

## Approach

**One application first.** The backend is a modular monolith: one deployable application with clear internal boundaries. The parts can be reasoned about separately, without paying for a distributed system before there is a reason to have one.

**A queue between asking and computing.** A request is recorded and queued, then processed in the background:

<figure class="flow">
<svg viewBox="0 0 400 348" role="img" aria-label="A request is queued, then processed. Processing ends in complete or failed, or goes back to the queue for a retry.">
  <rect class="flow-stage" x="10" y="8" width="290" height="56" rx="10" />
  <text x="155" y="42" text-anchor="middle">Request</text>
  <path class="flow-line" d="M155 65v34m-6-7 6 7 6-7" />
  <rect class="flow-stage" x="10" y="100" width="290" height="56" rx="10" />
  <text x="155" y="134" text-anchor="middle">Queued</text>
  <path class="flow-line" d="M155 157v34m-6-7 6 7 6-7" />
  <rect class="flow-stage" x="10" y="192" width="290" height="56" rx="10" />
  <text x="155" y="226" text-anchor="middle">Processing</text>
  <path class="flow-line" d="M77 249v34m-6-7 6 7 6-7" />
  <path class="flow-line" d="M233 249v34m-6-7 6 7 6-7" />
  <rect class="flow-stage" x="10" y="284" width="135" height="56" rx="10" />
  <text x="77.5" y="318" text-anchor="middle">Complete</text>
  <rect class="flow-stage" x="165" y="284" width="135" height="56" rx="10" />
  <text x="232.5" y="318" text-anchor="middle">Failed</text>
  <path class="flow-line" d="M300 220h24a12 12 0 0 0 12-12v-68a12 12 0 0 0-12-12h-18" />
  <path class="flow-line" d="m312 122-7 6 7 6" />
  <text class="flow-note" x="347" y="180">Retry</text>
</svg>
</figure>

Most of the design is about limits and failure:

- **Bounded batches** keep any single run small enough to finish, or to fail cheaply.
- **Quota controls** decide how much work starts, instead of finding the limit by hitting it.
- **Retries** handle temporary failures, and a visible failed state handles the rest.
- **Stale-job recovery** finds work that says it is processing but has stopped making progress.

## The main trade-off

Fresher data means more processing, and processing is limited by both capacity and cost. Adding compute everywhere is one way to deal with that. We chose to be selective about the work instead: different data is refreshed at different intervals, and work runs in bounded amounts.

The cost of that choice is that some results are older than others, and the refresh and recovery rules need looking after too.

## What I learned

- **Understand the workload before scaling it.** What has to run, how often, and what happens when it fails? The answers can change the design more than extra infrastructure would.
- **Decide how fresh is fresh enough.** It is as much a product question as a technical one.
- **Design recovery early.** Long-running work will stall at some point, so the system needs a way to notice and carry on.

## My part

I guide the architecture and technology choices, and led the move to the queue-driven design above. I also coordinate technical direction across frontend, backend, AI and cloud. On the Java and Spring Boot side, my part is architecture and team delivery.

The work is ongoing, so there are no results to report here.
