import type { Link } from "./profile";

export type LabStatus =
  | "Active"
  | "Experiment"
  | "Proof of concept"
  | "Open source"
  | "Contribution"
  | "Archived";

/** A real problem met while building it, and what was done about it. */
export type Lesson = { problem: string; change: string };

export type LabItem = {
  name: string;
  status: LabStatus;
  summary: string;
  lesson?: Lesson;
  links: Link[];
  cover: string;
};

export const labItems: LabItem[] = [
  {
    name: "ReviewAI",
    cover: "reviewai",
    status: "Active",
    summary:
      "Compares signals from Amazon reviews, Reddit and YouTube to help people decide whether to buy something. I design, build and run it on my own.",
    lesson: {
      problem:
        "The AI could sound sure about very little. A product with five reviews could come back with a confidence of 85 out of 100.",
      change: "Code now sets a ceiling. Five Amazon reviews alone can't score above 60, whatever the AI says.",
    },
    links: [
      { label: "reviewai.pro", href: "https://reviewai.pro/" },
      { label: "How it decides", href: "/lab/reviewai" },
    ],
  },
  {
    name: "SubSavvy",
    cover: "subsavvy",
    status: "Experiment",
    summary:
      "Tracks subscriptions: what each one costs, when it renews and where the money goes. Built with Next.js and Supabase on an open-source starter. A prototype, never polished for production.",
    lesson: {
      problem:
        "I started with only rupees and dollars, at one fixed rate, and that assumption spread across the dashboard.",
      change:
        "I moved currencies into one place and let people choose their own. Now I'd treat currency as part of every price from the start.",
    },
    links: [{ label: "Demo", href: "https://subsavvy.vercel.app/" }],
  },
  {
    name: "React CopyX",
    cover: "copyx",
    status: "Open source",
    summary:
      "Small React hooks and utilities for copying text, JSON and HTML to the clipboard, with success states.",
    links: [
      { label: "Source", href: "https://github.com/amintai/react-copyx" },
      { label: "npm", href: "https://www.npmjs.com/package/react-copyx" },
    ],
  },
  {
    name: "Micro-frontend federation with Vite",
    cover: "micro-frontends",
    status: "Proof of concept",
    summary:
      "Tries out building a website from small, separate apps that load together as one (module federation).",
    links: [
      { label: "Source", href: "https://github.com/amintai/micro-frontend-federation-vite" },
      {
        label: "Article",
        href: "https://amintai.medium.com/understanding-micro-frontend-architecture-using-vite-module-federation-a-beginners-guide-bbdf62f7569d",
      },
    ],
  },
  {
    name: "AI research automation",
    cover: "research",
    status: "Experiment",
    summary:
      "A scheduled job that collects RSS feeds, asks Gemini for a report, turns it into a PDF and posts it to chat.",
    links: [
      { label: "Source", href: "https://github.com/amintai/ai-research-automated-workflow" },
    ],
  },
  {
    name: "AI video generation",
    cover: "video-generator",
    status: "Experiment",
    summary:
      "Assembles short videos from generated scripts, voiceovers and captions, with a credit model. A prototype, never polished for production.",
    lesson: {
      problem:
        "One video needs a script, a voice, captions and images from different services, and any of them can fail part-way.",
      change:
        "Credits are taken at the end, not at the start. Next time I'd run the steps in a background queue, so closing the tab doesn't lose the work.",
    },
    links: [
      { label: "Source", href: "https://github.com/amintai/short-video-generator-ai" },
    ],
  },
  {
    name: "Supabase website fix",
    cover: "contribution",
    status: "Contribution",
    summary:
      "A small merged fix for the active link colour in the navbar of the Supabase website, August 2023.",
    links: [
      { label: "Pull request #16623", href: "https://github.com/supabase/supabase/pull/16623" },
    ],
  },
];
