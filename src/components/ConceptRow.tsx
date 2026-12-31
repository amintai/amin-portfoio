import { useEffect, useRef, useState } from "react";
import { concepts, heroConcepts, type Concept } from "../content/concepts";
import { Arrow } from "./Arrow";
import { drawings } from "./drawings";
import { PageLink } from "./PageLink";

/** Ideas Amin has used come first. The hero has already shown its five, so those come last. */
const rest = concepts.filter((concept) => !heroConcepts.includes(concept));
const isPattern = ({ known }: Concept) => known === "Know the pattern";
const ordered = [...rest.filter((c) => !isPattern(c)), ...rest.filter(isPattern), ...heroConcepts];

/**
 * Every concept in a row that scrolls sideways. The browser does the scrolling, so touch, keyboard
 * and no JavaScript all work. A drawing plays while its card is pointed at or focused.
 */
export function ConceptRow() {
  const row = useRef<HTMLUListElement>(null);
  const [ends, setEnds] = useState({ start: true, end: false });

  useEffect(() => {
    const list = row.current;
    if (!list) return;
    const update = () => {
      const start = list.scrollLeft < 2;
      const end = list.scrollLeft + list.clientWidth > list.scrollWidth - 2;
      setEnds((was) => (was.start === start && was.end === end ? was : { start, end }));
    };
    list.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      list.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  /** Moves by as many whole cards as fit. */
  const move = (direction: 1 | -1) => {
    const list = row.current!;
    const [first, second] = list.children as unknown as HTMLElement[];
    const card = second.offsetLeft - first.offsetLeft;
    list.scrollBy({ left: direction * Math.max(1, Math.floor(list.clientWidth / card)) * card });
  };

  return (
    <div className="concept-row">
      <ul ref={row}>
        {ordered.map(({ id, name, caption, known }) => (
          <li className="concept-card" key={id}>
            <div className="flow" aria-hidden="true">
              <svg viewBox="0 0 400 348">{drawings[id]}</svg>
            </div>
            <h3>
              <PageLink to={`/concepts#${id}`}>{name}</PageLink>
            </h3>
            <p className="meta">{known}</p>
            <p>{caption}</p>
          </li>
        ))}
      </ul>
      <div className="row-buttons">
        <button type="button" aria-label="Previous ideas" aria-disabled={ends.start} onClick={() => move(-1)}>
          <Arrow to="left" />
        </button>
        <button type="button" aria-label="More ideas" aria-disabled={ends.end} onClick={() => move(1)}>
          <Arrow />
        </button>
      </div>
    </div>
  );
}
