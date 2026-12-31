import { Experience } from "../components/Experience";
import { Section } from "../components/Section";
import { Skills } from "../components/Skills";
import { education } from "../content/experience";
import { profile } from "../content/profile";
import { formatRange } from "../lib/dates";
import { pageMeta } from "../lib/meta";

const description = `${profile.title} with over five years of experience across full-stack products, software architecture and technical leadership.`;

export const meta = () => pageMeta({ title: "Resume", description, path: "/resume" });

export function ResumeAccess({ pdf }: { pdf: string | null }) {
  if (pdf) {
    return (
      <p>
        <a className="button" href={pdf}>Download my resume (PDF)</a>
      </p>
    );
  }
  return (
    <p>
      For the full document,{" "}
      <a href={`mailto:${profile.email}?subject=Resume%20request`}>email me</a> and I'll send the
      latest version.
    </p>
  );
}

export default function Resume() {
  return (
    <>
      <div className="page-head">
        <h1>Resume</h1>
        <p>{description}</p>
        <ResumeAccess pdf={profile.resumePdf} />
      </div>
      <Section title="Experience at Tntra">
        <Experience full />
      </Section>
      <Section title="Skills">
        <Skills />
      </Section>
      <Section title="Education">
        <p>
          {education.degree}, {education.school}, {formatRange(education.start, education.end)}. CGPA{" "}
          {education.cgpa}.
        </p>
      </Section>
    </>
  );
}
