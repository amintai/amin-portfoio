import { Link, type LinkProps } from "react-router";

/** A link to another page of this site, with the site's page transition. */
export function PageLink(props: LinkProps) {
  return <Link viewTransition {...props} />;
}
