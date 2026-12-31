import { useEffect, useRef, useState, type RefObject } from "react";

/**
 * True while an element is off screen or its browser tab is hidden, so its movement can wait.
 * `onFirstSeen` runs once if the element started off screen and has just been reached.
 */
export function useAway(element: RefObject<HTMLElement | null>, onFirstSeen: () => void) {
  const [away, setAway] = useState(false);
  const firstSeen = useRef(onFirstSeen);

  useEffect(() => {
    let onScreen = true;
    let seen = false;
    let waited = false;
    const update = () => setAway(!onScreen || document.hidden);
    const observer = new IntersectionObserver(
      (entries) => {
        onScreen = entries[entries.length - 1].isIntersecting;
        if (onScreen && !seen && waited) firstSeen.current();
        if (onScreen) seen = true;
        else if (!seen) waited = true;
        update();
      },
      { threshold: 0.4 }
    );
    if (element.current) observer.observe(element.current);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, [element]);

  return away;
}
