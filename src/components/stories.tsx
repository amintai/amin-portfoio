import type { CSSProperties, ReactNode } from "react";

export type Story = {
  id: string;
  name: string;
  caption: string;
  /** The whole story in words, for people who can't see the drawing. */
  description: string;
  link?: { to: string; label: string };
  drawing: ReactNode;
};

const geospatial = { to: "/work/geospatial-processing", label: "Where I've used this" };
const range = (n: number) => Array.from({ length: n }, (_, i) => i);
/** Values for one shape, read by its keyframes in stories.css. */
const vars = (values: Record<`--${string}`, string | number>) => values as CSSProperties;

const box = (x: number, y: number, width: number, height: number, className = "") => (
  <rect className={`flow-stage ${className}`} x={x} y={y} width={width} height={height} rx="10" />
);

const stages = ["Request", "Queue", "Processing", "Complete"];
const lanes = [214, 242, 270];

const stalledJob = (
  <>
    {lanes.map((x) => (
      <path className="flow-line" key={x} d={`M${x} 36v276`} />
    ))}
    <path className="flow-line" d="M300 220h24a12 12 0 0 0 12-12v-68a12 12 0 0 0-12-12h-18" />
    <path className="flow-line" d="m312 122-7 6 7 6" />
    {stages.map((name, i) => (
      <g key={name}>
        {box(10, 8 + i * 92, 290, 56, `flow-stage-${name.toLowerCase()}`)}
        <text x="30" y={42 + i * 92}>
          {name}
        </text>
      </g>
    ))}
    <text className="flow-note" x="347" y="180">
      Retry
    </text>
    {lanes.map((x, i) => (
      <circle className={`job job-${i + 1}`} key={x} cx={x} cy="36" r="8" />
    ))}
  </>
);

const missing = [4, 9, 10, 15, 21];

const dataCoverage = (
  <>
    {range(24).map((i) => {
      const cell = { x: 60 + (i % 6) * 48, y: 12 + Math.floor(i / 6) * 40, width: 40, height: 32, rx: 6 };
      return (
        <g key={i}>
          <rect className="flow-stage" {...cell} />
          {missing.includes(i) ? (
            <rect className="cell-missing" {...cell} />
          ) : (
            <rect className="cell-filled" style={vars({ "--i": (i % 6) + Math.floor(i / 6) })} {...cell} />
          )}
        </g>
      );
    })}
    {box(60, 196, 280, 140)}
    <text className="flow-note" x="82" y="232">
      Result
    </text>
    <g className="coverage-result">
      <text x="82" y="266">
        Partial coverage
      </text>
      <rect className="story-track" x="82" y="290" width="236" height="12" rx="6" />
      <rect className="coverage-bar" x="82" y="290" width="187" height="12" rx="6" />
    </g>
  </>
);

const modules = [
  [34, 62],
  [216, 62],
  [34, 212],
  [216, 212],
];

const oneApp = (
  <>
    <rect className="flow-line" x="10" y="8" width="380" height="332" rx="16" />
    <text x="34" y="44">
      One app
    </text>
    {modules.map(([x, y], i) => {
      const edge = x === 34 ? 184 : 216;
      return (
        <g key={i}>
          {box(x, y, 150, 104, i === 2 ? "module-asked" : "")}
          <path className="module-gap" d={`M${edge} ${y + 26}v28`} />
          <path className="module-post" d={`M${edge - 5} ${y + 26}h10m-10 28h10`} />
          <text x={x + 75} y={y + 86} textAnchor="middle">
            Module
          </text>
        </g>
      );
    })}
    <circle className="dot module-direct" r="8" style={vars({ "--x": "291px", "--y": "102px" })} />
    <circle className="dot module-detour" r="8" style={vars({ "--x": "109px", "--y": "102px" })} />
  </>
);

const limits = (
  <>
    {box(10, 8, 380, 76)}
    <text x="30" y="53">
      Waiting
    </text>
    {box(10, 104, 380, 44, "quota-gate")}
    <text x="30" y="133">
      Quota
    </text>
    {box(10, 168, 380, 60)}
    <text x="30" y="205">
      Running
    </text>
    {box(10, 248, 380, 92)}
    <text x="30" y="301">
      Complete
    </text>
    {range(12).map((i) => {
      const column = 210 + (i % 6) * 30;
      const row = Math.floor(i / 6) * 28;
      return (
        <circle
          className={`dot quota-job quota-batch-${Math.floor(i / 4) + 1}`}
          key={i}
          r="8"
          style={vars({
            "--x": `${column}px`,
            "--y": `${280 + row}px`,
            "--wait-y": `${32 + row}px`,
            "--run-x": `${240 + (i % 4) * 30}px`,
          })}
        />
      );
    })}
  </>
);

