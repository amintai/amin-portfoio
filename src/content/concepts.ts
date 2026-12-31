/** How Amin knows an idea. Anything he hasn't confirmed using is "Know the pattern". */
export type Known = "Used at work" | "Built on my own" | "Proof of concept" | "Know the pattern";

export type ConceptId =
  | "stalled-job"
  | "asked-twice"
  | "failing-service"
  | "last-item"
  | "data-coverage"
  | "reply-now"
  | "old-answer-first"
  | "find-it-fast"
  | "load-first"
  | "one-app"
  | "upgrade-in-steps"
  | "limits"
  | "separate-apps"
  | "code-over-ai"
  | "gradual-release"
  | "spec-to-shipped";

export type Concept = {
  /** Also the address of its place on the page, /concepts#id. */
  id: ConceptId;
  name: string;
  /** The same idea in everyday life. */
  comparison: string;
  /** The idea in one sentence. */
  caption: string;
  /** What the drawing shows, for people who can't see it. */
  description: string;
  known: Known;
  /** An example, not a report of a client's project. */
  situation: string;
  problem: string;
  fix: string;
  cost: string;
  link?: { to: string; label: string };
};

const geospatial = { to: "/work/geospatial-processing", label: "Read the case study" };
const liveSystem = { to: "/work/modernizing-a-live-system", label: "Read the case study" };

