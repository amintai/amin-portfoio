import type { Route } from "./+types/concepts";
import { ConceptFigure } from "../components/ConceptFigure";
import { PageLink } from "../components/PageLink";
import { conceptGroups, type Concept } from "../content/concepts";
import { readEntries } from "../lib/content.server";
import { pageMeta } from "../lib/meta";

const title = "Concepts";
const description =
  "The ideas behind systems that stay fast, honest and easy to change. Each one has a short animation, an example, and what it costs.";

export const loader = () => ({ published: readEntries("work").map(({ slug }) => `/work/${slug}`) });

export const meta = () => pageMeta({ title, description, path: "/concepts" });

const steps: [string, "situation" | "problem" | "fix" | "cost"][] = [
  ["The situation", "situation"],
  ["What goes wrong", "problem"],
  ["What fixes it", "fix"],
  ["What it costs", "cost"],
];

function Where({ link, published }: { link: Concept["link"]; published: string[] }) {
  if (!link || (link.to.startsWith("/work/") && !published.includes(link.to))) return null;
  return (
    <p>{link.to.startsWith("/") ? <PageLink to={link.to}>{link.label}</PageLink> : <a href={link.to}>{link.label}</a>}</p>
  );
}

export default function Concepts({ loaderData }: Route.ComponentProps) {
  return (
    <>
      <div className="page-head">
        <h1>{title}</h1>
        <p>{description}</p>
        <p className="meta">
          The situations are examples. The label on each idea says how I know it: used at work, built on my own, tried
          in a proof of concept, or a pattern I know without a project to show for it.
        </p>
      </div>

      <nav className="concept-index" aria-label="Concepts on this page">
        {conceptGroups.map((group) => (
          <div key={group.id}>
            <p>{group.title}</p>
            <ul>
              {group.concepts.map(({ id, name }) => (
                <li key={id}>
                  <a href={`#${id}`}>{name}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      {conceptGroups.map((group) => (
        <section className="section" key={group.id} aria-labelledby={group.id}>
          <div className="section-head">
            <h2 id={group.id}>{group.title}</h2>
          </div>
          {group.concepts.map((concept) => (
            <article className="concept" id={concept.id} key={concept.id} aria-labelledby={`${concept.id}-name`}>
              <ConceptFigure concept={concept} />
              <div>
                <h3 id={`${concept.id}-name`}>{concept.name}</h3>
                <p className="meta">{concept.known}</p>
                <p className="concept-idea">{concept.comparison}</p>
                <p>{concept.caption}</p>
                <dl>
                  {steps.map(([label, key]) => (
                    <div key={key}>
                      <dt>{label}</dt>
                      <dd>{concept[key]}</dd>
                    </div>
                  ))}
                </dl>
                <Where link={concept.link} published={loaderData.published} />
              </div>
            </article>
          ))}
        </section>
      ))}
    </>
  );
}
