# Hero stories: design

Status: approved by Amin on 2026-12-31. Two details were added afterwards from the reviewer's findings: story 5's link, and holding the run while a story's link is in use.

## Intent

The home page hero explains one engineering idea today: a stalled job is retried and completes. Amin wants several such motion graphics, so the hero is more interesting and explains more of what Amin can do.

The visitors who matter most are CTOs and engineering leaders with a few minutes. They should leave remembering engineering judgement, not a list of technologies.

## Goals

- Six short stories in the hero panel, each showing a normal situation, a problem, and the design decision that handles it.
- A visitor who never clicks still sees the range.
- The page becomes still after one run.
- Adding or removing a story later means adding or removing one drawing and one entry of text.

## Non-goals

- No changes to the headline, summary, buttons or the sections below the hero.
- No changes to the case studies. "Quality before publication" is a good later addition to the regulatory case study, but is separate work.
- No video files, animation library or new dependency.

## Anti-goals

It has failed if:

- the panel competes with the headline, or keeps moving indefinitely;
- the stories look alike, or need technical knowledge to follow;
- anything on screen claims a result, number or personal contribution that isn't confirmed;
- it feels themed or fancy. Amin asked for clean and elegant.

## Constraints

- `PRODUCT.md` and `DESIGN.md` apply: white and pale tint, one blue, amber only for something stalled or standing out, Figtree, no gradients, glows or shadows.
- Client work stays anonymous.
- WCAG AA, full keyboard use, readable without JavaScript, reduced motion respected. Movement that starts by itself and lasts over five seconds needs a pause control.
- Pages are pre-rendered with React and React Router.

## Approaches

| Approach | Trade-off |
|---|---|
| A. The visitor picks each story | Calmest, but many visitors would see only one |
| **B. Plays through once, then rests** | Shows the range without a click, with more movement beside the headline than today |
| C. A wide stage under the headline | Most impact, but pushes the case studies down and is cramped on phones |

Amin picked B.

## Decided by Amin

- Approach B.
- Four stories: stalled job, limits on purpose, one app with clear boundaries, spec to shipped.

Two more were proposed after checking ChatGPT's suggestions against the resume and site, and Amin didn't object: honest data coverage, and load only what's needed.

Amin confirmed on 2026-12-31 that honest data coverage may be public, and that the caption of "Spec to shipped" is accurate.

## The panel

It stays where the current panel is, at the same width.

```text
┌──────────────────────────────┐
│         [ drawing ]          │
│                              │
│ A stalled job recovers       │  name
│ A job that stops making      │  caption
│ progress goes back to the    │
│ queue and is tried again.    │
│                              │
│ ● ○ ○ ○ ○ ○          Pause   │  picker and control
│ Where I've used this         │  link, when there is one
└──────────────────────────────┘
```

- The picker is six buttons, each named after its story. The current one is marked by shape as well as colour, and fills to show progress.
- The space for text is sized to the longest story, so the page never shifts when the story changes.
- Everything fits a 320px wide phone. Buttons have a tap area of at least 24 by 24px, and larger where there is room.

## Behaviour

| Situation | What happens |
|---|---|
| Page opens | Story 1 plays, then each next story. A story takes about 5 seconds and holds its finished picture for about 1.6 seconds, so a full run takes about 40 seconds. |
| Story 6 finishes | The panel rests on its finished picture. The control reads "Play all again" and restarts from story 1. |
| Visitor picks a story | The run ends. That story plays once and rests. The control reads "Play again" and replays that story. |
| Visitor presses Pause | The drawing and progress freeze. The control reads "Resume" and continues from the same point. |
| Panel is off screen, or the browser tab is hidden | Playback waits, and continues when the panel is visible again. On phones, the run therefore starts when the panel is reached. |
| A story's link is hovered or has keyboard focus | Playback holds, so the link can't change or disappear while it's being used. |
| Visitor leaves the home page and returns | The run starts again from story 1. |
| Reduced motion | Nothing plays or advances. The first finished picture shows, the picker steps through the rest, and the play control is hidden. |
| No JavaScript | Story 1 plays once and rests, with its text. The picker and control are hidden. |

