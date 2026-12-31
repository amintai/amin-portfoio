import { useEffect, useRef, useState } from "react";
import { PageLink } from "./PageLink";
import { stories } from "./stories";

const start = {
  index: 0,
  /** Changes whenever a drawing should start again. */
  run: 0,
  /** Moving through every story, until the visitor picks one. */
  touring: true,
  paused: false,
  finished: false,
};

/**
 * Six short stories about how Amin designs systems. They play through once and rest on the last.
 * `published` lists the case studies that exist, so a story never links to a missing page.
 * The movement is all CSS. The bar in the picker is the clock: when it fills, the next story starts.
 */
export function HeroStories({ published }: { published: string[] }) {
  const [{ index, run, touring, paused, finished }, setState] = useState(start);
  const [away, setAway] = useState(false);
  const figure = useRef<HTMLElement>(null);
  const story = stories[index];
  const link = story.link && (!story.link.to.startsWith("/work/") || published.includes(story.link.to)) ? story.link : null;

  useEffect(() => {
    let onScreen = true;
    let seen = false;
    const update = () => setAway(!onScreen || document.hidden);
    const observer = new IntersectionObserver(
      (entries) => {
        onScreen = entries[entries.length - 1].isIntersecting;
        // It was below the fold until now, so begin at the beginning.
        if (onScreen && !seen && figure.current?.dataset.waited) {
          setState((s) => ({ ...s, run: s.run + 1 }));
        }
        if (onScreen) seen = true;
        else if (!seen && figure.current) figure.current.dataset.waited = "true";
        update();
      },
      { threshold: 0.4 }
    );
    if (figure.current) observer.observe(figure.current);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  const play = (next: number, tour: boolean) =>
    setState((s) => ({ index: next, run: s.run + 1, touring: tour, paused: false, finished: false }));

  const onFilled = () => {
    if (touring && index < stories.length - 1) play(index + 1, true);
    else setState((s) => ({ ...s, finished: true }));
  };

  const onControl = () => {
    if (finished) play(touring ? 0 : index, touring);
    else setState((s) => ({ ...s, paused: !s.paused }));
  };

  const control = finished ? (touring ? "Play all again" : "Play again") : paused ? "Resume" : "Pause";

  return (
    <figure className="flow stories" ref={figure} data-still={paused || away || undefined}>
      <svg key={run} className={run ? "story-next" : undefined} viewBox="0 0 400 348" role="img" aria-label={story.description}>
        {story.drawing}
      </svg>
      <figcaption>
        {/* Every text shares one space, so the page doesn't shift between stories. */}
        <div className="story-texts">
          {stories.map(({ id, name, caption }, i) => (
            <div key={id} className={i === index ? "story-text" : "story-text story-text-off"} aria-hidden={i !== index}>
              <p className="story-name">{name}</p>
              <p>{caption}</p>
            </div>
          ))}
        </div>
        <div className="story-controls">
          <div className="story-picker" role="group" aria-label="Choose a story">
            {stories.map(({ id, name }, i) => (
              <button key={id} type="button" aria-label={name} title={name} aria-current={i === index || undefined} onClick={() => play(i, false)}>
                <span className="story-mark">
                  {i === index && (
                    <span key={run} className={finished ? "story-bar" : "story-bar story-bar-filling"} onAnimationEnd={onFilled} />
                  )}
                </span>
              </button>
            ))}
          </div>
          <button type="button" className="story-control" onClick={onControl}>
            {control}
          </button>
        </div>
        <div className="story-link">{link && <PageLink to={link.to}>{link.label}</PageLink>}</div>
        {/* Only a change the visitor made is announced. */}
        <p className="visually-hidden" role="status">
          {touring ? "" : `${story.name}. ${story.description}`}
        </p>
      </figcaption>
    </figure>
  );
}
