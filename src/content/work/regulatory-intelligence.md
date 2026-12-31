---
title: Regulatory Intelligence Platform
summary: "Modernizing an existing regulatory product: framework upgrades, quality-control gates, background processing and better observability."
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

```text
before   request → do the slow work → respond
after    request → queue the work → respond
                        └→ background worker → record the result
```

**Make problems visible.** Background work can fail quietly, so better monitoring and observability went along with it. Deployments were automated too.

The stack is Angular, Node.js, TypeScript and MySQL on Google Cloud.

## My contribution

I worked on this as a technical lead and as an engineer: framework upgrades, workflow and quality-control changes, asynchronous processing, deployment automation, and troubleshooting. It was team work on an existing product, not something I built alone.
