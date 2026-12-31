---
title: Processing geospatial data within limits
summary: How I designed a system for slow, heavy work on map data, and why adding more servers wasn't the first answer.
cover: land
role: Architecture and technical direction
status: Ongoing
---

## The problem

A new product needed to turn geospatial data, such as maps and satellite images, into reports about the environment. Preparing a report takes too long for someone to sit and wait while the page loads. There is also a limit on how many can be prepared at once.

The product was new too. It needed a setup that suited its size then, not the size it might reach one day.

## Approach

**Start with one application.** The backend is a single application with clear walls between its parts (a modular monolith). Each part can be understood on its own, and there is only one thing to deploy and run. We can split it later if there's a real reason to.

**Put a waiting line between asking and doing.** Most of the design is about two questions: how much should run at once, and what happens when something fails?

<div class="steps">

<figure class="flow">
<svg viewBox="0 0 400 348" role="img" aria-label="A request is queued, then processed. Processing ends in complete or failed, or goes back to the queue for a retry.">
  <rect data-on="queue" class="flow-stage" x="10" y="8" width="290" height="56" rx="10" />
  <text x="155" y="42" text-anchor="middle">Request</text>
  <path data-on="queue" class="flow-line" d="M155 65v34m-6-7 6 7 6-7" />
  <rect data-on="queue quota" class="flow-stage" x="10" y="100" width="290" height="56" rx="10" />
  <text x="155" y="134" text-anchor="middle">Queued</text>
  <path data-on="quota" class="flow-line" d="M155 157v34m-6-7 6 7 6-7" />
  <rect data-on="batches stuck" class="flow-stage" x="10" y="192" width="290" height="56" rx="10" />
  <text x="155" y="226" text-anchor="middle">Processing</text>
  <path class="flow-line" d="M77 249v34m-6-7 6 7 6-7" />
  <path class="flow-line" d="M233 249v34m-6-7 6 7 6-7" />
  <rect class="flow-stage" x="10" y="284" width="135" height="56" rx="10" />
  <text x="77.5" y="318" text-anchor="middle">Complete</text>
  <rect data-on="retries" class="flow-stage" x="165" y="284" width="135" height="56" rx="10" />
  <text x="232.5" y="318" text-anchor="middle">Failed</text>
  <path data-on="retries stuck" class="flow-line" d="M300 220h24a12 12 0 0 0 12-12v-68a12 12 0 0 0-12-12h-18" />
  <path data-on="retries stuck" class="flow-line" d="m312 122-7 6 7 6" />
  <text class="flow-note" x="347" y="180">Retry</text>
</svg>
</figure>

<div>

<div data-step="queue">

**Join the queue.** When someone asks for a report, the request is saved and joins a queue. The work then happens in the background.

</div>

<div data-step="quota">

**Decide how much can start (quotas).** We choose how many jobs run at once, so we don't hit the limit by surprise.

</div>

<div data-step="batches">

**Work in small groups (bounded batches).** A small group finishes sooner, and if it fails, less is lost.

</div>

<div data-step="retries">

**Try again (retries).** Some failures are temporary, so a second attempt is enough. If it still fails, the job is clearly marked as failed.

</div>

<div data-step="stuck">

**Find jobs that got stuck (stale-job recovery).** A job can say it's running when it has really stopped. The system notices and picks it up again.

</div>

</div>
</div>

## The main trade-off

Keeping every result fresh means doing the work more often. That costs money, and there's a limit on how much can run. We could have added more computing power everywhere. Instead, we chose which work was worth doing: some data is refreshed often, some less often, and only so much runs at a time.

The downside is that some results are older than others. The rules for refreshing and recovering also need looking after.

## What I learned

- **Understand the work before adding servers.** What has to run, how often, and what happens when it fails? The answers can change the design more than extra servers would.
- **Ask how fresh is fresh enough.** That's a question for the people who use the product, as much as for engineers.
- **Plan for stuck jobs early.** Long-running work will stop halfway at some point. The system needs a way to notice and carry on.

## My part

I guide the architecture and technology choices, and I led the move to the queue design above. I also keep the technical direction joined up across frontend, backend, AI and cloud. On the Java and Spring Boot side, my part is architecture and team delivery.

The work is ongoing, so there are no results to report here.
