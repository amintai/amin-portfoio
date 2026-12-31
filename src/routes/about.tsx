import { Link } from "react-router";
import { Section } from "../components/Section";
import { awards, education, roles } from "../content/experience";
import { formatRange } from "../lib/dates";
import { pageMeta } from "../lib/meta";

const description =
  "How I went from building frontend features to working on architecture, reliability and how teams make decisions.";

export const meta = () => pageMeta({ title: "About", description, path: "/about" });

export default function About() {
  return (
    <>
      <div className="page-head">
        <h1>From features to systems</h1>
      </div>
      <div className="prose">
        <p>
          I'm Amin, a Principal Software Engineer at Tntra in Vadodara, India. I joined in August
          2021, straight after my degree, and began with the frontend: e-commerce sites in
          Next.js, and screens and shared components for a manufacturing ERP.
        </p>
        <p>
          That work teaches you to look closely at one feature. As my roles changed, so did the
          questions. As an L2 engineer I led frontend work, reviewed code and mentored other
          engineers, and I had to think about how a team builds things, not only how I do. As a
          technical lead I was choosing the architecture for a new product and modernizing an
          existing one.
        </p>
        <p>
          Now my work covers frontend, backend, data, AI and infrastructure. A lot of it is about
          trade-offs: what the first version needs, what can wait, and what happens when something
          fails. I'm still hands-on. Being a principal engineer means contributing more broadly, not
          moving away from the code.
        </p>
        <p>
          Outside work I build things to learn from them. <a href="https://reviewai.pro/">ReviewAI</a>{" "}
          is the main one, and the rest are in <Link to="/lab">the lab</Link>. I'm especially
          interested in AI-assisted engineering: how specifications, plans and reviews can make the
          result better, rather than just quicker to produce.
        </p>
        <h2>How I work</h2>
        <p>Build what matters. Keep complexity intentional.</p>
        <p>
          In practice that means understanding the problem before choosing the tools, making
          trade-offs on purpose, and leaving a system easier for the next person to improve.
        </p>
      </div>

      <Section title="Roles at Tntra">
        <dl className="journey">
          {roles.map(({ title, start, end }) => (
            <div className="journey-row" key={title}>
              <dt>{formatRange(start, end)}</dt>
              <dd>{title}</dd>
            </div>
          ))}
        </dl>
        <p>
          <Link to="/resume">What I did in each role</Link>
        </p>
      </Section>

      <Section title="Education and awards">
        <ul className="points">
          <li>
            {education.degree}, {education.school}, {formatRange(education.start, education.end)}.
            CGPA {education.cgpa}.
          </li>
          {awards.map(({ name, detail }) => (
            <li key={name}>
              {name}. {detail}
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
