import type { ReactNode } from "react";

/** Real screenshots, 3:2, in public/images. */
export const screenshots: Record<string, { src: string; alt: string }> = {
  reviewai: {
    src: "/images/reviewai.webp",
    alt: "ReviewAI showing a buy verdict for a pair of headphones, with trust and confidence scores",
  },
  subsavvy: {
    src: "/images/subsavvy.webp",
    alt: "Landing page of SubSavvy, with the headline Track. Analyze. Save.",
  },
  "video-generator": {
    src: "/images/video-generator.webp",
    alt: "Landing page of the AI short-video generator",
  },
};

const card = (x: number, y: number, width: number, height: number, rx = 8) => (
  <rect className="c-card" x={x} y={y} width={width} height={height} rx={rx} />
);
const bar = (x: number, y: number, width: number, tone = "") => (
  <rect className={`c-bar ${tone}`} x={x} y={y} width={width} height="7" rx="3.5" />
);
const tick = (x: number, y: number) => <path className="c-tick" d={`m${x} ${y} 6 6 11-12`} />;
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

/** Small drawings on a 300 by 200 field. Each one shows the idea of the thing it stands for. */
export const drawings: Record<string, ReactNode> = {
  // Parcels of land, with a few being assessed.
  land: (
    <>
      <path className="c-soft" d="M52 62 128 34l54 30-26 58-82 18Z" />
      <path className="c-card" d="m182 64 66 6 14 62-66 34-40-44Z" />
      <path className="c-card" d="m74 140 82-18 40 44-60 14-56-10Z" />
      <path className="c-line" d="m90 48 24 83M128 34l28 88M182 64l14 102M222 68l8 80" />
      <circle className="c-ring" cx="112" cy="88" r="17" />
      <circle className="c-dot" cx="112" cy="88" r="7" />
      <circle className="c-dot" cx="210" cy="110" r="7" />
      <circle className="c-dot c-warm" cx="146" cy="152" r="7" />
    </>
  ),
  // Yesterday's report, with today's on its way.
  "old-report": (
    <>
      <path className="c-dash" d="M128 100h44" />
      {card(30, 40, 98, 120)}
      {bar(46, 58, 48)}
      {[34, 50, 26].map((height, i) => (
        <rect className="c-bar" key={i} x={46 + i * 24} y={144 - height} width="16" height={height} rx="3" />
      ))}
      {card(172, 40, 98, 120)}
      {bar(188, 58, 48, "c-blue")}
      {[46, 38, 62].map((height, i) => (
        <rect className="c-fill" key={i} x={188 + i * 24} y={144 - height} width="16" height={height} rx="3" />
      ))}
    </>
  ),
  // A document has to pass a check before it moves on.
  approval: (
    <>
      <path className="c-line" d="M106 100h88" />
      {card(30, 48, 78, 104)}
      {[66, 82, 98, 114].map((y, i) => (
        <g key={y}>{bar(44, y, [50, 38, 50, 28][i])}</g>
      ))}
      <circle className="c-dot" cx="150" cy="100" r="22" />
      <path className="c-tick c-on" d="m140 100 7 7 13-14" />
      {card(192, 48, 78, 104)}
      {[66, 82, 98].map((y, i) => (
        <g key={y}>{bar(206, y, [50, 38, 50][i], "c-blue")}</g>
      ))}
      {tick(206, 126)}
    </>
  ),
  // A thread of opinions beside a product.
  opinions: (
    <>
      {card(28, 42, 92, 116)}
      <rect className="c-soft" x="42" y="56" width="64" height="52" rx="6" />
      {bar(42, 120, 64)}
      {bar(42, 136, 38)}
      {[
        [146, 42, 126, "c-blue"],
        [166, 84, 106, ""],
        [166, 126, 106, "c-blue"],
      ].map(([x, y, width, tone]) => (
        <g key={y}>
          {card(x as number, y as number, width as number, 32)}
          <circle className={tone ? "c-dot" : "c-dot c-quiet"} cx={(x as number) + 17} cy={(y as number) + 16} r="6" />
          {bar((x as number) + 32, (y as number) + 12.5, (width as number) - 50)}
        </g>
      ))}
      <path className="c-line" d="M154 74v68h12M154 100h12" />
    </>
  ),
  // Seven components, with one branch updating.
  "component-tree": (
    <>
      <path className="c-line" d="M150 60v20M80 100V80h140v20M80 128v12M46 152v-12h68v12M220 128v12M186 152v-12h68v12" />
      <path className="c-path" d="M150 60v20h70v60h34v12" />
      {card(122, 32, 56, 28)}
      {card(52, 100, 56, 28)}
      {card(18, 152, 56, 28)}
      {card(86, 152, 56, 28)}
      {card(158, 152, 56, 28)}
      <rect className="c-fill" x="192" y="100" width="56" height="28" rx="8" />
      <rect className="c-fill" x="226" y="152" width="56" height="28" rx="8" />
    </>
  ),
  // Nine reviews, some of them suspicious.
  "review-check": range(9).map((i) => {
    const x = 36 + (i % 3) * 80;
    const y = 32 + Math.floor(i / 3) * 48;
    const odd = [2, 3, 7].includes(i);
    return (
      <g key={i}>
        {card(x, y, 68, 38)}
        <circle className={odd ? "c-dot c-warm" : "c-dot"} cx={x + 14} cy={y + 14} r="5" />
        {bar(x + 26, y + 10.5, 30)}
        {bar(x + 9, y + 24, 42)}
      </g>
    );
  }),
  // Fifty products under one lens.
  "many-products": (
    <>
      {range(50).map((i) => (
        <rect className="c-card" key={i} x={32 + (i % 10) * 24} y={42 + Math.floor(i / 10) * 24} width="18" height="18" rx="4" />
      ))}
      <circle className="c-lens" cx="185" cy="99" r="42" />
      <path className="c-handle" d="m216 130 32 32" />
    </>
  ),
  // A ticket becomes a build, then a release.
  deployment: (
    <>
      <path className="c-line" d="M88 100h36M182 100h24" />
      {card(22, 66, 66, 68)}
      {bar(35, 82, 40, "c-blue")}
      {bar(35, 98, 40)}
      {bar(35, 114, 24)}
      <circle className="c-card" cx="146" cy="100" r="26" />
      <path className="c-path" d="M159 91a16 16 0 1 0 3 12M160 80v12h-12" />
      <path className="c-fill" d="M212 126a17 17 0 0 1-2-34 22 22 0 0 1 42-3 19 19 0 0 1 1 37Z" />
      <path className="c-tick c-on" d="m221 106 7 7 13-14" />
    </>
  ),
  // One page assembled from separately built parts.
  "micro-frontends": (
    <>
      {card(66, 30, 168, 140, 10)}
      <path className="c-line" d="M66 52h168" />
      {[79, 91, 103].map((x) => (
        <circle className="c-dot c-quiet" key={x} cx={x} cy="41" r="3.5" />
      ))}
      <rect className="c-fill" x="78" y="64" width="66" height="94" rx="6" />
      <rect className="c-soft" x="156" y="64" width="66" height="40" rx="6" />
      <rect className="c-dash" x="156" y="116" width="66" height="42" rx="6" />
      <rect className="c-warm-fill" x="192" y="128" width="66" height="42" rx="6" />
    </>
  ),
  destructuring: (
    <>
      <text className="c-code" x="150" y="58" textAnchor="middle">
        {"{ a, b, ...rest }"}
      </text>
      <path className="c-line" d="M110 72 70 110M140 72l-4 38M186 72l28 38" />
      <rect className="c-fill" x="42" y="112" width="56" height="42" rx="8" />
      <rect className="c-soft" x="108" y="112" width="56" height="42" rx="8" />
      {card(174, 112, 84, 42)}
      {[196, 216, 236].map((x) => (
        <circle className="c-dot c-quiet" key={x} cx={x} cy="133" r="5" />
      ))}
    </>
  ),
  "call-bind-apply": ["fn.call(me)", "fn.bind(me)", "fn.apply(me)"].map((code, i) => (
    <g key={code}>
      {card(50, 32 + i * 48, 200, 38)}
      <text className="c-code" x="70" y={56 + i * 48}>
        {code}
      </text>
      <circle className="c-dot" cx="228" cy={51 + i * 48} r="6" />
    </g>
  )),
  copyx: (
    <>
      {card(40, 40, 150, 84)}
      <text className="c-code" x="58" y="74">
        copy(text)
      </text>
      {bar(58, 92, 88)}
      <rect className="c-fill" x="142" y="98" width="118" height="62" rx="10" />
      <path className="c-tick c-on" d="m160 129 7 7 13-14" />
      <text className="c-label c-on-text" x="190" y="135">
        Copied
      </text>
    </>
  ),
  // Feeds go in, one report comes out.
  research: (
    <>
      <path className="c-line" d="M84 58h32v42h34M84 100h66M84 142h32v-42" />
      {[42, 84, 126].map((y) => (
        <g key={y}>
          {card(30, y, 54, 32)}
          <path className="c-path" d={`M49 ${y + 22}a6 6 0 0 0-6-6M55 ${y + 22}a12 12 0 0 0-12-12`} />
          {bar(62, y + 12.5, 14)}
        </g>
      ))}
      {card(178, 36, 92, 128)}
      <path className="c-line" d="m150 100h22m-7-6 7 6-7 6" />
      {bar(194, 54, 60, "c-blue")}
      {[74, 90, 106, 122, 138].map((y, i) => (
        <g key={y}>{bar(194, y, [60, 48, 60, 54, 30][i])}</g>
      ))}
    </>
  ),
  // A menu with the right link marked.
  contribution: (
    <>
      {card(30, 58, 240, 84, 10)}
      {bar(50, 82, 36)}
      {bar(112, 82, 36, "c-blue")}
      {bar(174, 82, 36)}
      <path className="c-path" d="M112 100h36" />
      <path className="c-line" d="M30 114h240" />
      <circle className="c-dot" cx="250" cy="142" r="18" />
      <path className="c-tick c-on" d="m242 142 6 6 11-12" />
    </>
  ),
};
