import { useState } from "react";
import { PageLink } from "./PageLink";

const stages = ["Request", "Queue", "Processing", "Complete"];
const lanes = [214, 242, 270];

/**
 * Three jobs moving through a queue. Two are processed at a time, and the third stalls and is retried.
 * The movement is all CSS, plays once, and rests with every job complete.
 * `study` is the address of a case study that uses this design, when one is published.
 */
export function JobFlow({ study }: { study?: string }) {
  const [run, setRun] = useState(0);
  return (
    <figure className="flow">
      <svg
        key={run}
        viewBox="0 0 400 348"
        role="img"
        aria-label="Three jobs move through Request, Queue, Processing and Complete. One stalls while processing, returns to the queue and then completes."
      >
        {lanes.map((x) => (
          <path className="flow-line" key={x} d={`M${x} 36v276`} />
        ))}
        <path className="flow-line" d="M300 220h24a12 12 0 0 0 12-12v-68a12 12 0 0 0-12-12h-18" />
        <path className="flow-line" d="m312 122-7 6 7 6" />
        {stages.map((name, i) => (
          <g key={name}>
            <rect
              className={`flow-stage flow-stage-${name.toLowerCase()}`}
              x="10"
              y={8 + i * 92}
              width="290"
              height="56"
              rx="10"
            />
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
      </svg>
      <figcaption>
        <p>
          Requests are recorded and queued, so slow work never holds up a reply. A job that stalls
          goes back to the queue.
        </p>
        <div className="flow-actions">
          {study && <PageLink to={study}>Where I've used this</PageLink>}
          <button type="button" onClick={() => setRun(run + 1)}>
            Play again
          </button>
        </div>
      </figcaption>
    </figure>
  );
}
