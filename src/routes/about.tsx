import { PageLink } from "../components/PageLink";
import { Experience } from "../components/Experience";
import { Section } from "../components/Section";
import { Skills } from "../components/Skills";
import { awards, education } from "../content/experience";
import { profile } from "../content/profile";
import { formatRange } from "../lib/dates";
import { pageMeta, profilePageJsonLd } from "../lib/meta";

const description =
  "How I went from building frontend features to working on architecture, reliability and how teams make decisions.";

export const meta = () =>
  pageMeta({ title: "About", description, path: "/about", jsonLd: profilePageJsonLd("/about") });

export default function About() {
  return (
    <>
      <div className="page-head">
        <h1>From features to systems</h1>
      </div>
      <div className="about-intro">
        <img className="portrait" src={profile.photo.src} alt={profile.photo.alt} width="640" height="640" />
        <div className="prose">
          <p>
            I'm Amin, a Principal Software Engineer at Tntra in Vadodara, India. I joined in August
            2021, straight after my degree. My earlier work was on the frontend: e-commerce sites in
            Next.js, and workflows and shared components for a manufacturing ERP.
          </p>
          <p>
            The scope grew with each role. As an L2 engineer I led frontend work, designed reusable
            components, reviewed code and mentored other engineers. As a technical lead I defined the
            architecture for a new product and helped modernize an existing one.
          </p>
          <p>
            Now my work covers frontend, backend, data, AI and infrastructure. A lot of it is about
            trade-offs: what the first version needs, what can wait, and what happens when something
            fails. I'm still hands-on. Being a principal engineer means contributing more broadly, not
            moving away from the code.
          </p>
          <p>
            Outside work I build things to learn from them. <a href="https://reviewai.pro/">ReviewAI</a>{" "}
            is the main one, and the rest are in <PageLink to="/lab">the lab</PageLink>. I'm especially
            interested in AI-assisted engineering: how specifications, plans and reviews can make the
            result better, rather than just quicker to produce.
          </p>
          <h2>Working with people</h2>
          <p>
            A good part of my job is helping other engineers. I've mentored teammates and React
            interns, run knowledge-sharing sessions, and reviewed a lot of code. As my role has grown
            I've also spent more time with product and design, making sure we agree on the problem
            before we build the answer.
          </p>
          <h2>How I work</h2>
          <p>Build what matters. Keep complexity intentional.</p>
          <p>
            In practice that means understanding the problem before choosing the tools, making
            trade-offs on purpose, and leaving a system easier for the next person to improve.
          </p>
        </div>
      </div>

      <Section title="Experience" more={{ to: "/resume", label: "What I did in each role" }}>
        <Experience />
      </Section>

      <Section title="What I work with">
        <Skills />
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
