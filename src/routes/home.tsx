import type { Route } from "./+types/home";
import { Dilemmas } from "../components/Dilemmas";
import { ConceptRow } from "../components/ConceptRow";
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

/** A product from the lab. A shorter summary leaves the details to the lab page. */
const product = (name: string, summary?: string) => {
  const item = labItems.find((lab) => lab.name === name)!;
  return {
    title: item.name,
    cover: item.cover,
    summary: summary ?? item.summary,
    lesson: summary ? undefined : item.lesson,
    links: item.links,
    meta: [item.status],
  };
};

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
        <HeroStories />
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

      <Section title="Ideas I work with" more={{ to: "/concepts", label: "All concepts explained" }}>
        <ConceptRow />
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
          ReviewAI is live. The other two are prototypes I never polished for production. What went
          wrong, and what I did about it, is in <PageLink to="/lab">the lab</PageLink>.
        </p>
        <EntryList level={3} items={[product("ReviewAI")]} />
        <div className="prototypes">
          <EntryList
            level={3}
            layout="cards"
            items={[
              product("SubSavvy", "Shows what your subscriptions cost and when they renew."),
              product("AI video generation", "Turns a script into a short video with a voice and captions."),
            ]}
          />
        </div>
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
