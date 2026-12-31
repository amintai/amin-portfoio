import { useViewTransitionState } from "react-router";
import { PageLink } from "./PageLink";

/** Matching names let the browser move a title from its link to the heading of the page it opens. */
export const titleTransition = (href: string) => `title-${href.replace(/[^a-z0-9]+/gi, "-")}`;

export function EntryTitle({ href, children }: { href: string; children: string }) {
  const moving = useViewTransitionState(href);
  return (
    <PageLink to={href}>
      <span className="title" style={moving ? { viewTransitionName: titleTransition(href) } : undefined}>
        {children}
      </span>
    </PageLink>
  );
}
