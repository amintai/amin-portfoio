import type { Route } from "./+types/home";
import { Dilemmas } from "../components/Dilemmas";
import { Experience } from "../components/Experience";
import { EntryList } from "../components/EntryList";
import { HeroStories } from "../components/HeroStories";
import { Journey } from "../components/Journey";
import { PageLink } from "../components/PageLink";
import { Section } from "../components/Section";
import { articles } from "../content/articles";
import { labItems } from "../content/lab";
import { profile } from "../content/profile";
import { shorterWork } from "../content/shorter-work";
import { readEntries } from "../lib/content.server";
import { pageMeta, profilePageJsonLd } from "../lib/meta";
import { mergeWriting, writingMeta } from "../lib/writing";

const products = ["ReviewAI", "SubSavvy", "AI video generation"];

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
    /** Case studies that can be linked to. */
    published: studies.map(({ href }) => href),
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
        <HeroStories published={loaderData.published} />
      </div>

      <Section title="Selected work" more={{ to: "/work", label: "All work" }}>
        {loaderData.studies.length > 0 ? (
          <EntryList level={3} items={loaderData.studies} layout="cards" />
        ) : (
          <EntryList level={3} items={loaderData.otherWork} />
        )}
      </Section>

      <Section title="What would you do?" tinted>
        <p>Three situations from my work. Pick an answer to see mine, and what it costs.</p>
        <Dilemmas published={loaderData.published} />
      </Section>

      <Section title="Me in 30 seconds" more={{ to: "/about", label: "More about me" }}>
        <p>
          I'm Amin, an engineer in Vadodara, India. In over five years at Tntra, my work has grown
          from parts of a page to whole systems.
        </p>
        <Journey />
        <p>
          Outside work I design, build and run <a href="https://reviewai.pro/">ReviewAI</a> on my
          own, which helps people decide what to buy.{" "}
          <PageLink to="/lab/reviewai">See how it decides</PageLink> when reviews disagree.
        </p>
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

      <Section title="Products I've built on my own" more={{ to: "/lab", label: "Everything in the lab" }}>
        <p className="section-intro">
          One is live, and the other two were never polished for production. Each one taught me
          something.
        </p>
        <EntryList
          level={3}
          items={labItems
            .filter(({ name }) => products.includes(name))
            .map(({ name, status, summary, links, cover, lesson }) => ({
              title: name,
              cover,
              summary,
              links,
              lesson,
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
