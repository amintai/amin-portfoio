import { useState } from "react";

/** The example starts from Amazon reviews alone: Buy, with this confidence. */
export const amazonConfidence = 75;

/**
 * What ReviewAI's code guarantees in each case, from its merge step.
 * `low` and `high` are the confidence scores it can end up with.
 */
export const cases = [
  {
    says: "They disagree",
    verdict: "Buy can become Caution",
    low: 0,
    high: amazonConfidence - 10,
    score: `${amazonConfidence - 10} or lower`,
    why: "With five or more sources against it, confidence has to drop by at least 10 points. The disagreement is part of the answer.",
  },
  {
    says: "They agree",
    verdict: "Buy, with more behind it",
    low: amazonConfidence + 5,
    high: 100,
    score: `${amazonConfidence + 5} or higher`,
    why: "With three or more sources saying the same, confidence rises by at least 5 points.",
  },
  {
    says: "Nobody mentions it",
    verdict: "Still Buy",
    low: amazonConfidence,
    high: amazonConfidence,
    score: `Still ${amazonConfidence}`,
    why: "Silence isn't evidence either way. The Amazon result stands, and the report says no discussions were found.",
  },
  {
    says: "The search fails",
    verdict: "Still Buy",
    low: amazonConfidence,
    high: amazonConfidence,
    score: `Still ${amazonConfidence}`,
    why: "A broken search shouldn't cost you the report, so it falls back to the Amazon result.",
  },
];

/** Pick what Reddit and YouTube say, and see what that does to the answer. */
export function Disagreement() {
  const [picked, setPicked] = useState(0);
  const { verdict, low, high, score, why } = cases[picked];
  return (
    <div className="disagreement">
      <div>
        <p>
          Say the Amazon reviews alone point to <strong>Buy</strong>, with a confidence of{" "}
          <strong>{amazonConfidence} out of 100</strong>. What do Reddit and YouTube say?
        </p>
        <div className="options" role="group" aria-label="What Reddit and YouTube say">
          {cases.map(({ says }, i) => (
            <button key={says} type="button" aria-pressed={i === picked} onClick={() => setPicked(i)}>
              {says}
            </button>
          ))}
        </div>
      </div>
      <div className="outcome" role="status">
        <p className="verdict">{verdict}</p>
        <p>
          Confidence: <strong>{score}</strong>
        </p>
        <div className="meter" aria-hidden="true">
          <div
            className={low === high ? "meter-range meter-same" : "meter-range"}
            style={{ left: `${low}%`, right: low === high ? "auto" : `${100 - high}%` }}
          />
          <div className="meter-start" style={{ left: `${amazonConfidence}%` }} />
        </div>
        <p className="meta" aria-hidden="true">
          The line marks {amazonConfidence}, from Amazon alone.
        </p>
        <p>{why}</p>
      </div>
      <noscript>
        <ul className="points">
          {cases.map((item) => (
            <li key={item.says}>
              <strong>{item.says}:</strong> {item.verdict}. Confidence: {item.score}. {item.why}
            </li>
          ))}
        </ul>
      </noscript>
    </div>
  );
}
