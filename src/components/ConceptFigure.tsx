import { useRef, useState } from "react";
import type { Concept } from "../content/concepts";
import { drawings } from "./drawings";
import { useAway } from "./useAway";

/** One drawing that plays once when it is reached, then rests. */
export function ConceptFigure({ concept: { id, name, description } }: { concept: Concept }) {
  const [run, setRun] = useState(0);
  const figure = useRef<HTMLElement>(null);
  const play = () => setRun((n) => n + 1);
  const away = useAway(figure, play);
  return (
    <figure className="flow stories" ref={figure} data-still={away || undefined}>
      <svg key={run} viewBox="0 0 400 348" role="img" aria-label={description}>
        {drawings[id]}
      </svg>
      <div className="story-controls">
        <button type="button" className="story-control" aria-label={`Play again: ${name}`} onClick={play}>
          Play again
        </button>
      </div>
    </figure>
  );
}