Each drawing's resting state is its finished picture, as in the current `JobFlow`. The animation only adds the way there, so a story is complete even when nothing moves.

For screen readers, each drawing has a text description of the whole story. Automatic changes aren't announced, because that would interrupt reading. A change the visitor makes is announced.

## The stories

In playing order, chosen so that similar pictures aren't next to each other. All use the current 400 by 348 drawing field, with labels at the current sizes.

### 1. A stalled job recovers

- **Drawing:** the current one, unchanged.
- **Caption:** "A job that stops making progress goes back to the queue and is tried again."
- **Link:** geospatial processing case study.

### 2. Honest data coverage

- **Start:** a grid of 24 empty cells above a result card labelled "Result".
- **Moves:** cells fill with blue in a quick sweep.
- **Problem:** five cells stay empty and gain an amber outline.
- **End:** the result card reads "Partial coverage", beside a bar that stops short of full.
- **Caption:** "When data is missing, the result says so instead of looking complete."
- **Link:** none, until the case study mentions coverage.
- No percentage is shown, because it could be read as real data.

### 3. One app, clear boundaries

- **Start:** one large outline labelled "One app", holding four modules labelled "Module".
- **Moves:** a blue dot travels from one module to another through a small opening on each one's edge.
- **Problem:** a second dot tries to cut straight through a module's wall, turns amber and stops there.
- **End:** it goes back, uses the opening and arrives. The four modules sit intact inside one app.
- **Caption:** "One application to deploy, with parts that only talk through agreed boundaries."
- **Link:** geospatial processing case study.

### 4. Limits on purpose

- **Start:** a gate labelled "Quota" between "Waiting" above and "Running" below.
- **Moves:** twelve dots arrive at once in the waiting area.
- **Problem:** the crowd presses at the gate, whose outline turns amber.
- **End:** the gate lets four through at a time. Each group finishes before the next starts, until all twelve are complete.
- **Caption:** "A burst of work is released in small batches, so it never exceeds the limit."
- **Link:** geospatial processing case study.

### 5. Load only what's needed

- **Start:** a blank phone outline, with six blocks queued beside it.
- **Moves:** all six head for the phone together.
- **Problem:** they jam at its edge, which turns amber, and the page stays blank.
- **End:** two blue blocks go ahead and the page appears. The other four step back and wait, labelled "Later".
- **Caption:** "The page shows what a visitor needs first. Everything else waits until it's needed."
- **Link:** the Resume page, which lists the lazy loading and code splitting work.
- No page-speed score is shown. Amin hasn't approved that number for the site.

### 6. Spec to shipped

- **Start:** five steps labelled Spec, Plan, Build, Review and Shipped.
- **Moves:** one dot passes through Spec, Plan and Build to Review.
- **Problem:** Review turns amber and sends the dot back to Build.
- **End:** it passes Review the second time and reaches Shipped.
- **Caption:** "AI helps at every step, and nothing ships until it passes review."
- **Link:** none, because no page covers this yet.
- The steps run left to right and wrap onto a second row, so this doesn't look like story 1.

## Testing

- Each story has a name, caption, description and finished picture.
- The run advances in order, stops after story 6, and restarts from "Play all again".
- Picking a story ends the run. Pause and Resume keep the place.
- Playback waits while the panel is off screen or the tab is hidden.
- Existing accessibility, build and link checks still pass.
- Checked by eye in a real browser: every story at 320px, tablet and desktop widths, with reduced motion, and without JavaScript.

`DESIGN.md` is updated in the same change, since it currently describes one diagram that plays for five seconds.

## Left to the builder

- Exact positions, easing and timing within each story.
- How the player keeps time, provided the drawing and progress can't drift apart.
- File structure. `JobFlow` may be split into a player and one drawing per story.
- Small wording changes to the screen-reader descriptions.
