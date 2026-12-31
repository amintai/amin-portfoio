import type { ReactNode } from "react";

type Step = { year: string; title: string; text: string; drawing: ReactNode };

/** A small web page. The parts listed in `mine` are filled in. */
const page = (x: number, mine: number[]) => (
  <>
    <rect className="c-card" x={x} y="14" width="64" height="72" rx="7" />
    {[
      [8, 22, 48, 12],
      [8, 40, 22, 38],
      [34, 40, 22, 17],
      [34, 61, 22, 17],
    ].map(([dx, y, width, height], i) => (
      <rect className={mine.includes(i) ? "c-fill" : "c-bar"} key={i} x={x + dx} y={y} width={width} height={height} rx="3" />
    ))}
  </>
);
const all = [0, 1, 2, 3];
const block = (x: number, y: number) => <rect className="c-fill" x={x} y={y} width="30" height="22" rx="5" />;

/** Years match the role start dates in content/experience.ts. */
export const steps: Step[] = [
  {
    year: "2021",
    title: "Parts of a page",
    text: "I started on the frontend, building online stores with React and Next.js.",
    drawing: page(0, [2]),
  },
  {
    year: "2023",
    title: "The whole frontend",
    text: "I led frontend work, mentored engineers and automated releases.",
    drawing: page(0, all),
  },
  {
    year: "2025",
    title: "Whole products",
    text: "I designed the architecture for one new product and helped modernize another.",
    drawing: (
      <>
        <path className="c-path" d="M64 50h30" />
        {page(0, all)}
        {block(94, 39)}
      </>
    ),
  },
  {
    year: "2026",
    title: "How systems fit together",
    text: "I guide architecture from first design to production, and I still write code.",
    drawing: (
      <>
        <path className="c-path" d="M64 50h66M109 50V25h21M109 50v25h21" />
        {page(0, all)}
        {block(80, 39)}
        {block(126, 14)}
        {block(126, 39)}
        {block(126, 64)}
      </>
    ),
  },
];

/** How Amin's work has grown. Each drawing covers more of the system than the one before it. */
export function Journey() {
  return (
    <ol className="journey">
      {steps.map(({ year, title, text, drawing }) => (
        <li key={year}>
          <svg viewBox="-1 8 160 84" aria-hidden="true">
            {drawing}
          </svg>
          <div className="journey-text">
            <p className="meta">{year}</p>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
