import { useId, type ReactNode } from "react";
import { Arrow } from "./Arrow";
import { PageLink } from "./PageLink";

type Props = {
  title: string;
  /** A link beside the heading to the page with everything on it. */
  more?: { to: string; label: string };
  tinted?: boolean;
  children: ReactNode;
};

export function Section({ title, more, tinted, children }: Props) {
  const id = useId();
  return (
    <section className={tinted ? "section tinted" : "section"} aria-labelledby={id}>
      <div className="section-head">
        <h2 id={id}>{title}</h2>
        {more && (
          <PageLink className="more" to={more.to}>
            {more.label}
            <Arrow />
          </PageLink>
        )}
      </div>
      {children}
    </section>
  );
}
