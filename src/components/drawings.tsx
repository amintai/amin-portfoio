import type { CSSProperties, ReactNode } from "react";
import type { ConceptId } from "../content/concepts";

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

const codeOverAi = (
  <>
    {box(10, 8, 380, 92)}
    <text x="30" y="44">
      AI says
    </text>
    <text x="370" y="44" textAnchor="end">
      85
    </text>
    <rect className="story-track" x="30" y="64" width="340" height="12" rx="6" />
    <rect className="bar move ai-says" x="30" y="64" width="289" height="12" rx="6" />
    {box(10, 128, 380, 72)}
    <text x="30" y="171">
      Only 5 reviews
    </text>
    {range(5).map((i) => (
      <circle className="dot move ai-review" key={i} r="8" style={vars({ "--x": `${242 + i * 30}px`, "--y": "164px" })} />
    ))}
    {box(10, 228, 380, 112)}
    <text x="30" y="264">
      Shown
    </text>
    <text className="move ai-shown" x="370" y="264" textAnchor="end">
      60
    </text>
    <rect className="story-track" x="30" y="292" width="340" height="12" rx="6" />
    <rect className="bar move ai-capped" x="30" y="292" width="204" height="12" rx="6" />
    <path className="amber-line move ai-ceiling" d="M236 280v36" />
  </>
);

const replyNow = (
  <>
    <path className="flow-line" d="M142 60h116m-7-6 7 6-7 6M258 88h-116m7-6-7 6 7 6M325 122v104m-6-7 6 7 6-7M258 284h-116m7-6-7 6 7 6" />
    {[
      ["Person", 10, 20],
      ["App", 260, 20],
      ["Queue", 260, 228],
      ["Email", 10, 228],
    ].map(([name, x, y]) => (
      <g key={name}>
        {box(Number(x), Number(y), 130, 100)}
        <text x={Number(x) + 65} y={Number(y) + 38} textAnchor="middle">
          {name}
        </text>
      </g>
    ))}
    <text className="flow-note move reply-saved" x="75" y="150" textAnchor="middle">
      Saved
    </text>
    <text className="flow-note move reply-sent" x="75" y="212" textAnchor="middle">
      Sent later
    </text>
    <circle className="dot move reply-answer" r="8" style={vars({ "--x": "75px", "--y": "92px" })} />
    <circle className="dot move reply-email" r="8" style={vars({ "--x": "75px", "--y": "300px" })} />
  </>
);

const upgradeInSteps = (
  <>
    <rect className="flow-line" x="10" y="8" width="380" height="250" rx="16" />
    <text x="30" y="46">
      Still in use
    </text>
    {range(4).map((i) => (
      <g key={i} style={vars({ "--i": i })}>
        <rect className="part move part-new" x={30 + i * 87} y="66" width="79" height="172" rx="10" />
        <text className="gone move part-old-name" x={69.5 + i * 87} y="106" textAnchor="middle">
          Old
        </text>
        <text className="move part-new-name" x={69.5 + i * 87} y="106" textAnchor="middle">
          New
        </text>
      </g>
    ))}
    <path className="flow-line" d="M20 180h360" />
    {box(10, 278, 380, 62)}
    <text x="30" y="316">
      Requests answered
    </text>
    {range(4).map((i) => (
      <circle className="dot move part-request" key={i} r="8" style={vars({ "--i": i, "--x": `${276 + i * 30}px`, "--y": "309px" })} />
    ))}
  </>
);

const askedTwice = (
  <>
    <path className="flow-line" d="M100 86v48m-6-7 6 7 6-7M100 222v40m-6-7 6 7 6-7" />
    {box(10, 8, 180, 76)}
    <text x="100" y="36" textAnchor="middle">
      First
    </text>
    {box(210, 8, 180, 76)}
    <text x="300" y="36" textAnchor="middle">
      Second
    </text>
    {box(10, 136, 380, 84, "move twice-running")}
    <text x="140" y="185">
      Running
    </text>
    {box(10, 264, 380, 76)}
    <text x="140" y="309">
      One result
    </text>
    <text className="flow-note move twice-note" x="300" y="116" textAnchor="middle">
      Already running
    </text>
    <circle className="dot move twice-first" r="8" style={vars({ "--x": "100px", "--y": "302px" })} />
    <circle className="dot move twice-second" r="8" style={vars({ "--x": "300px", "--y": "60px" })} />
  </>
);

const oldAnswerFirst = (
  <>
    {box(60, 8, 280, 208)}
    <text x="84" y="48">
      Report
    </text>
    <text className="gone move old-label" x="316" y="48" textAnchor="end">
      Old
    </text>
    <text className="move new-label" x="316" y="48" textAnchor="end">
      New
    </text>
    {[60, 90, 74, 112].map((height, i) => (
      <rect
        className="bar move old-bar"
        key={i}
        x={84 + i * 64}
        y={192 - height}
        width="40"
        height={height}
        rx="5"
        style={vars({ "--from": [0.9, 0.5, 1.2, 0.55][i] })}
      />
    ))}
    {box(10, 248, 380, 92)}
    <text x="30" y="284">
      New report
    </text>
    <rect className="story-track" x="30" y="304" width="340" height="12" rx="6" />
    <rect className="bar move old-progress" x="30" y="304" width="340" height="12" rx="6" />
  </>
);

