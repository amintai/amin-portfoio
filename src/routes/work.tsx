import type { Route } from "./+types/work";
import { EntryList } from "../components/EntryList";
import { shorterWork } from "../content/shorter-work";
import { readEntries } from "../lib/content.server";
import { pageMeta } from "../lib/meta";

const description =
  "Engineering work at Tntra, described without naming clients: what each product is and what I contributed.";

export const loader = () => ({
  studies: readEntries("work").map(({ slug, title, summary, role, status, cover }) => ({
    slug, title, summary, role, status, cover,
  })),
});

export const meta = () => pageMeta({ title: "Work", description, path: "/work" });

const details = (role: string | null, status: string | null) =>
  [role && `Role: ${role}`, status && `Status: ${status}`].filter((line) => line !== null) as string[];

export default function Work({ loaderData }: Route.ComponentProps) {
  return (
    <>
      <div className="page-head">
        <h1>Work</h1>
        <p>
          What I've worked on at Tntra, described without naming clients.
          {loaderData.studies.length > 0 && " Linked titles are full case studies."}
        </p>
      </div>
      <EntryList
        level={2}
        items={[
          ...loaderData.studies.map(({ slug, title, summary, role, status, cover }) => ({
            cover: cover ?? undefined,
            title,
            summary,
            href: `/work/${slug}`,
            meta: details(role, status),
          })),
          ...shorterWork.map(({ title, summary, role, status }) => ({
            title,
            summary,
            meta: details(role, status),
          })),
        ]}
      />
    </>
  );
}
