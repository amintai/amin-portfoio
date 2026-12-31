---
title: Environmental Intelligence Platform
summary: Architecture for a new product that turns geospatial data into land-health assessments, using background processing with deliberate limits.
draft: true
cover: land
role: Architecture and technical direction
status: Ongoing
---

## Context

The platform supports 12 land-health assessments and environmental monitoring, and depends on processing geospatial data.

It is a greenfield product, so the work began with defining the architecture of a first version and choosing the technology for it.

## Constraints

- **Long-running work.** Processing geospatial data does not fit inside a web request.
- **Quotas.** The processing has limits, so work cannot simply be started all at once.
- **Four disciplines, one product.** Frontend, backend, AI and cloud work had to move together.
- **Cost.** Infrastructure had to suit an early product, not an imagined future one.

## Approach

**A modular monolith first.** The backend is one deployable application with clear internal boundaries. The parts can be reasoned about separately without paying for a distributed system before there is a reason to have one.

**A queue between asking and computing.** Requests for an assessment are recorded and queued, then processed in the background:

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

The design puts limits on that flow and plans for work that fails:

- **Bounded batches** keep any single run small enough to finish, or to fail cheaply.
- **Quota controls** decide how much work starts, instead of finding the limit by hitting it.
- **Retries** handle temporary failures, and a visible failed state handles the rest.
- **Stale-job recovery** finds work that says it is processing but has stopped making progress.
- **Refresh rules** decide when an existing result is still good enough, so the same work is not repeated without a reason.

The stack is Next.js and React, Java with Spring Boot, PostgreSQL with PostGIS, Redis, and Google Cloud Run with Google Earth Engine.

## My contribution

I guide the architecture and technology choices, and led the consolidation of assessment workloads into the queue-driven design above. I also coordinate technical direction across frontend, backend, AI and cloud. On the Java and Spring Boot side, my part is architecture and team delivery.

## Status

The work is ongoing, so there are no results to report here yet.
