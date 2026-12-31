import { nav } from "../content/nav";
import { profile } from "../content/profile";
import { PageLink } from "./PageLink";
import { SocialIcon } from "./SocialIcon";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
      <p className="muted">
        {profile.name}, {profile.location}
      </p>
      <nav aria-label="Footer">
        <ul>
          {nav.map(({ label, to }) => (
            <li key={to}>
              <PageLink to={to}>{label}</PageLink>
            </li>
          ))}
        </ul>
      </nav>
      <ul className="social">
        {[{ label: "Email", href: `mailto:${profile.email}` }, ...profile.links].map(({ label, href }) => (
          <li key={href}>
            <a href={href} aria-label={label} title={label}>
              <SocialIcon name={label} />
            </a>
          </li>
        ))}
      </ul>
      </div>
    </footer>
  );
}
