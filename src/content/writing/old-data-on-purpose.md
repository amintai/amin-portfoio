---
title: Why we show old data on purpose
summary: Fresh sounds better than old. But sometimes the most helpful thing a system can do is show you yesterday's answer.
date: 2026-12-31
cover: old-report
---

Imagine you open a report and press Refresh. The new numbers will take a few minutes to work out. What should you see while you wait?

The usual answer is a loading screen. On a product I work on, we chose something else. You keep seeing the old report until the new one is ready.

It might look like a shortcut. It was a decision, and this is the thinking behind it.

## A loading screen takes something away

Before you pressed Refresh, you had a report you could read. After you press it, you have a spinning circle. You asked for something better and got nothing for a few minutes.

The old report didn't become useless when you asked for a new one. Most of the time it's still close enough to work with. So it stays on the screen while the new one is prepared in the background. When the new one is complete, it takes the old one's place.

<figure class="flow">
<svg viewBox="0 0 400 264" role="img" aria-label="With a loading screen: report, then nothing to read, then new report. Keeping the old one: report, then the same report, then new report.">
  <text class="flow-note" x="2" y="20">With a loading screen</text>
  <rect class="flow-stage" x="1" y="34" width="110" height="72" rx="10" />
  <text x="56" y="76" text-anchor="middle">Report</text>
  <path class="flow-line" d="M113 70h30m-7-6 7 6-7 6" />
  <rect class="flow-line" x="145" y="34" width="110" height="72" rx="10" stroke-dasharray="5 5" />
  <text class="flow-note" x="200" y="76" text-anchor="middle">Nothing</text>
  <path class="flow-line" d="M257 70h30m-7-6 7 6-7 6" />
  <rect class="flow-stage" x="289" y="34" width="110" height="72" rx="10" />
  <text x="344" y="76" text-anchor="middle">New</text>
  <text class="flow-note" x="2" y="174">Keeping the old one</text>
  <rect class="flow-stage" x="1" y="188" width="110" height="72" rx="10" />
  <text x="56" y="230" text-anchor="middle">Report</text>
  <path class="flow-line" d="M113 224h30m-7-6 7 6-7 6" />
  <rect class="flow-stage" x="145" y="188" width="110" height="72" rx="10" />
  <text x="200" y="230" text-anchor="middle">Report</text>
  <path class="flow-line" d="M257 224h30m-7-6 7 6-7 6" />
  <rect class="flow-stage" x="289" y="188" width="110" height="72" rx="10" />
  <text x="344" y="230" text-anchor="middle">New</text>
</svg>
</figure>

It helps when something fails, too. If a new report can't be finished, people still have the last good one.

## Fresh costs money

There's a second reason, and it's less visible. Every refresh is work that someone pays for, and there's a limit on how much can run at once.

If everything has to be fresh all the time, the same work is repeated even when nothing has changed. One answer is to add more servers. We asked a different question first: **how fresh does this need to be?**

The answer isn't the same for everything. Some data changes often, and some hardly changes at all. So we refresh different data at different times, instead of treating it all as urgent.

This looks like a technical question, but it's really about people. What will they do with this number? Would they decide differently if it were a day newer? An engineer can't answer that alone.

## What it costs us

This choice has a price.

- **People sometimes see older numbers.** That's only fair if they can tell. An old report that looks new is worse than a loading screen.
- **There are more rules to look after.** Someone has to decide how often each kind of data is refreshed, and check that it still makes sense.
- **Things can get stuck.** If a refresh stops halfway, the old report can stay up for too long. The system has to notice and try again.

## When I wouldn't do it

Some answers have to be right at this moment. A bank balance before a payment is one. The last seat on a flight is another. If acting on an old answer could cause harm, make people wait for the real one.

For everything else, I start with one question: **is the old answer better than no answer?**

Quite often, it is.