const loadFirst = (
  <>
    <rect className="flow-stage load-phone" x="24" y="8" width="150" height="332" rx="22" />
    {[164, 188, 212, 236].map((y, i) => (
      <rect className="story-track load-text" key={y} x="44" y={y} width={[110, 92, 110, 64][i]} height="10" rx="5" />
    ))}
    <text className="flow-note load-later" x="315" y="112" textAnchor="middle">
      Later
    </text>
    {range(6).map((i) =>
      i < 2 ? (
        <rect
          className="load-first"
          key={i}
          width="110"
          height="40"
          rx="8"
          style={vars({ "--x": "44px", "--y": `${44 + i * 54}px`, "--queue-y": `${20 + i * 54}px` })}
        />
      ) : (
        <rect
          className="flow-stage load-rest"
          key={i}
          width="110"
          height="40"
          rx="8"
          style={vars({ "--x": "260px", "--y": `${20 + i * 54}px` })}
        />
      )
    )}
  </>
);

const specToShipped = (
  <>
    <path className="flow-line" d="M122 68h22M256 68h22M320 116v96M348 212v-96M278 260h-22" />
    <path className="flow-line" d="m137 62 7 6-7 6M271 62l7 6-7 6M314 205l6 7 6-7M342 123l6-7 6 7M263 254l-7 6 7 6" />
    {["Spec", "Plan", "Build"].map((name, i) => (
      <g key={name}>
        {box(10 + i * 134, 20, 112, 96)}
        <text x={66 + i * 134} y="56" textAnchor="middle">
          {name}
        </text>
      </g>
    ))}
    {box(278, 212, 112, 96, "spec-review")}
    <text x="334" y="248" textAnchor="middle">
      Review
    </text>
    {box(10, 212, 246, 96)}
    <text x="133" y="248" textAnchor="middle">
      Shipped
    </text>
    <circle className="dot spec-idea" r="8" style={vars({ "--x": "133px", "--y": "280px" })} />
  </>
);

/** In playing order. Each drawing uses a 400 by 348 field, and with no animation it shows its ending. */
export const stories: Story[] = [
  {
    id: "stalled-job",
    name: "A stalled job recovers",
    caption: "A job that stops making progress goes back to the queue and is tried again.",
    description:
      "Three jobs move through Request, Queue, Processing and Complete. One stalls while processing, returns to the queue and then completes.",
    link: geospatial,
    drawing: stalledJob,
  },
  {
    id: "data-coverage",
    name: "Honest data coverage",
    caption: "When data is missing, the result says so instead of looking complete.",
    description:
      "A grid fills with data, but five cells stay empty. The result reads Partial coverage, with a bar that stops short of full.",
    drawing: dataCoverage,
  },
  {
    id: "one-app",
    name: "One app, clear boundaries",
    caption: "One application to deploy, with parts that only talk through agreed boundaries.",
    description:
      "Four modules sit inside one app. One message passes between two modules through their openings. Another is stopped by a module's wall, then goes around and uses the openings.",
    link: geospatial,
    drawing: oneApp,
  },
  {
    id: "limits",
    name: "Limits on purpose",
    caption: "A burst of work is released in small batches, so it never exceeds the limit.",
    description:
      "Twelve jobs arrive at once and wait behind a quota. It lets four run at a time, until all twelve are complete.",
    link: geospatial,
    drawing: limits,
  },
  {
    id: "load-first",
    name: "Load only what's needed",
    caption: "The page shows what a visitor needs first. Everything else waits until it's needed.",
    description:
      "Six parts of a page try to load together and jam, leaving a phone screen blank. Two essential parts go first and the page appears. The other four wait for later.",
    link: { to: "/resume", label: "Where I've used this" },
    drawing: loadFirst,
  },
  {
    id: "spec-to-shipped",
    name: "Spec to shipped",
    caption: "AI helps at every step, and nothing ships until it passes review.",
    description:
      "An idea moves through Spec, Plan and Build to Review. Review sends it back to Build once. It then passes and is shipped.",
    drawing: specToShipped,
  },
];
