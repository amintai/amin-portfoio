import { EntryList } from "../components/EntryList";
import { labItems } from "../content/lab";
import { pageMeta } from "../lib/meta";

const description =
  "Things I build and try outside my day job: one product, some experiments and a little open source.";

export const meta = () => pageMeta({ title: "Lab", description, path: "/lab" });

export default function Lab() {
  return (
    <>
      <div className="page-head">
        <h1>Lab</h1>
        <p>{description} Each one says what it is, because an experiment is not a product.</p>
      </div>
      <EntryList
        level={2}
        items={labItems.map(({ name, status, summary, links, cover, lesson }) => ({
          cover,
          title: name,
          summary,
          links,
          lesson,
          meta: [status],
        }))}
      />
    </>
  );
}