const failingService = (
  <>
    <path className="flow-line" d="M130 144h30M240 144h30" />
    {box(10, 60, 120, 120)}
    <text x="70" y="98" textAnchor="middle">
      App
    </text>
    {box(270, 60, 120, 120, "move breaker-service")}
    <text x="330" y="98" textAnchor="middle">
      Service
    </text>
    <path className="switch move breaker-switch" d="M160 144h80" />
    <circle className="switch-post" cx="160" cy="144" r="5" />
    <circle className="switch-post" cx="240" cy="144" r="5" />
    {["a", "b", "c"].map((call) => (
      <circle className={`dot gone move breaker-${call}`} key={call} r="8" style={vars({ "--x": "70px", "--y": "144px" })} />
    ))}
    <circle className="dot move breaker-test" r="8" style={vars({ "--x": "330px", "--y": "144px" })} />
    {box(10, 240, 380, 76)}
    <text className="gone move breaker-failing" x="200" y="285" textAnchor="middle">
      Calls are failing
    </text>
    <text className="gone move breaker-paused" x="200" y="285" textAnchor="middle">
      Calls paused
    </text>
    <text className="move breaker-working" x="200" y="285" textAnchor="middle">
      Working again
    </text>
  </>
);

const parts = ["A", "B", "C", "B"];

const separateApps = (
  <>
    <rect className="flow-line" x="10" y="8" width="380" height="186" rx="16" />
    <text x="30" y="46">
      One page
    </text>
    {range(3).map((i) => (
      <g key={i}>
        <rect className="slot" x={26 + i * 119} y="72" width="110" height="100" rx="10" />
        <path className="flow-line" d={`M${81 + i * 119} 262v-62m-6 7 6-7 6 7`} />
        {box(26 + i * 119, 264, 110, 76)}
        <text x={81 + i * 119} y="309" textAnchor="middle">
          Team {parts[i]}
        </text>
      </g>
    ))}
    {parts.map((name, i) => (
      <g className="tile move tile-in" key={i} style={vars({ "--i": i, "--x": `${26 + [0, 1, 2, 1][i] * 119}px`, "--y": "72px" })}>
        <rect className={i === 3 ? "part part-update" : "part"} width="110" height="100" rx="10" />
        <text x="55" y="57" textAnchor="middle">
          {name}
        </text>
      </g>
    ))}
  </>
);

const findItFast = (
  <>
    {[
      ["No index", "8 rows read", "slow"],
      ["Index", "Straight there", "fast"],
    ].map(([name, result, speed], side) => (
      <g key={name}>
        <text x={100 + side * 200} y="28" textAnchor="middle">
          {name}
        </text>
        {range(9).map((i) => (
          <rect className="flow-stage" key={i} x={20 + side * 200} y={44 + i * 29} width="160" height="22" rx="6" />
        ))}
        <rect
          className={`dot move find-${speed}`}
          width="160"
          height="22"
          rx="6"
          style={vars({ "--x": `${20 + side * 200}px`, "--y": `${44 + 7 * 29}px` })}
        />
        <text className={`flow-note move find-${speed}-result`} x={100 + side * 200} y="334" textAnchor="middle">
          {result}
        </text>
      </g>
    ))}
  </>
);

const gradualRelease = (
  <>
    {box(10, 8, 380, 76)}
    <text x="30" y="53">
      New version
    </text>
    {["5%", "Rolled back", "5%", "25%", "100%"].map((share, i) => (
      <text className={`move release-${i + 1}${i < 4 ? " gone" : ""}`} key={i} x="370" y="53" textAnchor="end">
        {share}
      </text>
    ))}
    {box(10, 108, 380, 232)}
    {range(20).map((i) => (
      <circle
        className={`person move ${i === 0 ? "person-first" : i < 5 ? "person-some" : "person-rest"}`}
        key={i}
        cx={64 + (i % 5) * 68}
        cy={146 + Math.floor(i / 5) * 52}
        r="14"
      />
    ))}
  </>
);

const lastItem = (
  <>
    <path className="flow-line" d="M100 94v36M300 94v36M100 218v36m-6-7 6 7 6-7M300 218v36m-6-7 6 7 6-7" />
    {["Buyer A", "Buyer B"].map((name, i) => (
      <g key={name}>
        {box(10 + i * 200, 8, 180, 84)}
        <text x={100 + i * 200} y="40" textAnchor="middle">
          {name}
        </text>
      </g>
    ))}
    {box(10, 132, 380, 84, "move item-lock")}
    <text className="gone move item-one" x="200" y="181" textAnchor="middle">
      1 left
    </text>
    <text className="move item-none" x="200" y="181" textAnchor="middle">
      0 left
    </text>
    {["Bought", "Sold out"].map((name, i) => (
      <g key={name}>
        {box(10 + i * 200, 256, 180, 84)}
        <text x={100 + i * 200} y="288" textAnchor="middle">
          {name}
        </text>
      </g>
    ))}
    <circle className="dot move item-first" r="8" style={vars({ "--x": "100px", "--y": "316px" })} />
    <circle className="dot move item-second" r="8" style={vars({ "--x": "300px", "--y": "316px" })} />
  </>
);

/** Each drawing uses a 400 by 348 field, and with no animation it shows its ending. */
export const drawings: Record<ConceptId, ReactNode> = {
  "stalled-job": stalledJob,
  "asked-twice": askedTwice,
  "failing-service": failingService,
  "last-item": lastItem,
  "data-coverage": dataCoverage,
  "reply-now": replyNow,
  "old-answer-first": oldAnswerFirst,
  "find-it-fast": findItFast,
  "load-first": loadFirst,
  "one-app": oneApp,
  "upgrade-in-steps": upgradeInSteps,
  limits,
  "separate-apps": separateApps,
  "code-over-ai": codeOverAi,
  "gradual-release": gradualRelease,
  "spec-to-shipped": specToShipped,
};
