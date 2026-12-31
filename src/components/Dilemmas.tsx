import { useState } from "react";
import { dilemmas, type Dilemma } from "../content/dilemmas";
import { PageLink } from "./PageLink";

/**
 * Real situations to decide on. Picking an answer shows Amin's, with what it costs.
 * `published` lists the case studies that exist, so an answer never links to a missing page.
 */
export function Dilemmas({ published }: { published: string[] }) {
  return (
    <div className="dilemmas">
      {dilemmas.map((dilemma) => (
        <Question key={dilemma.question} {...dilemma} linked={published.includes(dilemma.href)} />
      ))}
    </div>
  );
}

function Question({ question, options, choice, reason, cost, href, linked }: Dilemma & { linked: boolean }) {
  const [picked, setPicked] = useState<string | null>(null);
  return (
    <div className="dilemma">
      <h3>{question}</h3>
      <div className="options" role="group" aria-label="Your answer">
        {options.map((option) => (
          <button key={option} type="button" aria-pressed={option === picked} onClick={() => setPicked(option)}>
            {option}
            {picked && option === choice && <span className="mine">My choice</span>}
          </button>
        ))}
      </div>
      {/* Always present, so screen readers announce the answer when it arrives. */}
      <div className="answer" role="status">
        {picked && (
          <div className="answer-text">
            <p className="verdict">{picked === choice ? "I'd do the same." : `I'd choose “${choice}”.`}</p>
            <p>{reason}</p>
            <p>
              <strong>The cost:</strong> {cost}
            </p>
            {linked && <PageLink to={href}>See the project</PageLink>}
          </div>
        )}
      </div>
      <noscript>
        <p className="verdict">I'd choose “{choice}”.</p>
        <p>{reason}</p>
        <p>
          <strong>The cost:</strong> {cost}
        </p>
      </noscript>
    </div>
  );
}
