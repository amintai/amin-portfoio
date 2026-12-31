import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router";
import type { EntrySection } from "../lib/content.server";

/** Links to the sections of a long page, marking the one being read. */
export function Contents({ sections }: { sections: EntrySection[] }) {
  const labelId = useId();
  const [current, setCurrent] = useState(sections[0]?.id);
  // A section near the end can't always scroll to the top, so a picked one stays marked
  // until the reader scrolls on their own.
  const picked = useRef(false);

  useEffect(() => {
    const release = () => {
      picked.current = false;
    };
    release();
    const update = () => {
      if (picked.current) return;
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const passed = sections.filter(({ id }) => {
        const heading = document.getElementById(id);
        return heading && heading.getBoundingClientRect().top < window.innerHeight * 0.35;
      });
      setCurrent((atEnd && window.scrollY > 0 ? sections : passed).at(-1)?.id ?? sections[0]?.id);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    const input = ["wheel", "touchmove", "keydown", "pointerdown"];
    input.forEach((type) => window.addEventListener(type, release, { passive: true }));
    return () => {
      input.forEach((type) => window.removeEventListener(type, release));
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [sections]);

  // Scrolling is smooth inside a page only. Opening another page should start at its top at once.
  useLayoutEffect(() => () => document.documentElement.classList.remove("smooth"), [sections]);

  return (
    <nav className="contents" aria-labelledby={labelId}>
      <p id={labelId}>On this page</p>
      <ul>
        {sections.map(({ id, title }) => (
          <li key={id}>
            <Link
              to={`#${id}`}
              aria-current={id === current ? "location" : undefined}
              onClick={() => {
                picked.current = true;
                setCurrent(id);
                document.documentElement.classList.add("smooth");
              }}
            >
              {title}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