export const conceptGroups: { id: string; title: string; concepts: Concept[] }[] = [
  {
    id: "when-things-go-wrong",
    title: "When things go wrong",
    concepts: [
      {
        id: "stalled-job",
        name: "A stalled job recovers",
        comparison: "If a courier goes quiet for too long, the shop sends the parcel again.",
        caption: "A job that stops making progress goes back to the queue and is tried again.",
        description:
          "Three jobs move through Request, Queue, Processing and Complete. One stalls while processing, returns to the queue and then completes.",
        known: "Used at work",
        situation: "A report takes minutes to prepare, so it runs in the background.",
        problem: "The server restarts halfway. The job still says “processing”, but nobody is working on it.",
        fix: "Running jobs keep reporting progress. When one goes quiet for too long, it returns to the queue.",
        cost: "Some work may run twice, so repeating a job has to be safe.",
        link: geospatial,
      },
      {
        id: "asked-twice",
        name: "Asked twice, done once",
        comparison: "If a friend has already ordered the pizza, you don't order the same one again.",
        caption: "A second request for the same work is turned away while the first is running.",
        description:
          "Two people ask for the same thing. The first request runs and gives one result. The second is told it's already running.",
        known: "Used at work",
        situation: "Two people refresh the same report at the same moment.",
        problem: "The same slow work runs twice, and is paid for twice.",
        fix: "The system checks whether that report is already running. If it is, the second request is refused.",
        cost: "The second person waits for a run they didn't start, and needs to be told why.",
        link: geospatial,
      },
      {
        id: "failing-service",
        name: "Stop calling a failing service",
        comparison: "If a shop doesn't answer three times, you stop ringing and try again later.",
        caption: "After repeated failures, calls pause. One test call decides when to start again.",
        description:
          "Two calls to a service fail. A switch opens and the next call is stopped early. Later a test call gets through, and the switch stays closed.",
        known: "Know the pattern",
        situation: "Checkout asks another company's service for delivery prices.",
        problem: "That service goes down. Every checkout waits for it, and soon the whole shop feels broken.",
        fix: "After a few failures, stop asking for a while and show a standard price. Then try one call before letting the rest through. This is called a circuit breaker.",
        cost: "Someone has to choose how many failures are too many, and what to show in the meantime.",
      },
      {
        id: "last-item",
        name: "Two buyers, one item left",
        comparison: "Two people want the last ticket. The counter serves one person at a time, so it's sold once.",
        caption: "One buyer is handled at a time, so the last item is sold only once.",
        description:
          "Two buyers reach for the last item together. One goes first and gets it. The other waits a moment, then is told it's sold out.",
        known: "Know the pattern",
        situation: "One item is left, and two people press Buy in the same second.",
        problem: "Both orders check the stock, both see one left, and it's sold twice.",
        fix: "The first order locks that item while it checks and updates the stock. The second waits, then sees none left.",
        cost: "Orders for the same item wait in line, so the locked part has to be very short.",
      },
      {
        id: "data-coverage",
        name: "Honest data coverage",
        comparison: "A weather app that says “no data for your area” is more useful than one that guesses.",
        caption: "When data is missing, the result says so instead of looking complete.",
        description:
          "A grid fills with data, but five cells stay empty. The result reads Partial coverage, with a bar that stops short of full.",
        known: "Used at work",
        situation: "A result is worked out from satellite data for one area.",
        problem: "Part of the area has no usable data, but the final number looks just as certain as any other.",
        fix: "Measure how much of the area was covered, and show it beside the result.",
        cost: "The result looks less impressive, and people need help reading it.",
      },
    ],
  },
  {
    id: "speed",
    title: "Speed",
    concepts: [
      {
        id: "reply-now",
        name: "Reply now, work later",
        comparison: "A café takes your order and gives you a number. You don't stand at the till until the coffee is made.",
        caption: "People get their answer at once. Slower work, like sending email, follows on its own.",
        description:
          "A person saves something and the app replies straight away. An email then goes through a queue and is sent separately.",
        known: "Used at work",
        situation: "Someone saves a record, and the system emails their team about it.",
        problem: "The page waits for the email to be sent before it says “saved”.",
        fix: "Save, reply, and leave the email in a queue for a background worker.",
        cost: "The email can fail after everyone has moved on, so the system has to try again, and someone has to be able to see that it failed.",
        link: liveSystem,
      },
      {
        id: "old-answer-first",
        name: "Old answer first, fresh one next",
        comparison: "A shop keeps yesterday's price list on the wall until today's is printed.",
        caption: "The last report stays readable while a new one is prepared.",
        description:
          "An old report stays on screen while a progress bar fills below it. When the new report is ready, it takes the old one's place.",
        known: "Used at work",
        situation: "A report takes minutes to recalculate, and someone asks for a fresh one.",
        problem: "They lose a report they could still use, and look at a loading screen instead.",
        fix: "Keep showing the last report until the new one is complete, then swap them.",
        cost: "For a while people see older data, so the page should say how old it is.",
        link: geospatial,
      },
      {
        id: "find-it-fast",
        name: "Find it without reading everything",
        comparison: "To find one topic in a thick book, you use the index at the back. You don't read every page.",
        caption: "An index takes the database to the right row, instead of checking each one.",
        description:
          "Two copies of a table. Without an index, a marker checks eight rows one by one. With an index, it goes to the right row at once.",
        known: "Know the pattern",
        situation: "A search for one customer was quick with a hundred customers.",
        problem: "With a million, it's slow, because the database reads row after row to find one.",
        fix: "Add an index on the field people search by. It's a sorted list that points straight to the right row.",
        cost: "Each index takes space and makes saving a little slower, so add them where searches need them.",
      },
      {
        id: "load-first",
        name: "Load only what's needed",
        comparison: "A restaurant brings your drinks and starter first. It doesn't hold everything back until dessert is ready.",
        caption: "The page shows what a visitor needs first. Everything else waits until it's needed.",
        description:
          "Six parts of a page try to load together and jam, leaving a phone screen blank. Two essential parts go first and the page appears. The other four wait for later.",
        known: "Used at work",
        situation: "Someone opens a page on a phone with a slow connection.",
        problem: "Everything downloads at once, including parts they may never open, and the screen stays blank.",
        fix: "Send what the first screen needs. Load the rest when it's about to be used.",
        cost: "Later parts can take a moment to appear, so the page has to leave room for them.",
        link: { to: "/resume", label: "See it on my resume" },
      },
    ],
  },
  {
    id: "architecture",
    title: "Architecture",
    concepts: [
      {
        id: "one-app",
        name: "One app, clear boundaries",
        comparison: "One house, separate rooms. Everyone uses the doors, and nobody knocks through a wall.",
        caption: "One application to deploy, with parts that only talk through agreed boundaries.",
        description:
          "Four modules sit inside one app. One message passes between two modules through their openings. Another is stopped by a module's wall, then goes around and uses the openings.",
        known: "Used at work",
        situation: "A new product needs several distinct parts, and one team is building it.",
        problem: "With no boundaries, every change breaks something else. With many separate services, the team spends its time running them.",
        fix: "Build one application with strict boundaries inside. This is called a modular monolith.",
        cost: "All of it is deployed and scaled together, and the team has to protect the boundaries.",
        link: geospatial,
      },
      {
        id: "upgrade-in-steps",
        name: "Upgrade a system while it runs",
        comparison: "Renovate a house one room at a time, and you can keep living in it.",
        caption: "Parts are replaced one at a time, so the system keeps working while it changes.",
        description:
          "A system has four old parts. They are replaced with new ones, one after another, while requests keep passing through and being answered.",
        known: "Used at work",
        situation: "A business depends on an older system every day, and it needs modernizing.",
        problem: "A full rewrite takes a long time, and all of the risk arrives on the day it's switched on.",
        fix: "Replace one part, check it, then move to the next. People keep working throughout.",
        cost: "Old and new have to work side by side for a while, which is extra effort.",
        link: liveSystem,
      },
      {
        id: "limits",
        name: "Limits on purpose",
        comparison: "A lift takes eight people at a time. Everyone gets up, just not all at once.",
        caption: "A burst of work is released in small batches, so it never exceeds the limit.",
        description:
          "Twelve jobs arrive at once and wait behind a quota. It lets four run at a time, until all twelve are complete.",
        known: "Used at work",
        situation: "Many jobs arrive at once, and the service that does the work has a limit.",
        problem: "They all start together, hit the limit, and fail together.",
        fix: "Decide how many can run at once, and let the rest wait their turn.",
        cost: "Some jobs start later, even when the system could have handled one more.",
        link: geospatial,
      },
      {
        id: "separate-apps",
        name: "Separate apps, one page",
        comparison: "A food court has one hall and many kitchens. One kitchen can change its menu without closing the others.",
        caption: "Teams build and release their own parts, and visitors see a single page.",
        description:
          "Three teams each send a part to the same page. Later, one team updates its part, and the other two don't change.",
        known: "Proof of concept",
        situation: "Three teams work on different parts of the same website.",
        problem: "They share one release, so the slowest team holds up the other two.",
        fix: "Each team builds its own small app, and the page loads them together. These are called micro-frontends.",
        cost: "Teams have to agree on shared libraries and design, or the page gets heavy and uneven. For one team it's rarely worth it.",
        link: { to: "https://github.com/amintai/micro-frontend-federation-vite", label: "See the code on GitHub" },
      },
    ],
  },
  {
    id: "ai-and-delivery",
    title: "AI and delivery",
    concepts: [
      {
        id: "code-over-ai",
        name: "Code has the last word over AI",
        comparison: "A driver can feel sure about going faster. The speed limiter still decides the top speed.",
        caption: "The AI suggests a score. Code limits how sure it's allowed to sound.",
        description:
          "An AI gives a confidence of 85, but there are only five reviews. Code sets a ceiling, and the score shown is 60.",
        known: "Built on my own",
        situation: "An AI reads product reviews and says how confident it is in its answer.",
        problem: "It can say 85 out of 100 after reading only five reviews.",
        fix: "The AI makes the judgement, and code sets the ceiling. Five reviews can't score above 60 at this step.",
        cost: "The limits are my own judgement, so they need checking as real results come in.",
        link: { to: "/lab/reviewai", label: "How ReviewAI decides" },
      },
      {
        id: "gradual-release",
        name: "Release to a few people first",
        comparison: "A cook tastes the soup before serving the whole table.",
        caption: "A new version starts small, so a problem reaches a few people instead of everyone.",
        description:
          "One person in twenty gets a new version. It has a problem, so it's rolled back. After a fix it goes to one, then five, then all twenty.",
        known: "Know the pattern",
        situation: "A new version passed every test and is ready to go out.",
        problem: "Real use finds something the tests missed, and everyone gets it at once.",
        fix: "Give it to 5% of people and watch. If all is well, give it to more. If not, go back to the old version.",
        cost: "Two versions run side by side, and someone has to know which numbers to watch.",
      },
      {
        id: "spec-to-shipped",
        name: "Spec to shipped",
        comparison: "A builder agrees the plans with you first, and an inspector checks the house before you move in.",
        caption: "AI helps at every step, and nothing ships until it passes review.",
        description:
          "An idea moves through Spec, Plan and Build to Review. Review sends it back to Build once. It then passes and is shipped.",
        known: "Used at work",
        situation: "A team uses AI to write code faster.",
        problem: "Code arrives quickly, but it may solve the wrong problem or hide a mistake.",
        fix: "Agree what to build first, plan it, then build. A review can send the work back.",
        cost: "Small changes feel slower to start, so the steps should fit the size of the work.",
      },
    ],
  },
];

export const concepts = conceptGroups.flatMap((group) => group.concepts);

/** The five the home page plays, in order. */
const heroIds: ConceptId[] = ["stalled-job", "code-over-ai", "reply-now", "upgrade-in-steps", "one-app"];
export const heroConcepts = heroIds.map((id) => concepts.find((concept) => concept.id === id)!);
