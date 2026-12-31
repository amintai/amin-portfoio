import type { Link } from "./profile";

export type LabStatus =
  | "Active"
  | "Experiment"
  | "Proof of concept"
  | "Open source"
  | "Contribution"
  | "Archived";

export type LabItem = { name: string; status: LabStatus; summary: string; links: Link[]; cover: string };

export const labItems: LabItem[] = [
  {
    name: "ReviewAI",
    cover: "reviewai",
    status: "Active",
    summary:
      "Compares signals from Amazon reviews, Reddit and YouTube to help people decide whether to buy something. I design, build and run it on my own.",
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
      "Explores sharing frontend capabilities between separately built apps using module federation.",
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
    links: [
      { label: "Demo", href: "https://short-video-generator-ai-ebon.vercel.app/" },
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
