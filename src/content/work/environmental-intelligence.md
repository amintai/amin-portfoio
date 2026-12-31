---
title: Environmental Intelligence Platform
summary: Architecture for a new product that turns geospatial data into land-health assessments, using background processing with deliberate limits.
role: Architecture and technical direction
status: Ongoing
---

## Context

The product assesses the environmental health of land. It covers 12 categories of assessment and depends on processing geospatial data.

It is a greenfield product, so the work began with defining the architecture of a first version and choosing the technology for it.

## Constraints

- **Long-running work.** Processing geospatial data does not fit inside a web request.
- **Quotas.** The processing has limits, so work cannot simply be started all at once.
- **Four disciplines, one product.** Frontend, backend, AI and cloud work had to move together.
- **Cost.** Infrastructure had to suit an early product, not an imagined future one.

## Approach

**A modular monolith first.** The backend is one deployable application with clear internal boundaries. The parts can be reasoned about separately without paying for a distributed system before there is a reason to have one.

**A queue between asking and computing.** Requests for an assessment are recorded and queued, then processed in the background:

```text
request → recorded → queued → processing → complete
                       ↑           │
                       └── retry ──┤
                                   └→ failed
```

The design puts limits on that flow and plans for work that fails:

- **Bounded batches** keep any single run small enough to finish, or to fail cheaply.
- **Quota controls** decide how much work starts, instead of finding the limit by hitting it.
- **Retries** handle temporary failures, and a visible failed state handles the rest.
- **Stale-job recovery** finds work that says it is processing but has stopped making progress.
- **Refresh rules** decide when an existing result is still good enough, so the same work is not repeated without a reason.

The stack is Next.js and React, Java with Spring Boot, PostgreSQL with PostGIS, Redis, and Google Cloud Run with Google Earth Engine.

## My contribution

I guide the architecture and technology choices, and led the consolidation of assessment workloads into the queue-driven design above. I also coordinate technical direction across frontend, backend, AI and cloud. The Java and Spring Boot work is architecture and team delivery on my part, not a claim that I wrote all of it.

## Status

The platform is still being built. Observability, reliability and scaling work continues, and I'll describe results once there are results to describe.
