/** Situations from real projects, each with Amin's answer and what it costs. Clients stay anonymous. */
export type Dilemma = {
  question: string;
  options: string[];
  /** Amin's choice, exactly as it appears in the options. */
  choice: string;
  reason: string;
  cost: string;
  /** The case study the situation comes from. */
  href: string;
};

export const dilemmas: Dilemma[] = [
  {
    question: "A report takes minutes to recalculate, and someone asks for a fresh one. What do they see meanwhile?",
    options: ["A loading screen", "The old report", "A note to come back later"],
    choice: "The old report",
    reason: "It's still useful, so it stays readable while the new one is worked out in the background.",
    cost: "For a while, people are looking at older data.",
    href: "/work/geospatial-processing",
  },
  {
    question: "Two people refresh the same report at the same moment. What happens to the second request?",
    options: ["Run it as well", "Queue it for later", "Refuse it"],
    choice: "Refuse it",
    reason: "The first run already produces what both of them need. Running it twice only pays for it twice.",
    cost: "The second person is told it's already running, and waits for a run they didn't start.",
    href: "/work/geospatial-processing",
  },
  {
    question: "Saving a record is slow, because it also sends an email before it replies. What do you change?",
    options: ["Send the email separately", "Find a faster email service", "Show a progress bar"],
    choice: "Send the email separately",
    reason: "They asked to save, so the reply shouldn't wait for an email. That can happen in the background.",
    cost: "An email can now fail after everyone has moved on, so it has to be monitored.",
    href: "/work/modernizing-a-live-system",
  },
];
