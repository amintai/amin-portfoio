import { Link } from "react-router";
import type { Route } from "./+types/home";
import { EntryList } from "../components/EntryList";
import { Section } from "../components/Section";
import { articles } from "../content/articles";
import { roles } from "../content/experience";
import { labItems } from "../content/lab";
import { profile, SITE_URL } from "../content/profile";
import { readEntries } from "../lib/content.server";
import { formatRange } from "../lib/dates";
import { pageMeta } from "../lib/meta";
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

export const loader = () => ({
  studies: readEntries("work")
    .slice(0, 2)
    .map(({ slug, title, summary }) => ({ title, summary, href: `/work/${slug}` })),
  writing: mergeWriting(readEntries("writing"), articles).slice(0, 3),
});

export const meta = () =>
  pageMeta({
    title: "Home",
    description: `${profile.title} at ${profile.employer}. ${profile.summary}`,
    path: "/",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "Person",
      name: profile.name,
      url: SITE_URL,
      jobTitle: profile.title,
      worksFor: { "@type": "Organization", name: profile.employer },
      sameAs: profile.links.map(({ href }) => href),
    },
  });

export default function Home({ loaderData }: Route.ComponentProps) {
  return (
    <>
      <div className="hero">
        <p className="muted">
          {profile.title} at {profile.employer}
        </p>
        <h1>{profile.headline}</h1>
        <p className="lead">{profile.summary}</p>
      </div>

      <Section title="Selected work">
        <EntryList level={3} items={loaderData.studies} />
        <p>
          <Link to="/work">All work</Link>
        </p>
      </Section>

      <Section title="What I focus on">
        <div className="focus">
          {focus.map(({ title, text }) => (
            <div key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Recent writing">
        <EntryList
          level={3}
          items={loaderData.writing.map((item) => ({
            title: item.title,
            href: item.href,
            summary: item.summary,
            meta: [writingMeta(item)],
          }))}
        />
        <p>
          <Link to="/writing">All writing</Link>
        </p>
      </Section>

      <Section title="From the lab">
        <EntryList
          level={3}
          items={labItems
            .filter(({ name }) => labPicks.includes(name))
            .map(({ name, status, summary, links }) => ({
              title: name,
              summary,
              links,
              meta: [status],
            }))}
        />
        <p>
          <Link to="/lab">Everything in the lab</Link>
        </p>
      </Section>

      <Section title="Journey">
        <p>Over five years at Tntra, from building features to thinking about whole systems.</p>
        <dl className="journey">
          {roles.map(({ title, start, end }) => (
            <div className="journey-row" key={title}>
              <dt>{formatRange(start, end)}</dt>
              <dd>{title}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title="Contact">
        <p>
          If you're working on something in these areas, or want to compare notes, write to me at{" "}
          <a href={`mailto:${profile.email}`}>{profile.email}</a>.
        </p>
      </Section>
    </>
  );
}
