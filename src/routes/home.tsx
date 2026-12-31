import type { Route } from "./+types/home";
import { Experience } from "../components/Experience";
import { EntryList } from "../components/EntryList";
import { JobFlow } from "../components/JobFlow";
import { PageLink } from "../components/PageLink";
import { Section } from "../components/Section";
import { articles } from "../content/articles";
import { labItems } from "../content/lab";
import { profile } from "../content/profile";
import { shorterWork } from "../content/shorter-work";
import { readEntries } from "../lib/content.server";
import { pageMeta, profilePageJsonLd } from "../lib/meta";
import { mergeWriting, writingMeta } from "../lib/writing";

const labPicks = ["ReviewAI", "React CopyX", "Micro-frontend federation with Vite"];

const focus = [
  {
    title: "Architecture and system design",
    text: "Understanding the problem first, then making deliberate trade-offs. Recently that has meant a pragmatic modular monolith for a new product.",
  },
  {
    title: "Reliable cloud and async systems",
    text: "Moving expensive work into the background, with bounded processing, retries and observability, while keeping infrastructure cost in view.",
  },
  {
    title: "AI-assisted engineering",
    text: "Spec-driven workflows that go from research to specification, plan, implementation and review. The aim is better engineering, not just more code.",
  },
];

export const loader = () => {
  const studies = readEntries("work").map(({ slug, title, summary, cover }) => ({
    title,
    summary,
    cover: cover ?? undefined,
    href: `/work/${slug}`,
  }));
  return {
    studies: studies.slice(0, 2),
    // Shown only while no case study is published.
    otherWork: studies.length > 0 ? [] : shorterWork.slice(0, 2).map(({ title, summary }) => ({ title, summary })),
    flowStudy: studies.find(({ href }) => href === "/work/environmental-intelligence")?.href,
    writing: mergeWriting(readEntries("writing"), articles).slice(0, 3),
  };
};

export const meta = () =>
  pageMeta({
    title: "Home",
    description: `${profile.title} at ${profile.employer}. ${profile.summary}`,
    path: "/",
    jsonLd: profilePageJsonLd("/"),
  });

export default function Home({ loaderData }: Route.ComponentProps) {
  return (
    <>
      <div className="hero">
        <div className="hero-text">
          <h1>{profile.headline}</h1>
          <div className="lead">
            <p className="who">
              {profile.title} at {profile.employer}
            </p>
            <p>{profile.summary}</p>
          </div>
          <div className="actions">
            <PageLink className="button" to="/work">
              See my work
            </PageLink>
            <a className="button button-quiet" href={`mailto:${profile.email}`}>
              Email me
            </a>
          </div>
        </div>
        <JobFlow study={loaderData.flowStudy} />
      </div>

      <Section title="Selected work" more={{ to: "/work", label: "All work" }}>
        {loaderData.studies.length > 0 ? (
          <EntryList level={3} items={loaderData.studies} layout="cards" />
        ) : (
          <EntryList level={3} items={loaderData.otherWork} />
        )}
      </Section>

      <Section title="What I focus on" tinted>
        <div className="focus">
          {focus.map(({ title, text }) => (
            <div key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="About me" more={{ to: "/about", label: "More about me" }}>
        <div className="columns">
          <p>
            I'm Amin, an engineer in Vadodara, India. I started on the frontend, building e-commerce
            and manufacturing products with React and Next.js. Over more than five years at Tntra my
            work has widened from features to whole systems: architecture, background processing,
            reliability, cloud cost, and how teams decide what to build.
          </p>
          <p>
            I still write code, and I like helping other engineers get better at it. Outside work I
            build and run <a href="https://reviewai.pro/">ReviewAI</a>, share small open-source tools,
            and write about what I learn along the way.
          </p>
        </div>
      </Section>

      <Section title="Experience" more={{ to: "/resume", label: "What I did in each role" }}>
        <Experience />
      </Section>

      <Section title="Recent writing" more={{ to: "/writing", label: "All writing" }}>
        <EntryList
          level={3}
          layout="cards"
          items={loaderData.writing.map((item) => ({
            title: item.title,
            href: item.href,
            summary: item.summary,
            cover: item.cover,
            meta: [writingMeta(item)],
          }))}
        />
      </Section>

      <Section title="From the lab" more={{ to: "/lab", label: "Everything in the lab" }}>
        <EntryList
          level={3}
          items={labItems
            .filter(({ name }) => labPicks.includes(name))
            .map(({ name, status, summary, links, cover }) => ({
              title: name,
              cover,
              summary,
              links,
              meta: [status],
            }))}
        />
      </Section>

      <Section title="Contact">
        <p>
          If you're working on something in these areas, or want to compare notes, write to me.
        </p>
        <a className="contact-email" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <p>
          Thinking about working with me? <PageLink to="/work-with-me">Work with me</PageLink>
        </p>
      </Section>
    </>
  );
}
